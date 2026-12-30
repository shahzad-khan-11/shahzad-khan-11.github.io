import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Send } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { SocialIcon, isConfiguredSocial } from '../components/SocialIcon.jsx';
import {
  emailJsConfig,
  isEmailJsConfigured,
  personalInfo,
  socialLinks,
} from '../data/portfolioData.js';

export function Contact({ prefillSubject = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const emailReady = isEmailJsConfigured();
  const configuredSocials = socialLinks.filter(isConfiguredSocial);

  useEffect(() => {
    if (prefillSubject) {
      setFormData((prev) => ({ ...prev, subject: `Inquiry: ${prefillSubject}` }));
      setErrors((prev) => ({ ...prev, subject: '' }));
      setStatus({ type: 'idle', message: '' });
    }
  }, [prefillSubject]);

  const validate = (v) => {
    const next = {};
    if (!v.name.trim() || v.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!v.subject.trim() || v.subject.trim().length < 3) {
      next.subject = 'Please add a subject.';
    }
    if (!v.message.trim() || v.message.trim().length < 10) {
      next.message = 'Please write a brief message.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(formData);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    if (!emailReady) {
      const body = `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`;
      window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
        formData.subject.trim()
      )}&body=${encodeURIComponent(body)}`;
      setStatus({
        type: 'fallback',
        message: `Your email client has been opened to send your message to ${personalInfo.email}.`,
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });
    try {
      await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        },
        { publicKey: emailJsConfig.publicKey }
      );
      setFormData({ name: '', email: '', subject: '', message: '' });
      setStatus({ type: 'success', message: 'Your message has been sent. Thank you!' });
    } catch {
      setStatus({
        type: 'error',
        message: `Unable to send right now. Please email ${personalInfo.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const labelClass =
    'pointer-events-none absolute left-4 top-1.5 text-[11px] font-medium text-slate-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-indigoX-600 dark:text-[#8A96B3] dark:peer-focus:text-skyX-300';

  return (
    <section id="contact" data-cursor-label="CONTACT" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <SectionHeading
          title="Let's Connect"
          subtitle="I'm open to internships, freelance projects and opportunities to learn and grow. Feel free to get in touch."
        />

        <div className="grid gap-8 md:grid-cols-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="min-w-0 space-y-5 md:col-span-5"
          >
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-white/70 p-4 backdrop-blur-md transition hover:border-indigoX-500/40 dark:border-white/[0.08] dark:bg-[#0B1120]/60 dark:hover:border-skyX-400/40"
            >
              <Mail className="h-4 w-4 shrink-0 text-indigoX-600 dark:text-skyX-300" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-slate-500 dark:text-[#8A96B3]">Email</p>
                <p className="truncate text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
                  {personalInfo.email}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-white/70 p-4 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#0B1120]/60">
              <MapPin className="h-4 w-4 shrink-0 text-indigoX-600 dark:text-skyX-300" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-medium text-slate-500 dark:text-[#8A96B3]">Location</p>
                <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
                  {personalInfo.location}
                </p>
              </div>
            </div>

            {configuredSocials.length > 0 && (
              <div className="flex flex-wrap gap-2.5 pt-1">
                {configuredSocials.map((item) => {
                  const isExternal = item.url.startsWith('http');
                  return (
                    <a
                      key={item.id}
                      href={item.url}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      data-cursor-action={
                        item.id === 'github'
                          ? 'GITHUB ↗'
                          : item.id === 'linkedin'
                          ? 'LINKEDIN ↗'
                          : item.id === 'fiverr'
                          ? 'FIVERR ↗'
                          : 'CONTACT'
                      }
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-300/75 bg-white/70 px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-indigoX-500/40 hover:text-indigoX-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#CBD5E1] dark:hover:border-skyX-400/40 dark:hover:text-skyX-300"
                    >
                      <SocialIcon id={item.id} className="h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Compact Floating-Label Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="min-w-0 md:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card gradient-border-hover rounded-2xl p-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="relative">
                  <input
                    id="c-name"
                    name="name"
                    type="text"
                    placeholder=" "
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`field-input peer ${errors.name ? '!border-rose-500' : ''}`}
                  />
                  <label htmlFor="c-name" className={labelClass}>Name</label>
                  {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name}</p>}
                </div>

                <div className="relative">
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    placeholder=" "
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`field-input peer ${errors.email ? '!border-rose-500' : ''}`}
                  />
                  <label htmlFor="c-email" className={labelClass}>Email</label>
                  {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
                </div>
              </div>

              <div className="relative mt-4">
                <input
                  id="c-subject"
                  name="subject"
                  type="text"
                  placeholder=" "
                  value={formData.subject}
                  onChange={handleChange}
                  className={`field-input peer ${errors.subject ? '!border-rose-500' : ''}`}
                />
                <label htmlFor="c-subject" className={labelClass}>Subject</label>
                {errors.subject && <p className="mt-1 text-xs text-rose-500">{errors.subject}</p>}
              </div>

              <div className="relative mt-4">
                <textarea
                  id="c-message"
                  name="message"
                  rows={4}
                  placeholder=" "
                  value={formData.message}
                  onChange={handleChange}
                  className={`field-input peer resize-y ${errors.message ? '!border-rose-500' : ''}`}
                />
                <label htmlFor="c-message" className={labelClass}>Message</label>
                {errors.message && <p className="mt-1 text-xs text-rose-500">{errors.message}</p>}
              </div>

              {status.type !== 'idle' && (
                <div
                  role="alert"
                  className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-xs ${
                    status.type === 'success'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : status.type === 'fallback'
                      ? 'border-indigoX-500/30 bg-indigoX-500/10 text-indigoX-700 dark:text-skyX-300'
                      : 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="mt-5 flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  data-cursor-action="SEND ↗"
                  className="btn-primary disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
