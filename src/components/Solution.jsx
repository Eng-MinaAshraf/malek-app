import { motion } from 'framer-motion';
import { Brain, Users, FileText, BarChart3, BookOpen, Calculator } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Solution = () => {
  const { t, i18n } = useTranslation();

  const features = [
    {
      icon: <Brain size={28} />,
      title: t('solution.features.0.title'),
      description: t('solution.features.0.desc'),
      gradient: 'from-secondary to-green-light',
    },
    {
      icon: <Users size={28} />,
      title: t('solution.features.1.title'),
      description: t('solution.features.1.desc'),
      gradient: 'from-accent to-gold-light',
    },
    {
      icon: <FileText size={28} />,
      title: t('solution.features.2.title'),
      description: t('solution.features.2.desc'),
      gradient: 'from-blue-500 to-indigo-500',
    },
    {
      icon: <BarChart3 size={28} />,
      title: t('solution.features.3.title'),
      description: t('solution.features.3.desc'),
      gradient: 'from-purple-500 to-violet-500',
    },
    {
      icon: <BookOpen size={28} />,
      title: t('solution.features.4.title'),
      description: t('solution.features.4.desc'),
      gradient: 'from-rose-500 to-pink-500',
    },
    {
      icon: <Calculator size={28} />,
      title: t('solution.features.5.title'),
      description: t('solution.features.5.desc'),
      gradient: 'from-teal-500 to-cyan-500',
    }
  ];

  return (
    <section id="solution" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" style={{ 
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,182,122,0.08) 1px, transparent 0)',
          backgroundSize: '40px 40px' 
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/20 rounded-full px-5 py-2 mb-6"
          >
            <span className="w-2 h-2 bg-secondary rounded-full" />
            <span className="text-secondary text-sm font-medium">{t('solution.badge')}</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-bold text-slate-900 mb-6"
          >
            {t('solution.title')}
          </motion.h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            {t('solution.subtitle')}
          </p>
        </div>

        {/* Features Grid - 2 columns desktop, 1 mobile */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`bg-white p-8 rounded-2xl border border-slate-100 shadow-sm card-hover group ${i18n.language === 'ar' ? 'text-right' : 'text-left'}`}
            >
              <div className={`flex items-start gap-5 ${i18n.language === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-500 leading-relaxed text-sm">{feature.description}</p>
                </div>
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center text-white shadow-lg flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all`}>
                  {feature.icon}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solution;
