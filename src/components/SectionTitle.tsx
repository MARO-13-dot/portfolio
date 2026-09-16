import React from 'react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  label?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  label,
  title,
  highlight,
  subtitle,
  centered = false,
}) => {
  const titleParts = highlight
    ? title.split(highlight)
    : [title];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-14 ${centered ? 'text-center' : ''}`}
    >
      {label && (
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-widest uppercase text-violet-400 bg-violet-950/50 border border-violet-800/50 rounded-full mb-4">
          {label}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">
        {highlight ? (
          <>
            {titleParts[0]}
            <span className="text-gradient">{highlight}</span>
            {titleParts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {subtitle && (
        <p className="mt-4 text-slate-400 text-lg max-w-2xl">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
