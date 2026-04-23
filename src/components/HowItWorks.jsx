import { motion } from 'framer-motion';
import { UserPlus, ClipboardList, BarChart3, Compass } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const HowItWorks = () => {
  const { t, i18n } = useTranslation();

  const steps = [
    {
      id: 1,
      icon: <UserPlus size={24} />,
      title: t('howItWorks.steps.0.title'),
      description: t('howItWorks.steps.0.desc'),
      color: 'bg-secondary',
    },
    {
      id: 2,
      icon: <ClipboardList size={24} />,
      title: t('howItWorks.steps.1.title'),
      description: t('howItWorks.steps.1.desc'),
      color: 'bg-accent',
    },
    {
      id: 3,
      icon: <BarChart3 size={24} />,
      title: t('howItWorks.steps.2.title'),
      description: t('howItWorks.steps.2.desc'),
      color: 'bg-secondary',
    },
    {
      id: 4,
      icon: <Compass size={24} />,
      title: t('howItWorks.steps.3.title'),
      description: t('howItWorks.steps.3.desc'),
      color: 'bg-accent',
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-5 py-2 mb-6"
          >
            <span className="w-2 h-2 bg-accent rounded-full" />
            <span className="text-accent text-sm font-medium">{t('howItWorks.badge')}</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-bold text-slate-900"
          >
            {t('howItWorks.title')}
          </motion.h2>
        </div>

        {/* Desktop: Horizontal Stepper */}
        <div className="hidden md:block">
          {/* Connection Line */}
          <div className="relative mb-12">
            <div className={`absolute top-8 right-[calc(12.5%)] left-[calc(12.5%)] h-0.5 bg-gradient-to-l from-secondary via-accent to-secondary opacity-30 ${i18n.language === 'en' ? 'rotate-180' : ''}`} />
          </div>
          
          <div className="grid grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="text-center relative"
              >
                {/* Step Number Circle */}
                <div className="relative mx-auto mb-6">
                  <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center text-white shadow-lg mx-auto`}>
                    {step.icon}
                  </div>
                  <div className={`absolute -top-2 ${i18n.language === 'ar' ? '-right-2' : '-left-2'} w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md`}>
                    {step.id}
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm px-2">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: Vertical Stepper */}
        <div className="md:hidden space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: i18n.language === 'ar' ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`flex gap-5 items-start ${i18n.language === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}
            >
              {/* Icon + Line */}
              <div className="flex flex-col items-center">
                <div className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center text-white shadow-lg flex-shrink-0 relative`}>
                  {step.icon}
                  <div className={`absolute -top-2 ${i18n.language === 'ar' ? '-right-2' : '-left-2'} w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold`}>
                    {step.id}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="w-0.5 h-12 bg-gradient-to-b from-secondary/30 to-transparent mt-2" />
                )}
              </div>
              
              {/* Content */}
              <div className={`flex-1 pt-2 ${i18n.language === 'ar' ? 'text-right' : 'text-left'}`}>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
