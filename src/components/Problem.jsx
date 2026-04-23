import { motion } from 'framer-motion';
import { HelpCircle, DollarSign, Building2, Globe, TrendingDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Problem = () => {
  const { t, i18n } = useTranslation();

  const problems = [
    {
      icon: <HelpCircle size={28} />,
      color: 'from-red-500/20 to-orange-500/20',
      iconColor: 'text-red-400',
      title: t('problem.cards.0.title'),
      description: t('problem.cards.0.desc')
    },
    {
      icon: <DollarSign size={28} />,
      color: 'from-amber-500/20 to-yellow-500/20',
      iconColor: 'text-amber-400',
      title: t('problem.cards.1.title'),
      description: t('problem.cards.1.desc')
    },
    {
      icon: <Building2 size={28} />,
      color: 'from-blue-500/20 to-indigo-500/20',
      iconColor: 'text-blue-400',
      title: t('problem.cards.2.title'),
      description: t('problem.cards.2.desc')
    },
    {
      icon: <Globe size={28} />,
      color: 'from-purple-500/20 to-pink-500/20',
      iconColor: 'text-purple-400',
      title: t('problem.cards.3.title'),
      description: t('problem.cards.3.desc')
    },
    {
      icon: <TrendingDown size={28} />,
      color: 'from-rose-500/20 to-red-500/20',
      iconColor: 'text-rose-400',
      title: t('problem.cards.4.title'),
      description: t('problem.cards.4.desc')
    }
  ];

  return (
    <section id="problem" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-red-50 border border-red-100 rounded-full px-5 py-2 mb-6"
          >
            <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
            <span className="text-red-600 text-sm font-medium">{t('problem.badge')}</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-bold text-slate-900 mb-6"
          >
            {t('problem.title')}
          </motion.h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            {t('problem.subtitle')}
          </p>
        </div>

        {/* Problem Cards - responsive grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white p-8 rounded-2xl border border-slate-100 shadow-sm card-hover group ${i18n.language === 'ar' ? 'text-right' : 'text-left'} ${
                index === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${problem.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <div className={problem.iconColor}>
                  {problem.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{problem.title}</h3>
              <p className="text-slate-500 leading-relaxed">{problem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;
