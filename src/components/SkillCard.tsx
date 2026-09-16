import React from 'react';
import { motion } from 'framer-motion';

interface SkillCardProps {
  name: string;
  index: number;
}

const skillIcons: Record<string, string> = {
  Flutter: '🐦',
  Dart: '🎯',
  Firebase: '🔥',
  Supabase: '⚡',
  'REST APIs': '🌐',
  Flask: '🐍',
  Provider: '📦',
  BLoC: '🔄',
  Riverpod: '🪝',
  Git: '🌿',
  GitHub: '🐙',
  'Android Studio': '🤖',
  'VS Code': '💻',
  Python: '🐍',
  HTML: '🏗️',
  CSS: '🎨',
  JavaScript: '⚡',
};

export const SkillCard: React.FC<SkillCardProps> = ({ name, index }) => {
  const icon = skillIcons[name] ?? '🔧';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="
        flex items-center gap-2.5 px-4 py-2.5 rounded-xl
        bg-slate-900/80 border border-slate-800
        hover:border-violet-600/50 hover:bg-violet-950/20
        transition-colors duration-200 cursor-default
        group
      "
    >
      <span className="text-base" role="img" aria-hidden="true">{icon}</span>
      <span className="text-sm font-medium text-slate-300 group-hover:text-violet-300 transition-colors">
        {name}
      </span>
    </motion.div>
  );
};
