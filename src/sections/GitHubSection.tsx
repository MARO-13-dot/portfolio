import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Star, ExternalLink } from 'lucide-react';
import { Button } from '../components/Button';
import { SectionTitle } from '../components/SectionTitle';
import { GithubIcon } from '../components/GithubIcon';

const GITHUB_URL = 'https://github.com/MARO-13-dot';

export const GitHubSection: React.FC = () => {
  return (
    <section id="github" className="py-24 relative" aria-label="GitHub section">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/20 to-transparent pointer-events-none" />

      <div className="section-container">
        <SectionTitle
          label="Open Source"
          title="Building in "
          highlight="Public"
          subtitle="Explore my development journey and projects on GitHub."
          centered
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative glass rounded-3xl border border-slate-800 p-8 sm:p-10 text-center">
            <div
              className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
              style={{ background: 'radial-gradient(circle, #7c3aed, transparent)' }}
            />

            <div className="relative z-10">
              <div className="w-20 h-20 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center mx-auto mb-6">
                <GithubIcon size={40} className="text-slate-200" />
              </div>

              <h3 className="text-2xl font-bold text-slate-100 mb-3">@MARO-13-dot</h3>
              <p className="text-slate-400 mb-8 max-w-md mx-auto">
                Check out my projects and development journey on GitHub. Flutter apps,
                web projects, and more — all built in public.
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { icon: <GitBranch size={16} />, label: 'Repositories', value: 'Public' },
                  { icon: <Star size={16} />, label: 'Projects', value: '6+' },
                  { icon: <ExternalLink size={16} />, label: 'Profile', value: 'Active' },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                    <div className="flex items-center justify-center gap-1.5 text-violet-400 mb-1">{icon}</div>
                    <div className="text-sm font-semibold text-slate-200">{value}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{label}</div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center">
                <Button as="a" href={GITHUB_URL} target="_blank" rel="noopener noreferrer" size="lg">
                  <GithubIcon size={18} />
                  Visit GitHub Profile
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
