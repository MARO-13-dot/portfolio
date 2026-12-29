import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { ContactForm } from '../components/ContactForm';
import { GithubIcon, LinkedinIcon } from '../components/GithubIcon';

const GITHUB_URL = 'https://github.com/MARO-13-dot';
const LINKEDIN_URL = 'https://www.linkedin.com/in/munir-hassan-31a5b3358';
const EMAIL = 'munirmohamed.dev@gmail.com';

const contactInfo = [
  {
    icon: <Mail size={20} />,
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    external: false,
  },
  {
    icon: <GithubIcon size={20} />,
    label: 'GitHub',
    value: 'github.com/MARO-13-dot',
    href: GITHUB_URL,
    external: true,
  },
  {
    icon: <LinkedinIcon size={20} />,
    label: 'LinkedIn',
    value: 'Munir Hassan',
    href: LINKEDIN_URL,
    external: true,
  },
  {
    icon: <Phone size={20} />,
    label: 'Phone',
    value: '+20 114 230 9750',
    href: 'tel:+201142309750',
    external: false,
  },
];

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative" aria-label="Contact section">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/5 to-transparent pointer-events-none" />

      <div className="section-container">
        <SectionTitle
          label="Contact"
          title="Let's Build Something "
          highlight="Together"
          subtitle="Have a project idea or an opportunity? Feel free to get in touch."
          centered
        />

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-[#111118] border border-slate-800 rounded-2xl p-6 space-y-5">
              <p className="text-slate-400 text-sm leading-relaxed">
                I'm currently open to freelance projects, internships, and full-time
                opportunities. If you have a project in mind or just want to talk tech,
                don't hesitate to reach out.
              </p>

              <div className="space-y-4">
                {contactInfo.map(({ icon, label, value, href, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 group"
                    aria-label={`${label}: ${value}`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-violet-400 group-hover:border-violet-600/50 group-hover:bg-violet-950/20 transition-all flex-shrink-0">
                      {icon}
                    </div>
                    <div>
                      <div className="text-xs text-slate-600 mb-0.5">{label}</div>
                      <div className="text-sm font-medium text-slate-300 group-hover:text-violet-300 transition-colors">
                        {value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="bg-[#111118] border border-slate-800 rounded-2xl p-6">
              <ContactForm />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
