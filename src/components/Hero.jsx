import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, ArrowDown, Play, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import logoAnimation from '../assets/LoGo Animation.mp4';

/* Animated Financial Health Gauge (Preserved for internal logic if needed) */
const HealthGauge = () => {
  const { t } = useTranslation();
  const [score, setScore] = useState(0);
  const gaugeRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let current = 0;
          const interval = setInterval(() => {
            current += 1;
            setScore(current);
            if (current >= 85) clearInterval(interval);
          }, 20);
        }
      },
      { threshold: 0.5 }
    );
    if (gaugeRef.current) observer.observe(gaugeRef.current);
    return () => observer.disconnect();
  }, []);

  const circumference = 2 * Math.PI * 45;
  const dashOffset = circumference - (score / 100) * circumference;
  
  const getColor = () => {
    if (score >= 70) return '#00B67A';
    if (score >= 40) return '#C9A84C';
    return '#ef4444';
  };

  return (
    <div ref={gaugeRef} className="relative w-44 h-44">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
        <circle
          cx="50" cy="50" r="45" fill="none"
          stroke={getColor()}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 0.1s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-white">{score}</span>
        <span className="text-xs text-white/50 mt-1">{t('hero.gaugeTitle')}</span>
      </div>
    </div>
  );
};

import { useWaitlist } from '../hooks/useWaitlist';

