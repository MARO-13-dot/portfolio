import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projects';
import type { Project } from '../data/projects';

type Filter = 'all' | 'flutter' | 'web' | 'ai';

const filters: { label: string; value: Filter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Flutter', value: 'flutter' },
  { label: 'Web', value: 'web' },
  { label: 'AI', value: 'ai' },
];

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<Filter>('all');

  const filtered: Project[] = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 relative" aria-label="Projects section">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/5 to-transparent pointer-events-none" />

      <div className="section-container">
        <SectionTitle
          label="Projects"
          title="Featured "
          highlight="Projects"
          subtitle="Some of the projects I've built using modern mobile and web technologies."
          centered
        />

        {/* Filter tabs */}
        <div className="flex justify-center mb-10">
          <div className="flex gap-2 p-1.5 bg-slate-900/60 border border-slate-800 rounded-2xl">
            {filters.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => setActiveFilter(value)}
                className={`
                  relative px-5 py-2 text-sm font-medium rounded-xl transition-all duration-200
                  ${activeFilter === value
                    ? 'text-white'
                    : 'text-slate-500 hover:text-slate-300'}
                `}
                aria-pressed={activeFilter === value}
              >
                {activeFilter === value && (
                  <motion.div
                    layoutId="filter-indicator"
                    className="absolute inset-0 bg-violet-600 rounded-xl"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Project grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-500">
            No projects found in this category.
          </div>
        )}
      </div>
    </section>
  );
};
