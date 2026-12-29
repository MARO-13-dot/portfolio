import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Heart, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/GithubIcon';

const GITHUB_URL = 'https://github.com/MARO-13-dot';
const LINKEDIN_URL = 'https://www.linkedin.com/in/munir-hassan-31a5b3358';
const EMAIL = 'munirmohamed.dev@gmail.com';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNav = (href: string) => {
    const el = document.getElementById(href.replace('#', ''));
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800 bg-[#0d0d14]" aria-label="Site footer">
      <div className="section-container py-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid sm:grid-cols-3 gap-8 mb-10"
        >
          {/* Brand */}
          <div className="sm:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center">
                <Code2 size={16} className="text-white" />
              </div>
              <span className="font-bold text-slate-100">
                Munir<span className="text-violet-400">.dev</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Junior Flutter Developer & Software Engineering student based in Cairo, Egypt.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-9 h-9 rounded-lg border border-slate-700 flex items-center justify-center text-slate-500 hover:text-violet-400 hover:border-violet-600/50 transition-all"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-9 h-9 rounded-lg border border-slate-700 flex items-center justify-center text-slate-500 hover:text-blue-400 hover:border-blue-600/50 transition-all"
              >
                <LinkedinIcon size={16} />
              </a>
              <a
                href={`mailto:${EMAIL}`}
                aria-label="Email Munir"
                className="w-9 h-9 rounded-lg border border-slate-700 flex items-center justify-center text-slate-500 hover:text-violet-400 hover:border-violet-600/50 transition-all"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Nav links */}
          <div className="sm:col-span-1">
            <h3 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider">Navigation</h3>
            <ul className="space-y-2">
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={(e) => { e.preventDefault(); handleNav(href); }}
                    className="text-sm text-slate-500 hover:text-violet-400 transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-1">
            <h3 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider">Get In Touch</h3>
            <div className="space-y-2">
              <a href={`mailto:${EMAIL}`} className="block text-sm text-slate-500 hover:text-violet-400 transition-colors">
                {EMAIL}
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="block text-sm text-slate-500 hover:text-violet-400 transition-colors">
                github.com/MARO-13-dot
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="block text-sm text-slate-500 hover:text-blue-400 transition-colors">
                LinkedIn Profile
              </a>
              <p className="text-sm text-slate-500">Cairo, Egypt</p>
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs">
            © {year} Munir Mohamed. All rights reserved.
          </p>
          <p className="text-slate-700 text-xs flex items-center gap-1">
            Built with <Heart size={10} className="text-rose-600 fill-rose-600 mx-1" /> using React & Flutter inspiration
          </p>
        </div>
      </div>
    </footer>
  );
};
