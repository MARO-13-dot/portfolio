import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative" aria-label="Experience and education section">
      <div className="section-container">
        <SectionTitle
          label="Experience"
          title="My "
          highlight="Journey"
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Work Experience */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 rounded-xl bg-violet-950/50 border border-violet-800/40 flex items-center justify-center">
                <Briefcase size={18} className="text-violet-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-200">Work Experience</h3>
            </div>

            <div className="relative pl-6 border-l-2 border-slate-800">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative mb-8"
              >
                {/* Timeline dot */}
                <div className="absolute -left-[29px] top-1.5 w-4 h-4 rounded-full bg-violet-600 border-2 border-[#0a0a0f]" />

                <div className="bg-[#111118] border border-slate-800 rounded-2xl p-6 card-hover">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h4 className="font-semibold text-slate-100 text-base sm:text-lg">Flutter Developer Trainee</h4>
                      <p className="text-violet-400 text-sm font-medium mt-0.5">Information Technology Institute (ITI)</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-violet-950/60 border border-violet-800/40 text-violet-400">
                        120 Hours
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Calendar size={12} />
                        Jul 2026 – Aug 2026
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <MapPin size={12} />
                        Cairo, Egypt
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    Completed an intensive Flutter Development training program at the Information Technology Institute (ITI),
                    focused on hands-on cross-platform mobile development, clean architecture, and modern mobile app tooling.
                  </p>

                  <ul className="space-y-2 mb-5">
                    {[
                      'Completed a 120-hour intensive Flutter Development training program.',
                      'Developed mobile applications using Flutter & Dart.',
                      'Integrated REST APIs to retrieve and display dynamic data.',
                      'Worked with Firebase for backend and application services.',
                      'Applied state management techniques to build structured and maintainable applications.',
                      'Used Git & GitHub for version control and project management.',
                      'Built practical Flutter projects throughout the training program.',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-400 leading-snug">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-500 flex-shrink-0 mt-1.5" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                    {['Flutter', 'Dart', 'REST APIs', 'Firebase', 'State Management', 'Git & GitHub'].map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-xs font-medium rounded-md bg-slate-900/80 text-violet-300 border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 rounded-xl bg-cyan-950/50 border border-cyan-800/40 flex items-center justify-center">
                <GraduationCap size={18} className="text-cyan-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-200">Education</h3>
            </div>

            <div className="relative pl-6 border-l-2 border-slate-800">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="relative mb-8"
              >
                {/* Timeline dot */}
                <div className="absolute -left-[29px] top-1.5 w-4 h-4 rounded-full bg-cyan-500 border-2 border-[#0a0a0f]" />

                <div className="bg-[#111118] border border-slate-800 rounded-2xl p-6 card-hover">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h4 className="font-semibold text-slate-100">B.Sc. Software Engineering</h4>
                      <p className="text-cyan-400 text-sm font-medium mt-0.5">Ahram Canadian University</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-cyan-950/60 border border-cyan-800/40 text-cyan-400">
                        4th Year
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-slate-900/60 rounded-xl p-3 text-center">
                      <div className="text-2xl font-bold text-gradient">3.0</div>
                      <div className="text-xs text-slate-500 mt-0.5">GPA / 4.0</div>
                    </div>
                    <div className="bg-slate-900/60 rounded-xl p-3 text-center">
                      <div className="text-2xl font-bold text-cyan-400">2026</div>
                      <div className="text-xs text-slate-500 mt-0.5">Expected Grad</div>
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    Studying Software Engineering with a focus on mobile software design, object-oriented
                    programming, and modern system architectures.
                  </p>

                  <ul className="space-y-2 mb-5">
                    {[
                      'Data Structures & Algorithms',
                      'Object-Oriented Programming (OOP)',
                      'Database Systems & SQL',
                      'Software Architecture & Design Patterns',
                      'Mobile Application Development',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-400 leading-snug">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0 mt-1.5" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
                    <MapPin size={12} />
                    Cairo, Egypt
                  </div>

                  {/* Coursework badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                    {['OOP', 'Algorithms', 'Data Structures', 'Databases', 'System Design'].map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-xs font-medium rounded-md bg-slate-900/80 text-cyan-300 border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
