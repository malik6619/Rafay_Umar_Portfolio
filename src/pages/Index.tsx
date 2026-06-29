import MatrixRain from '@/components/MatrixRain';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Certifications from '@/components/Certifications';
import Achievements from '@/components/Achievements';
import GithubSection from '@/components/GithubSection';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="relative min-h-screen bg-cyber-dark">
      {/* Background Effects */}
      <MatrixRain />
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-cyber-navy/50 via-transparent to-cyber-navy/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,191,255,0.03),transparent_70%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Achievements />
        <GithubSection />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default Index;