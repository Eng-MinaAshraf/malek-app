-- ═══ PHASE 1: SUPABASE TABLE SETUP & RLS POLICIES ═══

-- 1. Create Waitlist Table
-- Purpose: Store prospective user emails with metadata for security auditing.
CREATE TABLE IF NOT EXISTS public.waitlist (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    ip_hash TEXT NOT NULL, -- Stored as SHA-256 to anonymize user data
    user_agent TEXT,       -- Helps identify bot patterns
    confirmed BOOLEAN DEFAULT FALSE NOT NULL
);

-- 2. Create Rate Limits Table
-- Purpose: Track submission frequency per IP to prevent brute-force/spam.
CREATE TABLE IF NOT EXISTS public.rate_limits (
    ip_hash TEXT PRIMARY KEY,
    attempts INTEGER DEFAULT 1 NOT NULL,
    window_start TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 3. Enable Row Level Security (RLS)
-- Purpose: Direct database access protection.
ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;

-- 4. Set Insert Policy for Anonymous Users
-- Purpose: Allow frontend to submit emails without authentication, but nothing else.
CREATE POLICY "Enable insert for anonymous users only" 
ON public.waitlist FOR INSERT 
TO anon 
WITH CHECK (true);

-- 5. Set Read Policy for Service Role Only
-- Purpose: Ensure only authorized admins/backend can see the waitlist.
CREATE POLICY "Service role can do everything" 
ON public.waitlist TO service_role USING (true);

-- 6. Restrict Rate Limits Table
-- Purpose: Prevent users from seeing or clearing their own rate limit flags.
CREATE POLICY "Only service_role can manage rate limits" 
ON public.rate_limits TO service_role USING (true);


-- ═══ PHASE 4: MONITORING QUERIES ═══

-- 1. Detect Abuse Attempts
-- Purpose: Identify IPs trying to flood the system with invalid/multiple requests.
-- SELECT * FROM public.rate_limits WHERE attempts > 10 AND window_start > NOW() - INTERVAL '1 hour';

-- 2. Daily Waitlist Growth Report
-- Purpose: Business metric to track project interest over time.
-- SELECT date_trunc('day', created_at) as day, count(*) as signups 
-- FROM public.waitlist 
-- GROUP BY 1 ORDER BY 1 DESC;

-- 3. Duplicate Attempt Detection (Historical)
-- Purpose: Identify if users are repeatedly trying to sign up with the same email.
-- SELECT email, count(*) as total_attempts 
-- FROM public.waitlist 
-- GROUP BY email HAVING count(*) > 1;

-- 4. Suspicious IP Detection
-- Purpose: Flag IPs associated with many different email addresses (likely botnets).
-- SELECT ip_hash, count(DISTINCT email) as email_count 
-- FROM public.waitlist 
-- GROUP BY ip_hash HAVING count(DISTINCT email) > 5;
