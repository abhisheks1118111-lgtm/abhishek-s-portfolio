import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { PROFILE } from '../data/profile';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setError('Please complete all fields before sending your message.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry — Abhishek S'
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-[#061A37] blueprint-grid-dark text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexCode="08"
          eyebrow="Contact"
          title="Connect for Internships, Projects & Collaborations"
          subtitle="Available for engineering internships, collaborative technical projects, student leadership initiatives, and design work."
          dark
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="rounded border border-[#174A86] bg-[#071B38] p-6 space-y-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#E8B64C]">
                <span>DIRECT CHANNELS</span>
              </div>

              {/* Email */}
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-start gap-4 rounded border border-[#174A86]/70 bg-[#061A37] p-4 transition-colors hover:border-[#E8B64C]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#174A86]/30 text-[#E8B64C]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Email Address
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white break-all">
                    {PROFILE.email}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-[#E8B64C]">
                    Send Email Directly <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded border border-[#174A86]/70 bg-[#061A37] p-4 transition-colors hover:border-[#E8B64C]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#174A86]/30 text-[#E8B64C]">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    linkedin.com/in/-abhishek-s-
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-[#E8B64C]">
                    View LinkedIn Profile <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded border border-[#174A86]/70 bg-[#061A37] p-4 transition-colors hover:border-[#E8B64C]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#174A86]/30 text-[#E8B64C]">
                  <Github className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    GitHub
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    github.com/abhisheks1118111-lgtm
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-[#E8B64C]">
                    View GitHub Repositories <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-2 pt-2 font-mono text-xs text-slate-400">
                <MapPin className="h-4 w-4 text-[#E8B64C]" />
                <span>
                  {PROFILE.institutionShort} — {PROFILE.location}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 rounded border border-[#174A86] bg-[#071B38] p-6 sm:p-8"
          >
            <h3 className="font-display text-xl font-bold text-white mb-1">
              Send a Message
            </h3>
            <p className="text-sm text-slate-300 mb-6">
              Draft your inquiry below and dispatch it directly via your preferred mail client.
            </p>

            {submitted ? (
              <div className="rounded border border-[#E8B64C]/50 bg-[#061A37] p-6 space-y-4">
                <div className="flex items-center gap-3 text-[#E8B64C]">
                  <CheckCircle2 className="h-6 w-6 shrink-0" />
                  <h4 className="font-display text-lg font-bold text-white">
                    Message Prepared for Dispatch
                  </h4>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Your message details have been validated. Click below to open your email application pre-addressed to{' '}
                  <span className="text-white font-medium">{PROFILE.email}</span>, or reset the form to edit.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded bg-[#E8B64C] px-5 py-2.5 font-display text-sm font-semibold text-[#061A37] hover:bg-[#f0c566]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Open in Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="rounded border border-[#174A86] px-4 py-2.5 font-display text-sm font-semibold text-slate-200 hover:border-white"
                  >
                    Compose Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {error && (
                  <div
                    role="alert"
                    className="rounded border border-amber-400/50 bg-amber-400/10 px-4 py-2.5 text-xs text-amber-200"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full rounded border border-[#174A86] bg-[#061A37] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#E8B64C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded border border-[#174A86] bg-[#061A37] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#E8B64C] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Internship / Collaboration / Inquiry"
                    className="w-full rounded border border-[#174A86] bg-[#061A37] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#E8B64C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full rounded border border-[#174A86] bg-[#061A37] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#E8B64C] focus:outline-none resize-y"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded bg-[#E8B64C] px-6 py-3 font-display text-sm font-semibold text-[#061A37] transition-colors hover:bg-[#f0c566]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-xs text-slate-300 hover:text-[#E8B64C] underline-offset-4 hover:underline"
                  >
                    Or email {PROFILE.email} directly
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
