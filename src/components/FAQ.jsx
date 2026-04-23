import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const FAQ = () => {
  const { t, i18n } = useTranslation();
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: t('faq.items.0.q'),
      answer: t('faq.items.0.a')
    },
    {
      question: t('faq.items.1.q'),
      answer: t('faq.items.1.a')
    },
    {
      question: t('faq.items.2.q'),
      answer: t('faq.items.2.a')
    },
    {
      question: t('faq.items.3.q'),
      answer: t('faq.items.3.a')
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-5 py-2 mb-6 shadow-sm"
          >
            <MessageCircleQuestion size={16} className="text-secondary" />
            <span className="text-slate-600 text-sm font-medium">{t('faq.badge')}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4"
          >
            {t('faq.title')}
          </motion.h2>
          <p className="text-lg text-slate-500">
            {t('faq.subtitle')}
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-sm"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                className={`w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-all group ${i18n.language === 'ar' ? 'text-right' : 'text-left'}`}
              >
                <span className="text-lg font-bold text-slate-900 group-hover:text-secondary transition-colors">{faq.question}</span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                  openIndex === i ? 'bg-secondary text-white rotate-180' : 'bg-slate-100 text-slate-400'
                }`}>
                  <ChevronDown size={18} />
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className={`px-6 pb-6 text-slate-500 leading-relaxed border-t border-slate-50 pt-4 ${i18n.language === 'ar' ? 'text-right' : 'text-left'}`}>
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
