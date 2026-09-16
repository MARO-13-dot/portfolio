import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  as: Tag = 'button',
  children,
  className = '',
  ...props
}) => {
  const base =
    'inline-flex items-center gap-2 font-semibold rounded-xl transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500 cursor-pointer select-none';

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const variants = {
    primary:
      'bg-violet-600 text-white hover:bg-violet-500 shadow-lg shadow-violet-900/40 hover:shadow-violet-600/40 hover:-translate-y-0.5 active:translate-y-0',
    secondary:
      'bg-transparent border border-slate-700 text-slate-200 hover:border-violet-500 hover:text-violet-400 hover:bg-violet-950/30 hover:-translate-y-0.5 active:translate-y-0',
    ghost:
      'bg-transparent text-slate-400 hover:text-violet-400 hover:bg-violet-950/20',
    outline:
      'bg-transparent border-2 border-violet-600 text-violet-400 hover:bg-violet-600 hover:text-white hover:-translate-y-0.5 active:translate-y-0',
  };

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (Tag === 'a') {
    return (
      <a className={classes} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};
