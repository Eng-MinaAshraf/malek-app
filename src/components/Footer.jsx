import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import logoImg from '../assets/LoGo.png';

/* Social Media Icons */
const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TikTokIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V9.25a8.28 8.28 0 0 0 3.76.9V6.69z" />
  </svg>
);

import { useWaitlist } from '../hooks/useWaitlist';

/* ═══ Final CTA Section ═══ */
export const FinalCTA = () => {
  const { submitEmail, loading, status, getDisplayMessage } = useWaitlist();
  const { t, i18n } = useTranslation();
  const [email, setEmail] = useState('');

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
    <section id="cta" className="py-24 bg-primary relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,182,122,0.1),transparent)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Emoji */}
          <div className="text-5xl mb-6">🚀</div>

          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
            {t('cta.title')}
          </h2>
          <p className="text-lg text-slate-400 mb-10 max-w-xl mx-auto leading-relaxed">
            {t('cta.subtitle')}
          </p>

          {/* Email Form */}
          <form onSubmit={handleSubmit} className={`flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-6 ${i18n.language === 'ar' ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
            <div className="flex-1 relative">
              {/* Honeypot field for bot protection */}
              <input type="text" name="website" style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />

              <Mail size={18} className={`absolute ${i18n.language === 'ar' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-white/30`} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('cta.placeholder')}
                required
                dir="ltr"
                disabled={loading}
                className={`w-full px-5 ${i18n.language === 'ar' ? 'pr-12' : 'pl-12'} py-4 rounded-xl bg-white/10 border border-white/15 text-white placeholder-white/40 focus:outline-none focus:border-secondary/60 focus:bg-white/15 transition-all ${i18n.language === 'ar' ? 'text-right' : 'text-left'}`}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`bg-secondary text-white px-8 py-4 rounded-xl font-bold hover:bg-green-light transition-all cta-shadow whitespace-nowrap flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-out' : ''}`}
            >
              {loading ? '...' : (status.type === 'success' ? t('cta.success') : (
                <>
                  {t('cta.submit')}
                  {i18n.language === 'ar' ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
                </>
              ))}
            </button>
          </form>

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

          {/* Trust indicators */}
          <div className="flex items-center justify-center gap-6 text-white/30 text-sm">
            <span>🔒 {t('cta.trustData')}</span>
            <span>•</span>
            <span>🚫 {t('cta.trustSpam')}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ═══ Footer Bar ═══ */
export const Footer = () => {
  const { t, i18n } = useTranslation();

  return (
    <footer className="bg-navy-mid pt-12 pb-8 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid grid-cols-1 md:grid-cols-3 items-center gap-8 mb-8`}>
          {/* Logo - Side */}
          <div className={`flex items-center gap-2 ${i18n.language === 'ar' ? 'md:justify-start order-1' : 'md:justify-end order-3'}`}>
            <div className="w-10 h-10 flex items-center justify-center">
              <img src={logoImg} alt="Malek Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-xl font-bold text-white">{t('brandName')}</span>
          </div>

          {/* Social Links - Absolute Center */}
          <div className="flex items-center justify-center gap-4 order-2">
            <a href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white/60 hover:text-secondary hover:bg-white/10 transition-all" aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white/60 hover:text-secondary hover:bg-white/10 transition-all" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white/60 hover:text-secondary hover:bg-white/10 transition-all" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white/60 hover:text-secondary hover:bg-white/10 transition-all" aria-label="TikTok">
              <TikTokIcon />
            </a>
          </div>

          {/* Contact Email - Side */}
          <div className={`flex items-center ${i18n.language === 'ar' ? 'md:justify-end order-3' : 'md:justify-start order-1'}`}>
            <a 
              href="mailto:malek.founders@gmail.com"
              className="text-white/50 hover:text-secondary transition-colors text-sm flex items-center gap-2"
            >
              <Mail size={14} />
              malek.founders@gmail.com
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 w-full mb-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-center gap-4 text-sm text-white/40">
          <span>{t('footer.rights')}</span>
        </div>
      </div>
    </footer>
  );
};
