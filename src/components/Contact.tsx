import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Check,
  Copy,
  Phone,
  Mail,
  ExternalLink,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const validate = () => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject.trim() || `Inquiry via lexusnc.me from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Hi Nilu,\n\n${form.message.trim()}\n\n—\nFrom: ${form.name.trim()} (${form.email.trim()})`
    );
    return `mailto:${portfolioData.profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const endpoint = portfolioData.profile.formEndpoint;
    if (endpoint) {
      try {
        setStatus('submitting');
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('sent');
        setForm(INITIAL_FORM);
      } catch {
        setStatus('error');
      }
      return;
    }

    window.location.href = buildMailtoHref();
    setStatus('sent');
  };

  const contactItems = [
    {
      key: 'email',
      label: 'Email',
      value: portfolioData.profile.email,
      href: `mailto:${portfolioData.profile.email}`,
      icon: <Mail size={16} />,
      copyable: true,
    },
    {
      key: 'phone',
      label: 'Phone',
      value: portfolioData.profile.phone,
      href: `tel:${portfolioData.profile.phone.replace(/[^+\d]/g, '')}`,
      icon: <Phone size={16} />,
      copyable: true,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/nilu912',
      href: portfolioData.profile.linkedinUrl,
      icon: <LinkedInIcon size={16} />,
      external: true,
    },
    {
      key: 'github',
      label: 'GitHub',
      value: 'github.com/nilu912',
      href: portfolioData.profile.githubUrl,
      icon: <GitHubIcon size={16} />,
      external: true,
    },
  ];

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="section-heading">
          <span className="font-mono text-sm sm:text-base text-[var(--accent)]">06.</span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[var(--text-primary)]">
            Get In Touch
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            viewport={{ once: true, amount: 'some' }}
            className="lg:col-span-5 min-w-0 space-y-6"
          >
            <div className="space-y-3">
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                Let&apos;s build reliable software &amp; infrastructure.
              </h3>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Open to Full Stack, Frontend (React/TypeScript), Hybrid Cloud/DevOps, and Web3
                engineering opportunities. Reach out directly or send a message below.
              </p>
            </div>

            <div className="space-y-3">
              {contactItems.map((item) => (
                <div
                  key={item.key}
                  className="surface-card p-3.5 flex items-center justify-between gap-3"
                >
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-3.5 min-w-0 flex-1 group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                      {item.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        {item.label}
                      </p>
                      <p className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                        {item.value}
                      </p>
                    </div>
                  </a>

                  {item.copyable ? (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.key, item.value)}
                      aria-label={`Copy ${item.label}`}
                      className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
                    >
                      {copiedField === item.key ? (
                        <>
                          <Check className="text-[var(--emerald)]" size={12} />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          Copy
                        </>
                      )}
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${item.label}`}
                      className="p-2 text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            viewport={{ once: true, amount: 'some' }}
            className="lg:col-span-7 min-w-0"
          >
            <form noValidate onSubmit={handleSubmit} className="surface-card p-4 sm:p-8 space-y-4 sm:space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-[var(--text-muted)] mb-1.5"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                    }}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus:border-[var(--accent)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-500 font-mono">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-[var(--text-muted)] mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus:border-[var(--accent)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-500 font-mono">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs text-[var(--text-muted)] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder="Full Stack Role, Architecture Discussion, or Project Inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus:border-[var(--accent)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-[var(--text-muted)] mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                  }}
                  placeholder="Tell me about your team, project, or opportunity..."
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus:border-[var(--accent)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors resize-y"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-500 font-mono">{errors.message}</p>
                )}
              </div>

              {status === 'sent' && (
                <div className="p-4 rounded-xl bg-[var(--emerald-soft)] border border-[var(--emerald)]/30 text-xs sm:text-sm text-[var(--text-primary)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span>
                    {portfolioData.profile.formEndpoint
                      ? 'Message sent! Thank you for reaching out.'
                      : 'Email draft prepared in your mail client. You can also copy my email address directly.'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('draft-email', portfolioData.profile.email)}
                    className="px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] text-xs font-mono text-[var(--accent)] shrink-0 cursor-pointer"
                  >
                    {copiedField === 'draft-email' ? 'Email Copied!' : 'Copy Email'}
                  </button>
                </div>
              )}

              {status === 'error' && (
                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs sm:text-sm text-rose-500">
                  Could not send via endpoint. Please use{' '}
                  <a href={buildMailtoHref()} className="underline font-medium">
                    your email client
                  </a>{' '}
                  instead.
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-primary w-full sm:w-auto cursor-pointer disabled:opacity-60"
                >
                  <Send size={14} />
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
                <span className="font-mono text-[11px] text-[var(--text-muted)] text-center sm:text-left break-all">
                  Direct reply to {portfolioData.profile.email}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
