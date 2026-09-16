import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';

const stats = [
  { value: '4th', label: 'Year Student', sub: 'Software Engineering' },
  { value: '6+', label: 'Projects Built', sub: 'Flutter & Web' },
  { value: '3', label: 'State Solutions', sub: 'Provider · BLoC · Riverpod' },
];

const highlights = [
  'Flutter & Dart',
  'REST APIs',
  'Firebase & Supabase',
  'State Management',
  'Git & GitHub',
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative" aria-label="About section">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/5 to-transparent pointer-events-none" />

      <div className="section-container">
        <SectionTitle
          label="About Me"
          title="Building things that "
          highlight="matter"
        />

        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Left — Bio */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <p className="text-slate-300 text-lg leading-relaxed">
              I'm a <span className="text-violet-400 font-medium">Software Engineering student</span> in my 4th year at
              Ahram Canadian University, Cairo — and a Junior Flutter Developer passionate about
              building modern, practical mobile applications.
            </p>
            <p className="text-slate-400 leading-relaxed">
              I focus on writing clean, maintainable Flutter code and enjoy the full cycle of
              mobile development — from designing the UI to integrating backend services and
              managing application state effectively.
            </p>
            <p className="text-slate-400 leading-relaxed">
              My experience spans cross-platform mobile development with Flutter and Dart,
              backend integration using REST APIs, Firebase, and Supabase, and state management
              approaches including Provider, BLoC, and Riverpod.
            </p>

            {/* Skill highlights */}
            <div className="pt-2">
              <p className="text-sm font-medium text-slate-500 mb-3 uppercase tracking-wider">
                Technologies I work with
              </p>
              <div className="flex flex-wrap gap-2">
                {highlights.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 text-sm font-medium text-violet-300 bg-violet-950/40 border border-violet-800/40 rounded-lg"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Stats + Card */}
          <div className="space-y-6">
            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-[#111118] border border-slate-800 rounded-2xl p-5 text-center card-hover"
                >
                  <div className="text-3xl font-bold text-gradient mb-1">{stat.value}</div>
                  <div className="text-sm font-medium text-slate-300">{stat.label}</div>
                  <div className="text-xs text-slate-600 mt-1">{stat.sub}</div>
                </motion.div>
              ))}
            </div>

            {/* Info card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass rounded-2xl border border-slate-800 p-6 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm text-slate-400">Open to new opportunities</span>
              </div>

              {[
                { label: 'Degree', value: 'Software Engineering' },
                { label: 'University', value: 'Ahram Canadian University' },
                { label: 'GPA', value: '3.0 / 4.0' },
                { label: 'Location', value: 'Cairo, Egypt' },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-slate-800/60 last:border-0">
                  <span className="text-slate-500 text-sm">{label}</span>
                  <span className="text-slate-300 text-sm font-medium">{value}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
