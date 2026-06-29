import { GraduationCap, Calendar, Award } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const Education = () => {
  return (
    <section id="education" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold font-space text-center mb-4">
            <span className="text-cyber-blue">Education</span>
          </h2>
          <p className="text-gray-400 text-center mb-12">Academic Background</p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="max-w-3xl mx-auto">
            <div className="relative pl-8 border-l-2 border-cyber-blue/30">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-cyber-blue flex items-center justify-center">
                <GraduationCap className="w-3 h-3 text-black" />
              </div>

              <div className="glass-card p-6 sm:p-8 ml-4">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white font-space">
                      Bachelor of Science in Information Technology
                    </h3>
                    <p className="text-cyber-blue font-medium mt-1">
                      University of Agriculture Faisalabad
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>August 2022 – June 2026</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 mt-4">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyber-blue/10 border border-cyber-blue/20">
                    <Award className="w-4 h-4 text-cyber-blue" />
                    <span className="text-white font-medium">CGPA: 3.66 / 4.00</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyber-green/10 border border-cyber-green/20">
                    <GraduationCap className="w-4 h-4 text-cyber-green" />
                    <span className="text-white font-medium">Graduated</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Education;