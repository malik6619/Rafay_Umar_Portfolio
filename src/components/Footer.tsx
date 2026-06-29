import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © 2026 Rafay Umar. Designed & Developed with ❤️ using React + TypeScript + Tailwind CSS.
          </p>

          <div className="flex items-center gap-4">
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="https://github.com/malik6619"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyber-blue/30 transition-colors"
            >
              <Github className="w-4 h-4 text-gray-400" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="https://www.linkedin.com/in/rafayumar/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyber-blue/30 transition-colors"
            >
              <Linkedin className="w-4 h-4 text-gray-400" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="mailto:007moonmalik@gmail.com"
              className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyber-blue/30 transition-colors"
            >
              <Mail className="w-4 h-4 text-gray-400" />
            </motion.a>
          </div>
        </div>

        {/* Back to Top */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-cyber-blue/20 border border-cyber-blue/30 text-cyber-blue hover:bg-cyber-blue/30 transition-all z-40"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      </div>
    </footer>
  );
};

export default Footer;