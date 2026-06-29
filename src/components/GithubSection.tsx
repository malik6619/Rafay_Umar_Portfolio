import { motion } from 'framer-motion';
import { Github, GitBranch, Users, Activity } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const stats = [
  { icon: Github, label: 'Repositories', value: '10+', color: 'text-cyber-blue' },
  { icon: Activity, label: 'Commits', value: '200+', color: 'text-cyber-green' },
  { icon: GitBranch, label: 'Contributions', value: '50+', color: 'text-cyber-purple' },
  { icon: Users, label: 'Followers', value: '5+', color: 'text-cyber-blue' },
];

const GithubSection = () => {
  return (
    <section className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold font-space text-center mb-4">
            <span className="text-cyber-blue">GitHub</span> Activity
          </h2>
          <p className="text-gray-400 text-center mb-12">Open Source Contributions</p>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="glass-card p-4 text-center"
                >
                  <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
                  <p className="text-2xl font-bold text-white font-space">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          {/* Contribution Graph Placeholder */}
          <AnimatedSection delay={0.3}>
            <div className="glass-card p-6">
              <div className="w-full h-32 rounded-lg bg-gradient-to-r from-cyber-navy via-cyber-dark to-cyber-navy border border-white/5 flex items-center justify-center">
                <p className="text-gray-500 text-sm">GitHub Contribution Graph</p>
              </div>
            </div>
          </AnimatedSection>

          {/* GitHub Button */}
          <AnimatedSection delay={0.4}>
            <div className="text-center mt-8">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/malik6619"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-lg text-white hover:border-cyber-blue/50 transition-all"
              >
                <Github className="w-5 h-5" />
                View GitHub Profile
              </motion.a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default GithubSection;