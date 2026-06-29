import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, FolderOpen, Github, Terminal, Shield, Cpu, Code2 } from 'lucide-react';

const roles = [
  'Cybersecurity Enthusiast',
  'Ethical Hacker',
  'Web Developer',
  'Python Developer',
  'AI Learner',
  'Penetration Tester',
  'Problem Solver',
];

const floatingIcons = [
  { icon: Code2, label: 'Python', delay: 0 },
  { icon: Terminal, label: 'Linux', delay: 0.5 },
  { icon: Cpu, label: 'React', delay: 1 },
  { icon: Github, label: 'GitHub', delay: 1.5 },
  { icon: Shield, label: 'Security', delay: 2 },
  { icon: Terminal, label: 'Kali', delay: 2.5 },
];

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[currentRole];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < role.length) {
            setDisplayText(role.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentRole((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  return (
    <section id="home" className="min-h-screen flex items-center relative section-padding pt-24">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-cyber-green font-mono text-sm mb-4"
          >
            {'>'} Hello World, I am
          </motion.p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-space text-white mb-4">
            Rafay <span className="text-cyber-blue">Umar</span>
          </h1>

          <p className="text-lg text-gray-300 mb-2">Information Technology Graduate</p>

          <div className="h-8 mb-6">
            <span className="text-xl font-space text-cyber-purple">
              {displayText}
              <span className="animate-blink border-r-2 border-cyber-blue ml-1">&nbsp;</span>
            </span>
          </div>

          <p className="text-gray-400 leading-relaxed mb-8 max-w-lg">
            Driven Information Technology graduate from the University of Agriculture Faisalabad with a strong passion for cybersecurity, ethical hacking, penetration testing, and modern web development. Experienced with Python, C++, SQL, JavaScript, Linux security tools, vulnerability assessment, and full-stack web technologies.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/CV_RU.pdf"
              download="Rafay_Umar_CV.pdf"
              className="flex items-center gap-2 px-6 py-3 bg-cyber-blue text-black font-semibold rounded-lg hover:shadow-[0_0_20px_rgba(0,191,255,0.5)] transition-all"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 border border-cyber-blue text-cyber-blue rounded-lg hover:bg-cyber-blue/10 transition-all"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="flex items-center gap-2 px-6 py-3 border border-cyber-purple text-cyber-purple rounded-lg hover:bg-cyber-purple/10 transition-all"
            >
              <FolderOpen className="w-4 h-4" />
              View Projects
            </motion.a>
          </div>
        </motion.div>

        {/* Right Side - Photo Placeholder */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
          className="flex justify-center relative"
        >
          <div className="relative">
            {/* Glowing circular frame */}
            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full animate-glow-pulse flex items-center justify-center relative">
              <div className="w-60 h-60 sm:w-76 sm:h-76 rounded-full bg-cyber-navy border-2 border-cyber-blue/50 flex items-center justify-center overflow-hidden">
                <img
                  src="/profile.jpg"
                  alt="Rafay Umar"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>

            {/* Floating icons */}
            {floatingIcons.map((item, index) => {
              const angle = (index / floatingIcons.length) * Math.PI * 2;
              const radius = 180;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <motion.div
                  key={item.label}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{ x, y }}
                  animate={{
                    y: [y - 10, y + 10, y - 10],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: item.delay,
                    ease: 'easeInOut',
                  }}
                >
                  <div className="glass-card p-2 sm:p-3">
                    <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-cyber-green" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;