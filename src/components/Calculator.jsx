import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator as CalcIcon, TrendingUp, PiggyBank } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Calculator = () => {
  const { t, i18n } = useTranslation();
  const [carPrice, setCarPrice] = useState(500000);
  const [monthlySaving, setMonthlySaving] = useState(5000);
  const [years, setYears] = useState(5);
  const [showResult, setShowResult] = useState(false);

  const totalSaved = monthlySaving * 12 * years;
  const investmentReturn = totalSaved * 0.12; // assuming 12% annual return simplified
  const totalWithInvestment = totalSaved + investmentReturn;
  const canAfford = totalWithInvestment >= carPrice;
  const monthsNeeded = Math.ceil(carPrice / monthlySaving);

  const formatNumber = (num) => {
    return new Intl.NumberFormat(i18n.language === 'ar' ? 'ar-EG' : 'en-US').format(Math.round(num));
  };

  return (
    <section id="calculator" className="py-24 bg-primary relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,182,122,0.06),transparent)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-6"
          >
            <CalcIcon size={16} className="text-accent" />
            <span className="text-white/70 text-sm font-medium">{t('calculator.badge')}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-bold text-white mb-4"
          >
            {t('calculator.title')}
          </motion.h2>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            {t('calculator.subtitle')}
          </p>
        </div>

        {/* Calculator Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-dark rounded-3xl p-8 lg:p-10"
        >
          <div className="grid md:grid-cols-2 gap-10">
            {/* Inputs */}
            <div className={`space-y-8 ${i18n.language === 'ar' ? 'text-right' : 'text-left'}`}>
              {/* Car Price */}
              <div>
                <label className="flex items-center justify-between text-white/80 text-sm font-medium mb-3">
                  <span>{t('calculator.carPrice')}</span>
                  <span className="text-secondary font-bold" dir="ltr">{formatNumber(carPrice)} {t('calculator.currency')}</span>
                </label>
                <input
                  type="range"
                  min="100000"
                  max="2000000"
                  step="50000"
                  value={carPrice}
                  onChange={(e) => setCarPrice(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-secondary"
                />
                <div className="flex justify-between text-white/30 text-xs mt-1">
                  <span>{formatNumber(100000)}</span>
                  <span>{formatNumber(2000000)}</span>
                </div>
              </div>

              {/* Monthly Saving */}
              <div>
                <label className="flex items-center justify-between text-white/80 text-sm font-medium mb-3">
                  <span>{t('calculator.monthlySaving')}</span>
                  <span className="text-accent font-bold" dir="ltr">{formatNumber(monthlySaving)} {t('calculator.currency')}</span>
                </label>
                <input
                  type="range"
                  min="500"
                  max="30000"
                  step="500"
                  value={monthlySaving}
                  onChange={(e) => setMonthlySaving(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-accent"
                />
                <div className="flex justify-between text-white/30 text-xs mt-1">
                  <span>{formatNumber(500)}</span>
                  <span>{formatNumber(30000)}</span>
                </div>
              </div>

              {/* Years */}
              <div>
                <label className="flex items-center justify-between text-white/80 text-sm font-medium mb-3">
                  <span>{t('calculator.duration')}</span>
                  <span className="text-white font-bold">{years} {t('calculator.years')}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-white"
                />
                <div className="flex justify-between text-white/30 text-xs mt-1">
                  <span>{t('calculator.year')}</span>
                  <span>{formatNumber(10)} {t('calculator.years')}</span>
                </div>
              </div>

              <button
                onClick={() => setShowResult(true)}
                className="w-full bg-secondary text-white py-4 rounded-xl font-bold hover:bg-green-light transition-all cta-shadow text-lg"
              >
                {t('calculator.calculate')}
              </button>
            </div>

            {/* Results */}
            <div className="flex flex-col justify-center">
              {showResult ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`space-y-6 ${i18n.language === 'ar' ? 'text-right' : 'text-left'}`}
                >
                  {/* Total Saved */}
                  <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                    <div className={`flex items-center gap-3 mb-2 ${i18n.language === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
                      <PiggyBank size={20} className="text-secondary" />
                      <span className="text-white/60 text-sm">{t('calculator.totalSaved', { count: years })}</span>
                    </div>
                    <span className="text-3xl font-bold text-white" dir="ltr">{formatNumber(totalSaved)} {t('calculator.currency')}</span>
                  </div>

                  {/* With Investment */}
                  <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                    <div className={`flex items-center gap-3 mb-2 ${i18n.language === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
                      <TrendingUp size={20} className="text-accent" />
                      <span className="text-white/60 text-sm">{t('calculator.withInvestment')}</span>
                    </div>
                    <span className="text-3xl font-bold text-accent" dir="ltr">{formatNumber(totalWithInvestment)} {t('calculator.currency')}</span>
                  </div>

                  {/* Verdict */}
                  <div className={`rounded-2xl p-5 border ${
                    canAfford 
                      ? 'bg-secondary/10 border-secondary/30' 
                      : 'bg-amber-500/10 border-amber-500/30'
                  }`}>
                    <p className={`text-lg font-bold ${canAfford ? 'text-secondary' : 'text-amber-400'}`}>
                      {canAfford 
                        ? t('calculator.successAfford', { count: years })
                        : t('calculator.failAfford', { months: formatNumber(monthsNeeded), years: Math.ceil(monthsNeeded/12) })
                      }
                    </p>
                    <p className="text-white/50 text-sm mt-2">
                      {t('calculator.footer')}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-4">
                    <CalcIcon size={32} className="text-white/20" />
                  </div>
                  <p className="text-white/30 text-sm">{t('calculator.placeholder')}</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Calculator;
