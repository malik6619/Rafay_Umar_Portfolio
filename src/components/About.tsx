import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Linkedin, Github, Globe } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const About = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold font-space text-center mb-4">
            About <span className="text-cyber-blue">Me</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            From IT student to cybersecurity enthusiast — my journey in technology
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="glass-card p-8 sm:p-12 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 font-space">Rafay Umar</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  I am a passionate Information Technology graduate specializing in Cybersecurity, Ethical Hacking, and Web Development. My journey started with curiosity about how systems work and evolved into a deep commitment to securing digital infrastructure and building innovative web solutions.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  Dedicated to designing secure, scalable, and innovative digital solutions while continuously learning emerging technologies in AI, penetration testing, and full-stack development.
                </p>
              </div>

              <div className="space-y-4">
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <MapPin className="w-5 h-5 text-cyber-blue flex-shrink-0" />
                  <span className="text-gray-300">Toba Tek Singh, Punjab, Pakistan</span>
                </motion.div>

                <motion.a
                  whileHover={{ x: 5 }}
                  href="mailto:007moonmalik@gmail.com"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <Mail className="w-5 h-5 text-cyber-blue flex-shrink-0" />
                  <span className="text-gray-300">007moonmalik@gmail.com</span>
                </motion.a>

                <motion.a
                  whileHover={{ x: 5 }}
                  href="tel:+923336866108"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <Phone className="w-5 h-5 text-cyber-blue flex-shrink-0" />
                  <span className="text-gray-300">+92 333 6866108</span>
                </motion.a>

                <motion.a
                  whileHover={{ x: 5 }}
                  href="https://www.linkedin.com/in/rafayumar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <Linkedin className="w-5 h-5 text-cyber-blue flex-shrink-0" />
                  <span className="text-gray-300">linkedin.com/in/rafayumar</span>
                </motion.a>

                <motion.a
                  whileHover={{ x: 5 }}
                  href="https://github.com/malik6619"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <Github className="w-5 h-5 text-cyber-blue flex-shrink-0" />
                  <span className="text-gray-300">github.com/malik6619</span>
                </motion.a>

                <motion.a
                  whileHover={{ x: 5 }}
                  href="https://rafayumarportfolio.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <Globe className="w-5 h-5 text-cyber-blue flex-shrink-0" />
                  <span className="text-gray-300">rafayumarportfolio.netlify.app</span>
                </motion.a>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;