const Hero = () => {
  const { submitEmail, loading, status, getDisplayMessage } = useWaitlist();
  const [email, setEmail] = useState('');
  const { t, i18n } = useTranslation();
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    if (status.type === 'success') {
      setEmail('');
    }
  }, [status.type]);

  const handleSubmit = (e) => {
    e.preventDefault();
    submitEmail({ email, honeypot: e.target.website.value });
  };

  return (
    <section id="hero" className="relative pt-32 pb-28 overflow-hidden bg-primary min-h-screen flex flex-col items-center justify-center">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(0,182,122,0.08),transparent)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(201,168,76,0.06),transparent)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Decorative Particles */}
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-20 right-20 w-3 h-3 bg-secondary rounded-full hidden lg:block"
      />
      <motion.div
        animate={{ y: [0, 15, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute bottom-40 left-32 w-2 h-2 bg-accent rounded-full hidden lg:block"
      />
      <motion.div
        animate={{ y: [0, -10, 0], x: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
        className="absolute top-1/3 left-16 w-4 h-4 bg-accent/30 rounded-full hidden lg:block"
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-right"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-8"
            >
              <Sparkles size={16} className="text-accent" />
              <span className="text-white/70 text-sm font-medium">{t('hero.badge')}</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.4] mb-6">
              {t('hero.title')}<span className="text-gradient">{t('hero.titleAccent')}</span>
            </h1>
            
            <p className="text-lg text-slate-300/80 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {t('hero.description')}
            </p>

            {/* Email Capture Form & Video Button */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto lg:mx-0 mb-6">
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 flex-1 relative">
                {/* Honeypot field for bot protection */}
                <input type="text" name="website" style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />
                
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('hero.placeholder')}
                  required
                  dir="ltr"
                  disabled={loading}
                  className={`flex-1 px-5 py-4 rounded-xl bg-white/10 border border-white/15 text-white placeholder-white/40 focus:outline-none focus:border-secondary/60 focus:bg-white/15 transition-all ${i18n.language === 'ar' ? 'text-right' : 'text-left'}`}
                />
                <button 
                  type="submit"
                  disabled={loading}
                  className={`bg-secondary text-white px-8 py-4 rounded-xl font-bold hover:bg-green-light transition-all cta-shadow whitespace-nowrap ${loading ? 'opacity-70 cursor-not-out' : ''}`}
                >
                  {loading ? '...' : (status.type === 'success' ? `✓ ${t('hero.success')}` : t('hero.submit'))}
                </button>
              </form>
            </div>

            {/* Status Message Display */}
            {status.message && (
              <motion.p 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className={`text-sm mb-6 ${status.type === 'success' ? 'text-secondary' : 'text-red-400'}`}
              >
                {getDisplayMessage()}
              </motion.p>
            )}
            
            {/* Explainer Video Button */}
            <div className={`flex justify-center mb-8 ${i18n.language === 'ar' ? 'lg:justify-start' : 'lg:justify-end'}`}>
              <button 
                onClick={() => setIsVideoOpen(true)}
                className="flex items-center gap-3 text-white hover:text-secondary transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-secondary/20 group-hover:border-secondary/50 transition-all">
                  <Play size={20} className={`text-white group-hover:text-secondary ${i18n.language === 'ar' ? 'translate-x-[2px]' : 'translate-x-[-2px]'}`} />
                </div>
                <span className="font-medium underline decoration-white/30 group-hover:decoration-secondary/50 underline-offset-4">{t('hero.watchVideo')}</span>
              </button>
            </div>

            {/* Trust Line */}
            <div className={`flex items-center gap-4 justify-center ${i18n.language === 'ar' ? 'lg:justify-start' : 'lg:justify-end'}`}>
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <Shield size={14} className="text-secondary/70" />
                <span>{t('hero.trust')}</span>
              </div>
            </div>
          </motion.div>

          {/* Video Side (Logo Animation) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex-shrink-0 lg:w-[450px]"
          >
            <div className="relative">
              {/* Glowing background */}
              <div className="absolute inset-0 bg-secondary/10 rounded-full blur-3xl scale-150" />
              
              {/* Main Animation Container */}
              <div className="relative glass-dark rounded-[40px] overflow-hidden border border-white/10 shadow-2xl">
                <video 
                  src={logoAnimation} 
                  autoPlay 
                  muted 
                  loop 
                  playsInline 
                  className="w-full h-full object-cover scale-110"
                />
                
                {/* Overlay Glow */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent pointer-events-none" />
              </div>

              {/* Floating Notification */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className={`absolute -top-6 ${i18n.language === 'ar' ? '-right-6' : '-left-6'} glass-dark rounded-2xl px-4 py-3 hidden lg:flex items-center gap-3`}
              >
                <div className="w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center">
                  <span className="text-secondary text-sm">↑</span>
                </div>
                <div>
                  <span className="text-white text-xs font-medium block">{t('hero.notificationTitle')}</span>
                  <span className="text-white/40 text-[10px]">{t('hero.notificationDesc')}</span>
                </div>
              </motion.div>

              {/* Floating AI Badge */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className={`absolute -bottom-4 ${i18n.language === 'ar' ? '-left-8' : '-right-8'} glass-dark rounded-2xl px-4 py-3 hidden lg:flex items-center gap-2`}
              >
                <Sparkles size={14} className="text-accent" />
                <span className="text-white/70 text-xs">{t('hero.aiBadge')}</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
      >
        <ArrowDown size={20} className="text-white/30" />
      </motion.div>

      {/* Video Modal */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-primary/90 backdrop-blur-sm" 
            onClick={() => setIsVideoOpen(false)} 
          />
          <div className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden aspect-video shadow-2xl border border-white/10 z-10">
            <button 
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-colors z-20"
            >
              <X size={20} />
            </button>
            {/* Placeholder for Explainer Video */}
            <div className="w-full h-full flex flex-col items-center justify-center bg-primary/50 text-white">
              <Play size={48} className="text-secondary/50 mb-4" />
              <p className="text-lg text-white/70">{t('hero.videoPlaceholder')}</p>
              <p className="text-sm text-white/40 mt-2">{t('hero.videoHint')}</p>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Curve Divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] translate-y-[1px]">
        <svg className="relative block w-full h-[60px] lg:h-[100px]" viewBox="0 0 1200 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 C300,120 900,120 1200,0 L1200,120 L0,120 Z" className="fill-white"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
