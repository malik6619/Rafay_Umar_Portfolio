import { motion } from 'framer-motion';
import { Briefcase, Calendar, Award } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const experiences = [
  {
    title: 'Technical Support Engineer',
    company: 'Sybrid Private Limited (Lakson Group)',
    period: 'February 2026 – May 2026',
    responsibilities: [
      'Technical troubleshooting',
      'Hardware support',
      'Software support',
      'Customer issue resolution',
    ],
    highlight: null,
  },
  {
    title: 'Web Developer Intern',
    company: 'Arch Technologies',
    period: 'December 2025 – March 2026',
    responsibilities: [
      'Responsive websites',
      'Frontend development',
      'UI improvements',
      'Bug fixing',
    ],
    highlight: null,
  },
  {
    title: 'C++ Developer',
    company: 'Codecademy',
    period: 'May 2025 – September 2025',
    responsibilities: [
      'Object-oriented programming',
      'C++ projects',
      'Algorithm implementation',
    ],
    highlight: null,
  },
  {
    title: 'Cyber Security Intern',
    company: 'DevelopersHub Corporation',
    period: 'March 2025 – May 2025',
    responsibilities: [
      'Penetration testing',
      'Vulnerability assessment',
      'Web security',
      'Security training',
    ],
    highlight: '🏆 Best Award',
  },
  {
    title: 'Ethical Hacking Trainee',
    company: 'Corvit Systems',
    period: 'May 2024 – August 2024',
    responsibilities: [
      'Kali Linux',
      'Metasploit',
      'Nmap',
      'Wireshark',
      'Penetration Testing',
      'Malware Analysis',
    ],
    highlight: null,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold font-space text-center mb-4">
            <span className="text-cyber-blue">Experience</span>
          </h2>
          <p className="text-gray-400 text-center mb-12">Professional Journey</p>
        </AnimatedSection>

        <div className="max-w-3xl mx-auto relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyber-blue via-cyber-purple to-cyber-green" />

          {experiences.map((exp, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="relative pl-12 mb-8">
                <div className="absolute left-2 top-6 w-5 h-5 rounded-full bg-cyber-navy border-2 border-cyber-blue flex items-center justify-center">
                  <Briefcase className="w-2.5 h-2.5 text-cyber-blue" />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="glass-card p-6 hover:border-cyber-blue/30 transition-all"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-white font-space">{exp.title}</h3>
                      <p className="text-cyber-blue text-sm font-medium">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    {exp.responsibilities.map((resp, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs rounded-full bg-white/5 text-gray-300 border border-white/10"
                      >
                        {resp}
                      </span>
                    ))}
                  </div>

                  {exp.highlight && (
                    <div className="mt-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-cyber-green/10 border border-cyber-green/20 w-fit">
                      <Award className="w-4 h-4 text-cyber-green" />
                      <span className="text-cyber-green font-medium text-sm">{exp.highlight}</span>
                    </div>
                  )}
                </motion.div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;