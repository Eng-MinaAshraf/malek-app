import { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

const ScrollButtons = () => {
  const [isTop, setIsTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      // If we scrolled past half the page, we consider ourselves "at the bottom" so we show ArrowUp
      setIsTop(window.scrollY < window.innerHeight);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = () => {
    if (isTop) {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <button 
      onClick={scrollTo}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-secondary text-white rounded-full flex items-center justify-center shadow-lg shadow-secondary/20 hover:bg-green-light hover:scale-110 transition-all border border-white/10"
      aria-label="Scroll page"
    >
      {isTop ? <ArrowDown size={24} /> : <ArrowUp size={24} />}
    </button>
  );
};

export default ScrollButtons;
