import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Team = () => {
  const { t, i18n } = useTranslation();

  const members = [
    {
      name: t('team.members.0.name'),
      role: t('team.members.0.role'),
      bio: t('team.members.0.bio'),
      initials: i18n.language === 'ar' ? 'ك.ح' : 'K.H',
      color: 'from-secondary to-green-light',
    },
    {
      name: t('team.members.1.name'),
      role: t('team.members.1.role'),
      bio: t('team.members.1.bio'),
      initials: i18n.language === 'ar' ? 'ن.ع' : 'N.A',
      color: 'from-accent to-gold-light',
    },
    {
      name: t('team.members.2.name'),
      role: t('team.members.2.role'),
      bio: t('team.members.2.bio'),
      initials: i18n.language === 'ar' ? 'ن.م' : 'N.M',
      color: 'from-purple-500 to-violet-500',
    },
    {
      name: t('team.members.3.name'),
      role: t('team.members.3.role'),
      bio: t('team.members.3.bio'),
      initials: i18n.language === 'ar' ? 'م.أ' : 'M.A',
      color: 'from-blue-500 to-indigo-500',
    }
  ];

  return (
    <section id="team" className="py-24 bg-white relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded-full px-5 py-2 mb-6"
          >
            <span className="w-2 h-2 bg-primary rounded-full" />
            <span className="text-primary text-sm font-medium">{t('team.badge')}</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4"
          >
            {t('team.title')}
          </motion.h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            {t('team.subtitle')}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white rounded-2xl border border-slate-100 p-6 shadow-sm card-hover text-center group ${i18n.language === 'ar' ? 'text-right' : 'text-left'}`}
            >
              {/* Avatar Circle */}
              <div className={`w-20 h-20 bg-gradient-to-br ${member.color} rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                <span className="text-white font-bold text-xl">{member.initials}</span>
              </div>

              {/* Name */}
              <h3 className="text-lg font-bold text-slate-900 mb-1">{member.name}</h3>
              
              {/* Role Badge */}
              <div className="inline-block bg-accent/10 text-accent px-4 py-1 rounded-full text-xs font-bold mb-4">
                {member.role}
              </div>
              
              {/* Bio */}
              <p className="text-slate-500 text-sm leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
