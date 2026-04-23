import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Languages, ChevronDown, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import logoImg from '../assets/LoGo.png';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setMobileMenuOpen(false);
    setLangDropdownOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.problem'), href: '#problem' },
    { name: t('nav.solution'), href: '#solution' },
    { name: t('nav.howItWorks'), href: '#how-it-works' },
    { name: t('nav.team'), href: '#team' },
    { name: t('nav.faq'), href: '#faq' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-primary/95 backdrop-blur-lg shadow-lg shadow-primary/20 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-3 items-center">
        {/* Left: Logo */}
        <div className="flex justify-start">
          <motion.a 
            href="#"
            initial={{ opacity: 0, x: i18n.language === 'ar' ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 group"
          >
            <div className="w-12 h-12 flex items-center justify-center group-hover:scale-110 transition-transform overflow-hidden">
              <img src={logoImg} alt="Malek Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-2xl font-bold text-white">{t('brandName')}</span>
          </motion.a>
        </div>

        {/* Center: Desktop Links */}
        <div className="hidden md:flex justify-center items-center gap-8">
          {navLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="font-medium text-white/70 hover:text-secondary transition-colors text-sm whitespace-nowrap"
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        {/* Right: Language Switcher and CTA */}
        <div className="flex justify-end items-center gap-4">
          {/* Language Switcher (Desktop) */}
          <div className="hidden md:block relative">
            <button 
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors group"
            >
              <ChevronDown size={14} className={`transition-transform duration-300 ${langDropdownOpen ? 'rotate-180' : ''}`} />
              <span className="text-sm font-bold uppercase">{i18n.language}</span>
              <Languages size={18} className="text-secondary" />
            </button>

            <AnimatePresence>
              {langDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full mt-3 right-0 bg-navy-mid border border-white/10 rounded-xl shadow-2xl p-2 min-w-[120px] overflow-hidden"
                >
                  <button 
                    onClick={() => changeLanguage('en')}
                    className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${i18n.language === 'en' ? 'bg-secondary/10 text-secondary font-bold' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
                  >
                    English
                  </button>
                  <button 
                    onClick={() => changeLanguage('ar')}
                    className={`w-full text-right px-4 py-2 rounded-lg text-sm transition-colors ${i18n.language === 'ar' ? 'bg-secondary/10 text-secondary font-bold' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
                  >
                    العربية
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.a
            href="#cta"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="hidden md:block bg-secondary text-white px-6 py-2.5 rounded-xl font-bold hover:bg-green-light transition-all cta-shadow text-sm"
          >
            {t('nav.cta')}
          </motion.a>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-primary border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-white/80 hover:text-secondary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex items-center gap-4 py-2" dir="ltr">
                <button 
                  onClick={() => changeLanguage('en')}
                  className={`text-lg transition-colors ${i18n.language === 'en' ? 'text-secondary font-bold' : 'text-white/60'}`}
                >
                  EN
                </button>
                <span className="text-white/20">|</span>
                <button 
                  onClick={() => changeLanguage('ar')}
                  className={`text-lg transition-colors ${i18n.language === 'ar' ? 'text-secondary font-bold' : 'text-white/60'}`}
                >
                  عربي
                </button>
              </div>
              <a 
                href="#cta"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-secondary text-white w-full py-3 rounded-xl font-bold mt-2 text-center hover:bg-green-light transition-all"
              >
                {t('nav.cta')}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
