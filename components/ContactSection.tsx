'use client';

import React, { useState, useEffect } from 'react';
import {
  Mail,
  MapPin,
  Copy,
  Check,
  Send,
  Calendar,
  Linkedin,
  Download,
  MessageCircle,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';
import { content } from '@/data/content';
import type { ContactTopicOption } from '@/data/types';
import { CvDownloadBlock } from './CvDownloadBlock';

interface ContactSectionProps {
  selectedTopic?: ContactTopicOption;
  activeCvTrackId?: string | null;
}

const isTodoValue = (value: string) => value.trim().toUpperCase().startsWith('TODO');
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedTopic,
  activeCvTrackId,
}) => {
  const { contact } = content;
  const { form, actions } = contact;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<ContactTopicOption>(selectedTopic || form.topics[0]);
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // Honeypot

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [copied, setCopied] = useState(false);
  const [showCvDrawer, setShowCvDrawer] = useState(true);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  useEffect(() => {
    if (selectedTopic) {
      setTopic(selectedTopic);
    }
  }, [selectedTopic]);

  useEffect(() => {
    if (activeCvTrackId) {
      setShowCvDrawer(true);
    }
  }, [activeCvTrackId]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!topic) {
      errors.topic = 'Please select what you are contacting about.';
    }
    if (message.trim().length < 10) {
      errors.message = 'Please enter a message of at least 10 characters.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);

    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
          companyWebsite,
        }),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !result.ok) {
        setSubmitStatus({
          type: 'error',
          text:
            result.error ||
            `Could not submit form right now. Please email ${contact.email} directly.`,
        });
      } else {
        setSubmitStatus({
          type: 'success',
          text: 'Thank you. Your message has been sent and I will reply shortly.',
        });
        setName('');
        setEmail('');
        setMessage('');
        setFieldErrors({});
      }
    } catch {
      setSubmitStatus({
        type: 'error',
        text: `Network error while sending. Please use the Email me button (${contact.email}).`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMissing = isTodoValue(actions.whatsappUrl);
  const bookCallMissing = isTodoValue(actions.bookCallUrl);

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[var(--bg-subtle)] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="p-6 sm:p-10 lg:p-12 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-sm space-y-10">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border-subtle)]">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold tracking-wider uppercase mb-4">
                {contact.eyebrow}
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight">
                {contact.heading}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {contact.subheading}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] space-y-2 self-start lg:self-auto">
              <div className="flex items-center gap-2 text-xs text-[var(--text-primary)] font-semibold">
                <MapPin className="w-4 h-4 text-[var(--positive-text)] flex-shrink-0" />
                <span className="font-mono">{contact.location}</span>
              </div>
              <div className="text-xs font-mono text-[var(--text-muted)]">
                {contact.availabilityNote}
              </div>
            </div>
          </div>

          {/* Form + Side Action Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Form Column */}
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 space-y-5"
            >
              <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                {form.heading}
              </h3>

              {/* Honeypot Spam Trap (hidden from screen readers and keyboard users) */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-company-website">Leave this field empty</label>
                <input
                  id="contact-company-website"
                  type="text"
                  name="companyWebsite"
                  tabIndex={-1}
                  autoComplete="off"
                  value={companyWebsite}
                  onChange={(e) => setCompanyWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    {form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={form.namePlaceholder}
                    aria-invalid={!!fieldErrors.name}
                    aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-ui)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                  {fieldErrors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-[var(--error-text)]">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    {form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={form.emailPlaceholder}
                    aria-invalid={!!fieldErrors.email}
                    aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-ui)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                  {fieldErrors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-[var(--error-text)]">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Topic Dropdown */}
              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                >
                  {form.topicLabel}
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value as ContactTopicOption)}
                  aria-invalid={!!fieldErrors.topic}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-ui)] text-sm text-[var(--text-primary)]"
                >
                  {form.topics.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {fieldErrors.topic && (
                  <p className="mt-1.5 text-xs font-medium text-[var(--error-text)]">
                    {fieldErrors.topic}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                >
                  {form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={form.messagePlaceholder}
                  aria-invalid={!!fieldErrors.message}
                  aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-ui)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] resize-y"
                />
                {fieldErrors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-[var(--error-text)]">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback Banner */}
              {submitStatus && (
                <div
                  role={submitStatus.type === 'error' ? 'alert' : 'status'}
                  className={`p-3.5 rounded-xl border text-xs sm:text-sm font-medium flex items-start gap-2.5 ${
                    submitStatus.type === 'success'
                      ? 'bg-[var(--positive-soft)] border-[var(--positive-border)] text-[var(--positive-text)]'
                      : 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]'
                  }`}
                >
                  {submitStatus.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  )}
                  <span>{submitStatus.text}</span>
                </div>
              )}
            </form>

            {/* Right Column: Action Row of Buttons Next to Form */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] space-y-5">
              <div>
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  Direct Actions
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  Submit the form directly, reach out by email or LinkedIn, or grab a tailored CV.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {/* 1. Primary Submit Button (connected to contact-form) */}
                <button
                  type="submit"
                  form="contact-form"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-60 text-[var(--on-accent)] text-sm font-semibold transition-colors shadow-sm"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{form.sendButtonLabel}</span>
                    </>
                  )}
                </button>

                {/* 2. Email me + Copy email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={`mailto:${contact.email}?subject=Role%20Opportunity`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-ui)] text-xs font-semibold transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                    <span>{actions.emailButtonLabel}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-ui)] text-xs font-semibold transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--positive-text)]" />
                        <span className="text-[var(--positive-text)]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                        <span>{actions.copyEmailLabel}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* 3. WhatsApp + Book a call */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {whatsappMissing ? (
                    <button
                      type="button"
                      onClick={() => setActionNotice(actions.whatsappUrl)}
                      title={actions.whatsappUrl}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-ui)] text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[var(--positive-text)]" />
                      <span>{actions.whatsappLabel} (TODO)</span>
                    </button>
                  ) : (
                    <a
                      href={actions.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-ui)] text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[var(--positive-text)]" />
                      <span>{actions.whatsappLabel}</span>
                    </a>
                  )}

                  {bookCallMissing ? (
                    <button
                      type="button"
                      onClick={() => setActionNotice(actions.bookCallUrl)}
                      title={actions.bookCallUrl}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-ui)] text-xs font-semibold transition-colors"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                      <span>{actions.bookCallLabel} (TODO)</span>
                    </button>
                  ) : (
                    <a
                      href={actions.bookCallUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-ui)] text-xs font-semibold transition-colors"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                      <span>{actions.bookCallLabel}</span>
                    </a>
                  )}
                </div>

                {/* 4. Connect on LinkedIn */}
                <a
                  href={actions.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-ui)] text-xs font-semibold transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                  <span>{actions.linkedInLabel}</span>
                </a>

                {/* 5. Download CV (expands/scrolls 3 role tracks, PDF primary) */}
                <button
                  type="button"
                  onClick={() => {
                    setShowCvDrawer(true);
                    document.getElementById('download-cv')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  aria-expanded={showCvDrawer}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-soft)] hover:bg-[var(--bg-card)] text-[var(--accent-text)] border border-[var(--accent-border)] text-xs font-bold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{actions.downloadCvLabel}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${showCvDrawer ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>

              {actionNotice && (
                <div
                  role="status"
                  className="p-3 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[11px] font-mono text-[var(--text-primary)] flex items-start gap-2"
                >
                  <AlertCircle className="w-3.5 h-3.5 text-[var(--accent-text)] mt-0.5 flex-shrink-0" />
                  <span>Update in data/content.json: {actionNotice}</span>
                </div>
              )}

              <div className="pt-3 border-t border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)]">
                Direct email: <span className="text-[var(--text-primary)] font-semibold">{contact.email}</span>
              </div>
            </div>
          </div>

          {/* Download CV Three Role Tracks Drawer / Block */}
          <div className={showCvDrawer ? 'block' : 'hidden'}>
            <CvDownloadBlock variant="card" activeTrackId={activeCvTrackId} />
          </div>
        </div>
      </div>
    </section>
  );
};
