import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { Button } from '../components/Button';
import { GithubIcon, LinkedinIcon } from '../components/GithubIcon';

const GITHUB_URL = 'https://github.com/MARO-13-dot';
const LINKEDIN_URL = 'https://www.linkedin.com/in/munir-hassan-31a5b3358';
const EMAIL = 'munirmohamed.dev@gmail.com';

const techBadges = [
  { label: 'Flutter', color: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' },
  { label: 'Dart', color: 'bg-blue-500/10 border-blue-500/30 text-blue-400' },
  { label: 'Firebase', color: 'bg-amber-500/10 border-amber-500/30 text-amber-400' },
  { label: 'BLoC', color: 'bg-violet-500/10 border-violet-500/30 text-violet-400' },
  { label: 'REST API', color: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' },
  { label: 'Supabase', color: 'bg-teal-500/10 border-teal-500/30 text-teal-400' },
];

const codeLines = [
  { text: 'class MunirApp extends StatelessWidget {', indent: 0 },
  { text: "  final String role = 'Flutter Dev';", indent: 1 },
  { text: "  final String status = 'available';", indent: 1 },
  { text: '', indent: 0 },
  { text: '  @override', indent: 1 },
  { text: '  Widget build(BuildContext ctx) {', indent: 1 },
  { text: '    return Portfolio(', indent: 2 },
  { text: "      passion: 'Mobile Apps',", indent: 3 },
  { text: '    );', indent: 2 },
  { text: '  }', indent: 1 },
  { text: '}', indent: 0 },
];

export const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let particles: Array<{ x: number; y: number; r: number; vx: number; vy: number; alpha: number }> = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const init = () => {
      particles = [];
      for (let i = 0; i < 60; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.5 + 0.5,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          alpha: Math.random() * 0.4 + 0.1,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(124, 58, 237, ${p.alpha})`;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(124, 58, 237, ${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    resize();
    init();
    draw();

    const resizeObserver = new ResizeObserver(() => { resize(); init(); });
    resizeObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen pb-16 overflow-hidden grid-bg"
      style={{ paddingTop: '100px' }}
      aria-label="Hero section"
    >
      {/* Canvas particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Gradient blobs */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl animate-blob pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7c3aed, transparent)' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl animate-blob-delay pointer-events-none"
        style={{ background: 'radial-gradient(circle, #06b6d4, transparent)' }}
        aria-hidden="true"
      />

      <div className="section-container relative z-10 pt-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT — Text */}
          <div>
            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 text-sm text-slate-500 mb-5"
            >
              <MapPin size={14} className="text-violet-500" />
              Cairo, Egypt
            </motion.div>

            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-violet-400 font-medium text-lg mb-3"
            >
              Hi, I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-100 leading-tight mb-4"
            >
              Munir{' '}
              <span className="text-gradient">Mohamed</span>
              <span className="text-violet-500">.</span>
            </motion.h1>

            {/* Role */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl sm:text-3xl font-semibold text-slate-300 mb-5"
            >
              Junior Flutter Developer
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg"
            >
              I build modern, scalable mobile applications using Flutter, Dart, and
              backend services like Firebase and Supabase.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <Button
                as="a"
                href="#projects"
                size="lg"
                onClick={(e: React.MouseEvent) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                View My Projects
                <ArrowRight size={16} />
              </Button>
              <a
                href={`${import.meta.env.BASE_URL}cv.pdf`}
                download
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-xl bg-transparent border border-slate-700 text-slate-200 hover:border-violet-500 hover:text-violet-400 hover:bg-violet-950/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              >
                <Download size={16} />
                Download CV
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-4"
            >
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-10 h-10 rounded-xl border border-slate-700 flex items-center justify-center text-slate-400 hover:text-violet-400 hover:border-violet-600/50 hover:bg-violet-950/20 transition-all duration-200 hover:-translate-y-0.5"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-10 h-10 rounded-xl border border-slate-700 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-600/50 hover:bg-blue-950/20 transition-all duration-200 hover:-translate-y-0.5"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={`mailto:${EMAIL}`}
                aria-label="Send email"
                className="w-10 h-10 rounded-xl border border-slate-700 flex items-center justify-center text-slate-400 hover:text-violet-400 hover:border-violet-600/50 hover:bg-violet-950/20 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Mail size={18} />
              </a>
              <span className="text-slate-600 text-sm font-mono">open to opportunities</span>
            </motion.div>
          </div>

          {/* RIGHT — Real photo + floating badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="flex items-center gap-3">
              {/* Left badges column */}
              <div className="flex flex-col gap-3">
                {[techBadges[0], techBadges[2], techBadges[4]].map((badge, i) => (
                  <motion.div
                    key={badge.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.15, duration: 0.4 }}
                  >
                    <div
                      className={`px-3 py-1.5 rounded-xl border text-xs font-semibold backdrop-blur-sm glass animate-float-delayed ${badge.color}`}
                      style={{ animationDelay: `${i * 0.8}s` }}
                    >
                      {badge.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Profile photo */}
              <div className="relative">
                {/* Glow ring */}
                <div className="absolute inset-0 rounded-3xl glow-primary animate-pulse-glow opacity-40" />
                <div className="relative z-10 rounded-3xl overflow-hidden border-2 border-violet-800/40 animate-float shadow-2xl shadow-violet-950/50">
                  <img
                    src={`${import.meta.env.BASE_URL}munir.jpg`}
                    alt="Munir Mohamed — Junior Flutter Developer"
                    className="w-72 h-96 object-cover object-top"
                    loading="eager"
                  />
                  {/* Bottom gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/70 via-transparent to-transparent" />
                  {/* Name card at bottom */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="glass rounded-xl p-2.5 bg-black/60 border border-white/10 backdrop-blur-md">
                      <p className="text-white font-semibold text-xs sm:text-sm">Munir Mohamed</p>
                      <p className="text-violet-400 text-[11px]">Junior Flutter Developer</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right badges column */}
              <div className="flex flex-col gap-3">
                {[techBadges[1], techBadges[3], techBadges[5]].map((badge, i) => (
                  <motion.div
                    key={badge.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.15, duration: 0.4 }}
                  >
                    <div
                      className={`px-3 py-1.5 rounded-xl border text-xs font-semibold backdrop-blur-sm glass animate-float-delayed ${badge.color}`}
                      style={{ animationDelay: `${i * 0.8 + 0.4}s` }}
                    >
                      {badge.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Code snippet */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-16 lg:mt-20 hidden sm:block max-w-2xl"
        >
          <div className="glass rounded-2xl border border-slate-800 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-800 bg-slate-900/40">
              <div className="w-3 h-3 rounded-full bg-rose-500/60" />
              <div className="w-3 h-3 rounded-full bg-amber-500/60" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
              <span className="ml-2 text-xs text-slate-600 font-mono">main.dart</span>
            </div>
            <div className="p-4 font-mono text-xs sm:text-sm leading-relaxed">
              {codeLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 + i * 0.08 }}
                  className="flex"
                >
                  <span className="text-slate-700 select-none w-8 text-right mr-3 flex-shrink-0 inline-block">
                    {line.text ? i + 1 : ''}
                  </span>
                  <span
                    className={`whitespace-pre ${
                      line.text.startsWith('class') || line.text.startsWith('  @override')
                        ? 'text-violet-400'
                        : line.text.includes("'")
                        ? 'text-emerald-400'
                        : 'text-slate-300'
                    }`}
                  >
                    {line.text || '\u00A0'}
                  </span>
                </motion.div>
              ))}
              <div className="flex mt-1">
                <span className="text-slate-700 select-none w-8 text-right mr-3 inline-block">{codeLines.length + 1}</span>
                <span className="text-slate-300">
                  <span className="animate-blink text-violet-400">|</span>
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
