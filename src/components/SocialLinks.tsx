import React from 'react';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './GithubIcon';

const GITHUB_URL = 'https://github.com/MARO-13-dot';
const LINKEDIN_URL = 'https://www.linkedin.com/in/munir-hassan-31a5b3358';
const EMAIL = 'munirmohamed.dev@gmail.com';

interface SocialLinksProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  orientation?: 'horizontal' | 'vertical';
}

export const SocialLinks: React.FC<SocialLinksProps> = ({
  className = '',
  size = 'md',
  orientation = 'horizontal',
}) => {
  const sizes = { sm: 'w-8 h-8', md: 'w-10 h-10', lg: 'w-12 h-12' };
  const iconSizes = { sm: 16, md: 18, lg: 22 };

  const links = [
    {
      label: 'GitHub',
      href: GITHUB_URL,
      icon: <GithubIcon size={iconSizes[size]} />,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: LINKEDIN_URL,
      icon: <LinkedinIcon size={iconSizes[size]} />,
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:${EMAIL}`,
      icon: <Mail size={iconSizes[size]} />,
      external: false,
    },
  ];

  return (
    <div className={`flex ${orientation === 'vertical' ? 'flex-col' : 'flex-row'} gap-3 ${className}`}>
      {links.map(({ label, href, icon, external }) => (
        <a
          key={label}
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={label}
          className={`
            ${sizes[size]} rounded-xl flex items-center justify-center
            border border-slate-700 text-slate-400
            hover:border-violet-500 hover:text-violet-400 hover:bg-violet-950/30
            transition-all duration-300 hover:-translate-y-0.5
          `}
        >
          {icon}
        </a>
      ))}
    </div>
  );
};
