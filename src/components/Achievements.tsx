import { motion } from 'framer-motion';
import { Trophy, Laptop, Shield, Code2, Award } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const achievements = [
  {
    icon: Laptop,
    title: 'Prime Minister Youth Laptop Scheme Phase IV Recipient',
    color: 'cyber-blue',
  },
  {
    icon: Trophy,
    title: 'Best Award – DevelopersHub Cybersecurity Internship',
    color: 'cyber-green',
  },
  {
    icon: Shield,
    title: 'Built Personal Ethical Hacking Lab',
    color: 'cyber-purple',
  },
  {
    icon: Code2,
    title: 'Developed Multiple Cybersecurity Projects',
    color: 'cyber-blue',
  },
  {
    icon: Award,
    title: 'Earned Certifications in Cybersecurity, Python, AI, and Ethical Hacking',
    color: 'cyber-green',
  },
];

const softSkills = [
  'Problem Solving',
  'Communication',
  'Teamwork',
  'Innovation',
  'Precision',
  'Dedication',
  'Time Management',
  'Analytical Thinking',
];

const languages = [
  { name: 'English', level: 85 },
  { name: 'Urdu', level: 95 },
  { name: 'Punjabi', level: 90 },
];

const getIconColor = (color: string) => {
  switch (color) {
    case 'cyber-blue': return 'text-cyber-blue';
    case 'cyber-green': return 'text-cyber-green';
    case 'cyber-purple': return 'text-cyber-purple';
    default: return 'text-cyber-blue';
  }
};

const getBgColor = (color: string) => {
  switch (color) {
    case 'cyber-blue': return 'bg-cyber-blue/10 border-cyber-blue/20';
    case 'cyber-green': return 'bg-cyber-green/10 border-cyber-green/20';
    case 'cyber-purple': return 'bg-cyber-purple/10 border-cyber-purple/20';
    default: return 'bg-cyber-blue/10 border-cyber-blue/20';
  }
};

const Achievements = () => {
  return (
    <section id="achievements" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        {/* Key Achievements */}
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold font-space text-center mb-4">
            Key <span className="text-cyber-blue">Achievements</span>
          </h2>
          <p className="text-gray-400 text-center mb-12">Milestones & Recognition</p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto mb-20">
          {achievements.map((achievement, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -3 }}
                className={`glass-card p-5 flex items-start gap-3 h-full hover:border-white/20 transition-all`}
              >
                <div className={`p-2.5 rounded-lg border flex-shrink-0 ${getBgColor(achievement.color)}`}>
                  <achievement.icon className={`w-5 h-5 ${getIconColor(achievement.color)}`} />
                </div>
                <p className="text-sm text-gray-300 font-medium">{achievement.title}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Soft Skills */}
        <AnimatedSection>
          <h3 className="text-2xl font-bold font-space text-center mb-8">
            Soft <span className="text-cyber-purple">Skills</span>
          </h3>
        </AnimatedSection>

        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto mb-20">
          {softSkills.map((skill, index) => (
            <AnimatedSection key={index} delay={index * 0.05}>
              <motion.div
                whileHover={{ y: -3, scale: 1.05 }}
                className="px-5 py-3 glass-card text-sm text-gray-300 font-medium hover:text-white hover:border-cyber-purple/30 transition-all cursor-default"
              >
                {skill}
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Languages */}
        <AnimatedSection>
          <h3 className="text-2xl font-bold font-space text-center mb-8">
            <span className="text-cyber-green">Languages</span>
          </h3>
        </AnimatedSection>

        <div className="max-w-md mx-auto space-y-4">
          {languages.map((lang, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-300 font-medium">{lang.name}</span>
                  <span className="text-xs text-gray-500">{lang.level}%</span>
                </div>
                <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
                    className="h-full rounded-full bg-cyber-green"
                  />
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;