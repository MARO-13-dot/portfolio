import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import { GithubIcon } from './GithubIcon';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const categoryColors: Record<string, string> = {
  flutter: 'from-violet-600/20 to-cyan-600/20',
  web: 'from-emerald-600/20 to-blue-600/20',
  ai: 'from-amber-600/20 to-rose-600/20',
};

const categoryAccents: Record<string, string> = {
  flutter: '#7c3aed',
  web: '#10b981',
  ai: '#f59e0b',
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const gradientClass = categoryColors[project.category] ?? categoryColors['flutter'];
  const accentColor = categoryAccents[project.category] ?? '#7c3aed';

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`
        relative group rounded-2xl border border-slate-800 bg-[#111118]
        overflow-hidden card-hover flex flex-col h-full
        ${project.featured ? 'ring-1 ring-violet-600/30' : ''}
      `}
    >
      {/* Top gradient bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${gradientClass} opacity-80`} />

      {/* Card visual header */}
      <div
        className={`relative h-44 bg-gradient-to-br ${gradientClass} flex items-center justify-center overflow-hidden`}
      >
        {/* Abstract background pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, ${accentColor} 0%, transparent 60%), radial-gradient(circle at 80% 50%, ${accentColor} 0%, transparent 60%)`
          }}
        />

        {/* Mock phone screen for flutter projects */}
        {(project.category === 'flutter' || project.category === 'ai') && (
          <div className="relative z-10 w-20 h-36 rounded-[14px] border-2 border-slate-600/50 bg-slate-900/80 backdrop-blur-sm shadow-2xl flex flex-col overflow-hidden">
            <div className="h-2 bg-slate-800 rounded-t-[12px] flex items-center justify-center">
              <div className="w-6 h-0.5 bg-slate-700 rounded" />
            </div>
            <div className="flex-1 p-1.5 flex flex-col gap-1">
              <div className="h-4 rounded bg-gradient-to-r from-violet-700/60 to-cyan-700/40 w-full" />
              <div className="h-2 rounded bg-slate-700/60 w-4/5" />
              <div className="h-2 rounded bg-slate-700/40 w-3/5" />
              <div className="flex gap-1 mt-1">
                <div className="w-7 h-7 rounded bg-violet-800/60 flex-shrink-0" />
                <div className="flex-1 flex flex-col gap-1 justify-center">
                  <div className="h-1.5 rounded bg-slate-700/60 w-full" />
                  <div className="h-1.5 rounded bg-slate-700/40 w-2/3" />
                </div>
              </div>
              <div className="flex gap-1 mt-0.5">
                <div className="w-7 h-7 rounded bg-cyan-800/40 flex-shrink-0" />
                <div className="flex-1 flex flex-col gap-1 justify-center">
                  <div className="h-1.5 rounded bg-slate-700/50 w-full" />
                  <div className="h-1.5 rounded bg-slate-700/30 w-3/4" />
                </div>
              </div>
            </div>
            <div className="h-4 bg-slate-800/70 flex items-center justify-around px-2">
              {['⬡', '◎', '□'].map((s, i) => (
                <span key={i} className="text-[6px] text-slate-500">{s}</span>
              ))}
            </div>
          </div>
        )}

        {/* Web project mockup */}
        {project.category === 'web' && (
          <div className="relative z-10 w-44 h-28 rounded-lg border border-slate-600/50 bg-slate-900/80 backdrop-blur-sm shadow-2xl overflow-hidden">
            <div className="h-5 bg-slate-800 flex items-center px-2 gap-1.5 border-b border-slate-700/50">
              <div className="w-2 h-2 rounded-full bg-rose-500/60" />
              <div className="w-2 h-2 rounded-full bg-amber-500/60" />
              <div className="w-2 h-2 rounded-full bg-emerald-500/60" />
              <div className="flex-1 h-2.5 rounded bg-slate-700/60 mx-2" />
            </div>
            <div className="p-2 flex flex-col gap-1.5">
              <div className="h-3 rounded bg-emerald-800/40 w-full" />
              <div className="flex gap-1.5">
                <div className="w-1/3 h-10 rounded bg-slate-700/50" />
                <div className="flex-1 flex flex-col gap-1 justify-center">
                  <div className="h-2 rounded bg-slate-700/50 w-full" />
                  <div className="h-2 rounded bg-slate-700/40 w-4/5" />
                  <div className="h-2 rounded bg-slate-700/30 w-2/3" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Badge */}
        {project.badge && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs font-semibold">
            <Star size={10} fill="currentColor" />
            {project.badge}
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-lg font-semibold text-slate-100 mb-2 group-hover:text-violet-300 transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Features list */}
        {project.features && (
          <ul className="mb-4 space-y-1">
            {project.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-xs text-slate-500">
                <span className="w-1 h-1 rounded-full bg-violet-500 flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        )}

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-800 text-slate-400 border border-slate-700/50"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 mt-auto pt-4 border-t border-slate-800">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${project.title}`}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-violet-400 transition-colors"
            >
              <GithubIcon size={14} />
              GitHub
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo for ${project.title}`}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-cyan-400 transition-colors ml-auto"
            >
              <ExternalLink size={14} />
              Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};
