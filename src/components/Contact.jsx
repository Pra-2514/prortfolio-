import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Github,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || '';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState({
    type: 'idle', // 'idle' | 'submitting' | 'success' | 'unconfigured' | 'error'
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    return `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!CONTACT_ENDPOINT) {
      setStatus({
        type: 'unconfigured',
        message:
          'No backend or email service endpoint (VITE_CONTACT_ENDPOINT) is configured yet. Use your email client below or reach out directly via email.',
      });
      return;
    }

    setStatus({ type: 'submitting', message: '' });

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus({
        type: 'success',
        message: 'Thank you. Your message has been sent successfully.',
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send right now. Please try again or email directly at pranayghavghave@gmail.com.',
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-[calc(100vh-88px)] items-center py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Final Callout Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-4xl"
        >
          <p className="font-mono text-xs tracking-[0.25em] text-red-400 uppercase">
            06 // Final Destination — Contact
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            LET&apos;S BUILD SOMETHING{' '}
            <span className="bg-gradient-to-r from-red-500 via-orange-400 to-red-400 bg-clip-text text-transparent">
              EXTRAORDINARY.
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Open to meaningful collaborations, software engineering projects, AI
            research discussions, and developer opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Direct Channels Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-5 lg:col-span-5"
          >
            <div className="space-y-4">
              {/* Email Card */}
              <div className="glass-panel rounded-2xl p-5 transition hover:border-red-500/40">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-red-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                        Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.contact.email}`}
                        className="mt-0.5 block text-sm font-medium text-zinc-100 transition hover:text-red-400 sm:text-base"
                      >
                        {PROFILE.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-900/80 text-zinc-400 transition hover:border-red-500/40 hover:text-white"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* LinkedIn Card */}
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="katana-sheen glass-panel group flex items-center justify-between rounded-2xl p-5 transition hover:border-red-500/40"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-orange-400 transition group-hover:border-orange-500/40">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                      LinkedIn
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-zinc-100 sm:text-base">
                      in/pranay-ghavghave
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>

              {/* GitHub Card */}
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="katana-sheen glass-panel group flex items-center justify-between rounded-2xl p-5 transition hover:border-red-500/40"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-zinc-200 transition group-hover:border-red-500/40">
                    <Github className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                      GitHub
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-zinc-100 sm:text-base">
                      github.com/Pra-2514
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-zinc-950/60 p-4 font-mono text-[11px] leading-relaxed text-zinc-500">
              {CONTACT_ENDPOINT
                ? 'Status: Email endpoint configured and ready to receive messages.'
                : 'Note: Direct form delivery activates once VITE_CONTACT_ENDPOINT is configured; direct email links are always active.'}
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-panel chamfer-corner relative rounded-2xl p-6 sm:p-8"
            >
              <div className="absolute top-0 left-0 h-[2px] w-28 bg-gradient-to-r from-red-500 to-orange-500" />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs tracking-wider text-zinc-400 uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#08080c] px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-red-500/60 focus:outline-none focus:ring-1 focus:ring-red-500/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs tracking-wider text-zinc-400 uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#08080c] px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-red-500/60 focus:outline-none focus:ring-1 focus:ring-red-500/40"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs tracking-wider text-zinc-400 uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, collaboration, or hello"
                  className="w-full rounded-xl border border-white/10 bg-[#08080c] px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-red-500/60 focus:outline-none focus:ring-1 focus:ring-red-500/40"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs tracking-wider text-zinc-400 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about what you're building..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#08080c] px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-red-500/60 focus:outline-none focus:ring-1 focus:ring-red-500/40"
                />
              </div>

              {/* Honest Submission Feedback */}
              {status.type !== 'idle' && status.type !== 'submitting' && (
                <div
                  role="status"
                  className={`mt-5 flex flex-col gap-3 rounded-xl border p-4 text-xs leading-relaxed ${
                    status.type === 'success'
                      ? 'border-emerald-500/35 bg-emerald-950/30 text-emerald-200'
                      : status.type === 'unconfigured'
                        ? 'border-orange-500/35 bg-orange-950/25 text-orange-200'
                        : 'border-red-500/35 bg-red-950/30 text-red-200'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                    )}
                    <span>{status.message}</span>
                  </div>

                  {status.type === 'unconfigured' && (
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-orange-400/40 bg-orange-500/15 px-3 py-1.5 font-medium text-orange-200 transition hover:bg-orange-500/25"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open in Email Client</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="katana-sheen inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(220,38,38,0.25)] transition hover:shadow-[0_14px_34px_rgba(239,68,68,0.38)] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status.type === 'submitting'
                      ? 'Sending...'
                      : 'Send Message'}
                  </span>
                </button>

                <span className="font-mono text-[11px] text-zinc-500">
                  {PROFILE.contact.email}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
