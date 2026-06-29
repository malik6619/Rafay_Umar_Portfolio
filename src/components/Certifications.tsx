import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const certifications = [
  { name: 'Ethical Hacking', issuer: 'Professional Certification' },
  { name: 'Introduction to Cybersecurity', issuer: 'Industry Certification' },
  { name: 'CS105 Introduction to Python', issuer: 'Academic Certification' },
  { name: 'AI for Beginners', issuer: 'Technology Certification' },
  { name: 'Cyber Security Virtual Internship Program', issuer: 'Internship Certification' },
  { name: 'Certificate of Merit', issuer: 'Academic Achievement' },
  { name: 'Technical Support Engineer', issuer: 'Professional Certification' },
];

const Certifications = () => {
  return (
    <section id="certifications" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold font-space text-center mb-4">
            <span className="text-cyber-blue">Certifications</span>
          </h2>
          <p className="text-gray-400 text-center mb-12">Professional Credentials</p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <AnimatedSection key={index} delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -3, scale: 1.02 }}
                className="glass-card p-5 flex flex-col h-full hover:border-cyber-purple/30 transition-all"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-cyber-purple/10 border border-cyber-purple/20 flex-shrink-0">
                    <Award className="w-5 h-5 text-cyber-purple" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{cert.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">{cert.issuer}</p>
                  </div>
                </div>
                <div className="mt-auto pt-3 border-t border-white/5">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <ExternalLink className="w-3 h-3" />
                    <span>Certificate placeholder</span>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;