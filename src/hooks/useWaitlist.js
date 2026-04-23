import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase Client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

console.log("Supabase URL detected:", !!supabaseUrl);
console.log("Supabase Key detected:", !!supabaseAnonKey);

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const DISPOSABLE_DOMAINS = ['mailinator.com', 'temp-mail.org', 'yopmail.com'];

export const useWaitlist = () => {
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [mouseMoved, setMouseMoved] = useState(false);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    const handleMove = () => {
      setMouseMoved(true);
      window.removeEventListener('mousemove', handleMove);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const validateEmail = (email) => {
    if (!email || email.length > 254) return false;
    const normalized = email.trim().toLowerCase();
    const regex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    if (!regex.test(normalized)) return false;
    const domain = normalized.split('@')[1];
    if (DISPOSABLE_DOMAINS.includes(domain)) return false;
    return normalized;
  };

  const submitEmail = async (formData) => {
    const { email, honeypot } = formData;
    
    if (honeypot) return; 
    if (Date.now() - startTime < 3000) {
      setStatus({ type: 'error', message: 'unknown' });
      return;
    }
    if (!mouseMoved) {
      setStatus({ type: 'error', message: 'unknown' });
      return;
    }

    const attempts = parseInt(sessionStorage.getItem('wait_attempts') || '0');
    if (attempts >= 3) {
      setStatus({ type: 'error', message: 'rateLimit' });
      return;
    }

    const validEmail = validateEmail(email);
    if (!validEmail) {
      setStatus({ type: 'error', message: 'invalid' });
      return;
    }

    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      console.log("Attempting submission to Supabase...");
      console.log("Email:", validEmail);
      
      const { data, error } = await supabase
        .from('waitlist')
        .insert([
          { 
            email: validEmail, 
            ip_hash: 'browser_client', 
            user_agent: navigator.userAgent.substring(0, 500) 
          }
        ]);

      if (error) {
        console.error("Supabase Insertion Error:", error);
        if (error.code === '23505') {
          setStatus({ type: 'error', message: 'duplicate' });
        } else {
          setStatus({ type: 'error', message: 'unknown' });
        }
      } else {
        console.log("Submission successful!", data);
        setStatus({ type: 'success', message: 'success' });
        sessionStorage.setItem('wait_attempts', (attempts + 1).toString());
      }
    } catch (err) {
      console.error("Catch Error during submission:", err);
      setStatus({ type: 'error', message: !navigator.onLine ? 'offline' : 'unknown' });
    } finally {
      setLoading(false);
    }
  };

  const getDisplayMessage = () => {
    const messages = {
      success: 'تم تسجيل إيميلك! هنتواصل معاك قريباً 🎉',
      duplicate: 'الإيميل ده مسجل قبل كده 😊',
      invalid: 'تأكد من صحة الإيميل وحاول تاني',
      rateLimit: `استنى ${countdown} ثانية وحاول تاني`,
      offline: 'تأكد من اتصالك بالإنترنت',
      unknown: 'في مشكلة مؤقتة، حاول بعد شوية'
    };
    return messages[status.message] || '';
  };

  return { submitEmail, loading, status, getDisplayMessage, countdown };
};
