import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

const skillCategories = [
  {
    title: 'Programming',
    color: 'cyber-blue',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'C++', level: 75 },
      { name: 'SQL', level: 80 },
      { name: 'JavaScript', level: 85 },
      { name: 'Bash', level: 70 },
    ],
  },
  {
    title: 'Cybersecurity',
    color: 'cyber-green',
    skills: [
      { name: 'Ethical Hacking', level: 85 },
      { name: 'Penetration Testing', level: 80 },
      { name: 'Vulnerability Assessment', level: 80 },
      { name: 'Network Security', level: 75 },
      { name: 'IAM', level: 70 },
    ],
  },
  {
    title: 'Security Tools',
    color: 'cyber-purple',
    skills: [
      { name: 'Kali Linux', level: 85 },
      { name: 'Metasploit', level: 80 },
      { name: 'Nmap', level: 85 },
      { name: 'Wireshark', level: 75 },
    ],
  },
  {
    title: 'Web Development',
    color: 'cyber-blue',
    skills: [
      { name: 'HTML/CSS', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'React', level: 80 },
      { name: 'TypeScript', level: 75 },
      { name: 'Tailwind CSS', level: 85 },
    ],
  },
  {
    title: 'Operating Systems',
    color: 'cyber-green',
    skills: [
      { name: 'Windows', level: 90 },
      { name: 'Linux', level: 85 },
    ],
  },
];

const getBarColor = (color: string) => {
  switch (color) {
    case 'cyber-blue': return 'bg-cyber-blue';
    case 'cyber-green': return 'bg-cyber-green';
    case 'cyber-purple': return 'bg-cyber-purple';
    default: return 'bg-cyber-blue';
  }
};

const getBorderColor = (color: string) => {
  switch (color) {
    case 'cyber-blue': return 'border-cyber-blue/30';
    case 'cyber-green': return 'border-cyber-green/30';
    case 'cyber-purple': return 'border-cyber-purple/30';
    default: return 'border-cyber-blue/30';
  }
};

const Skills = () => {
  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold font-space text-center mb-4">
            Technical <span className="text-cyber-blue">Skills</span>
          </h2>
          <p className="text-gray-400 text-center mb-12">Tools & Technologies</p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <AnimatedSection key={catIndex} delay={catIndex * 0.1}>
              <div className={`glass-card p-6 h-full border ${getBorderColor(category.color)}`}>
                <h3 className="text-lg font-bold text-white font-space mb-4">{category.title}</h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-300">{skill.name}</span>
                        <span className="text-xs text-gray-500">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: skillIndex * 0.1, ease: [0.25, 1, 0.5, 1] }}
                          className={`h-full rounded-full ${getBarColor(category.color)}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;