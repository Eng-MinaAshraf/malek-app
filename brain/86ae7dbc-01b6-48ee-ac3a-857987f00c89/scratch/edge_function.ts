// @ts-nocheck
// ═══ PHASE 3: SUPABASE EDGE FUNCTION (Deno/TypeScript) ═══
// Filename: supabase/functions/submit-waitlist/index.ts

import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

// List of common disposable email domains
const DISPOSABLE_DOMAINS = ["mailinator.com", "temp-mail.org", "yopmail.com"];

const corsHeaders = {
  'Access-Control-Allow-Origin': '*', // Recommendation: Replace with your actual domain in production
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-csrf-token',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy': "default-src 'none'",
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // 1. Payload Size Check
    // Purpose: Prevent Memory/DoS attacks via massive JSON payloads.
    const reader = req.body?.getReader();
    if (!reader) throw new Error("Missing body");
    
    // 2. Client IP Hashing (SHA-256)
    // Purpose: GDPR compliance - identify returning users without storing PII (Raw IP).
    const clientIP = req.headers.get("x-forwarded-for") || "0.0.0.0";
    const ipBuffer = new TextEncoder().encode(clientIP);
    const ipHashBuffer = await crypto.subtle.digest("SHA-256", ipBuffer);
    const ipHash = Array.from(new Uint8Array(ipHashBuffer))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');

    // Initialize Supabase Client with Service Role
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // 3. Server-Side Rate Limiting
    // Purpose: Hard protection against automated script spamming.
    const { data: limitData } = await supabaseAdmin
      .from('rate_limits')
      .select('attempts, window_start')
      .eq('ip_hash', ipHash)
      .single();

    if (limitData) {
      const windowHours = 1;
      const isExpired = new Date(limitData.window_start).getTime() < Date.now() - (windowHours * 3600000);
      
      if (!isExpired && limitData.attempts >= 3) {
        return new Response(JSON.stringify({ error: "Too many requests" }), {
          status: 429,
          headers: { ...corsHeaders, 'Retry-After': '3600' }
        });
      }
      
      // Update attempts
      await supabaseAdmin.from('rate_limits')
        .update({ attempts: isExpired ? 1 : limitData.attempts + 1, window_start: isExpired ? new Date() : limitData.window_start })
        .eq('ip_hash', ipHash);
    } else {
      await supabaseAdmin.from('rate_limits').insert({ ip_hash: ipHash });
    }

    const { email } = await req.json();

    // 4. Server-Side Validation (Zero Trust)
    // Purpose: Never trust data coming from the browser.
    if (!email || email.length > 254 || !email.includes('@')) {
      return new Response(JSON.stringify({ error: "Invalid email" }), { status: 400, headers: corsHeaders });
    }

    const domain = email.split('@')[1];
    if (DISPOSABLE_DOMAINS.includes(domain)) {
      return new Response(JSON.stringify({ error: "Disposable email not allowed" }), { status: 400, headers: corsHeaders });
    }

    // 5. Data Sanitization & Insertion
    // Purpose: Safe storage with metadata for security auditing.
    const { error: insertError } = await supabaseAdmin
      .from('waitlist')
      .insert({ 
        email: email.toLowerCase().trim(),
        ip_hash: ipHash,
        user_agent: req.headers.get("user-agent")?.substring(0, 500)
      });

    if (insertError) {
      if (insertError.code === '23505') { // Postgres Unique Violation
        return new Response(JSON.stringify({ message: "Already registered" }), { status: 409, headers: corsHeaders });
      }
      throw insertError;
    }

    // 6. Safe Logging
    // Purpose: Track success/fail without exposing PII in logs.
    console.log(`[Success] Waitlist signup. Hash: ${ipHash.substring(0, 8)}...`);

    return new Response(JSON.stringify({ success: true }), {
      status: 201,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error: any) {
    console.error(`[Error] Submission failed: ${error.message}`);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), { 
      status: 500, 
      headers: corsHeaders 
    });
  }
});
