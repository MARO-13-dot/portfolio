import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from './Button';

interface FormState {
  name: string;
  email: string;
  message: string;
}

// ============================================================
// INTEGRATION POINT: Replace this function with your preferred
// email/backend service (e.g. EmailJS, Formspree, Netlify Forms,
// a custom API route, etc.)
// ============================================================
async function submitForm(_data: FormState): Promise<void> {
  // Example with EmailJS:
  // await emailjs.send('SERVICE_ID', 'TEMPLATE_ID', data, 'PUBLIC_KEY');

  // Example with Formspree:
  // await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(data),
  // });

  // Placeholder — simulates network delay for UI testing
  await new Promise((resolve) => setTimeout(resolve, 1200));
  // To test error state, throw an error here.
}
// ============================================================

export const ContactForm: React.FC = () => {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = 'Name is required.';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email.';
    }
    if (!form.message.trim()) newErrors.message = 'Message is required.';
    else if (form.message.trim().length < 20) newErrors.message = 'Message must be at least 20 characters.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    try {
      await submitForm(form);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const inputBase =
    'w-full bg-slate-900/60 border rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50';

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-16 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-4">
          <CheckCircle size={32} className="text-emerald-400" />
        </div>
        <h3 className="text-xl font-semibold text-slate-100 mb-2">Message Sent!</h3>
        <p className="text-slate-400 mb-6">Thanks for reaching out. I'll get back to you soon.</p>
        <Button variant="ghost" onClick={() => setStatus('idle')}>Send another message</Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-slate-400 mb-1.5">
          Full Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          placeholder="John Doe"
          className={`${inputBase} ${errors.name ? 'border-rose-500/60' : 'border-slate-800'}`}
        />
        {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-slate-400 mb-1.5">
          Email Address
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          placeholder="john@example.com"
          className={`${inputBase} ${errors.email ? 'border-rose-500/60' : 'border-slate-800'}`}
        />
        {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-slate-400 mb-1.5">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me about your project or idea..."
          className={`${inputBase} resize-none ${errors.message ? 'border-rose-500/60' : 'border-slate-800'}`}
        />
        {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
      </div>

      {/* Error banner */}
      {status === 'error' && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-rose-950/30 border border-rose-800/50 text-rose-400 text-sm">
          <AlertCircle size={16} />
          Something went wrong. Please try again or email me directly.
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full justify-center"
        disabled={status === 'loading'}
      >
        {status === 'loading' ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={16} />
            Send Message
          </>
        )}
      </Button>
    </form>
  );
};
