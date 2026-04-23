import { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import HowItWorks from './components/HowItWorks';
import Team from './components/Team';
import FAQ from './components/FAQ';
import Calculator from './components/Calculator';
import { FinalCTA, Footer } from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ScrollButtons from './components/ScrollButtons';

import { useTranslation } from 'react-i18next';

function App() {
  const { i18n } = useTranslation();
  const [animationKey, setAnimationKey] = useState(0);
  const hasScrolledRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      // Check if we've scrolled down a bit first
      if (window.scrollY > 300) {
        hasScrolledRef.current = true;
      }
      
      // If we return to the very top after scrolling down, increment the key to reset animations
      if (window.scrollY === 0 && hasScrolledRef.current) {
        setAnimationKey(prev => prev + 1);
        hasScrolledRef.current = false;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
      <CustomCursor />
      <Navbar />
      <main key={animationKey}>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <Calculator />
        <Team />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <ScrollButtons />
    </div>
  );
}

export default App;
