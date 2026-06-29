import { motion } from 'framer-motion';
import { Github, ExternalLink, FolderOpen } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const projects = [
  {
    title: 'Recon',
    description: 'Automated Reconnaissance Framework.',
    technologies: ['Bash', 'Linux', 'CLI'],
    features: ['Host Discovery', 'URL Discovery', 'Subdomain Enumeration', 'IP Scanning', 'Recon Automation'],
    github: 'https://github.com/malik6619/Recon',
    live: null,
  },
  {
    title: 'Egg-cellence in Tech',
    description: 'Nutrition platform integrating AI and technology.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind'],
    features: ['Nutrition Information', 'Healthy Recipes', 'AI Suggestions', 'Tracker', 'Community Forum'],
    github: 'https://github.com/malik6619/Egg-cellence-in-Tech-project',
    live: null,
  },
  {
    title: 'SmartCart',
    description: 'AI-powered eCommerce platform.',
    technologies: ['React', 'TypeScript', 'Tailwind', 'Vite'],
    features: ['AI Recommendations', 'Secure Cart', 'Dark Mode', 'Responsive UI'],
    github: 'https://github.com/malik6619/E-commerce-AI',
    live: null,
  },
  {
    title: 'Events-Hub',
    description: 'Self-hosted event management platform using Docker with full event lifecycle management.',
    technologies: ['Docker', 'Self-hosted', 'Event Management'],
    features: ['Custom Event Pages', 'Multiple Ticket Types', 'QR Check-ins', 'Sales Reporting'],
    github: 'https://github.com/malik6619/Events-Hub',
    live: null,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold font-space text-center mb-4">
            <span className="text-cyber-blue">Projects</span>
          </h2>
          <p className="text-gray-400 text-center mb-12">Featured Work</p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                className="glass-card p-6 h-full flex flex-col hover:border-cyber-blue/30 transition-all group"
              >
                {/* Screenshot placeholder */}
                <div className="w-full h-40 rounded-lg bg-gradient-to-br from-cyber-navy to-cyber-dark border border-white/10 mb-4 flex items-center justify-center group-hover:border-cyber-blue/30 transition-colors">
                  <FolderOpen className="w-10 h-10 text-cyber-blue/50" />
                </div>

                <h3 className="text-xl font-bold text-white font-space mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-xs rounded-full bg-cyber-blue/10 text-cyber-blue border border-cyber-blue/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-1.5 mb-6 flex-grow">
                  {project.features.map((feature, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 text-xs rounded bg-white/5 text-gray-400"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3 mt-auto">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white hover:border-cyber-blue/50 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </motion.a>
                  {project.live && (
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-cyber-blue/10 border border-cyber-blue/20 rounded-lg text-sm text-cyber-blue hover:bg-cyber-blue/20 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </motion.a>
                  )}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;