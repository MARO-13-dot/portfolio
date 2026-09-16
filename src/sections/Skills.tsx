import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { SkillCard } from '../components/SkillCard';
import { skillCategories } from '../data/skills';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative" aria-label="Skills section">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/20 to-transparent pointer-events-none" />

      <div className="section-container">
        <SectionTitle
          label="Skills"
          title="What I "
          highlight="work with"
          subtitle="A focused set of technologies I use to build modern mobile and web applications."
          centered
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="bg-[#111118] border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-colors flex flex-col"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xl" role="img" aria-hidden="true">
                  {category.icon}
                </span>
                <h3 className="font-semibold text-slate-200 text-sm">{category.title}</h3>
              </div>

              <div className="flex flex-col gap-2">
                {category.skills.map((skill, skillIdx) => (
                  <SkillCard
                    key={skill.name}
                    name={skill.name}
                    index={catIdx * 10 + skillIdx}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
