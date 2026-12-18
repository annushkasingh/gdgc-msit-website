import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, Send } from 'lucide-react';
import { SITE_CONFIG, SOCIAL_LINKS } from '../data/siteConfig';
import { submitContactInquiry } from '../services/databaseService';
import { CONTACT_TOPICS, validateContactInput } from '../utils/validation';
import type { ContactTopic } from '../types';

export function ContactSection() {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState<ContactTopic>('General Inquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateContactInput({
      senderName,
      senderEmail,
      topic,
      message,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      await submitContactInquiry({
        senderName,
        senderEmail,
        topic,
        message,
      });
      setSubmitted(true);
      setSenderName('');
      setSenderEmail('');
      setTopic('General Inquiry');
      setMessage('');
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? 'Could not submit your inquiry right now. Please try again shortly.'
          : 'Unexpected submission error.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-white dark:bg-[#11151C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Social & Chapter Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-mono font-medium text-[#EA4335] tracking-wide">
                09 · Contact & Channels
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white text-balance">
                Start a conversation with GDGC MSIT.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Reach out for campus workshop proposals, mentorship, speaker sessions, or membership questions.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Direct Chapter Email
              </p>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 dark:text-neutral-100 hover:text-[#4285F4] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#4285F4]" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </a>
              {SITE_CONFIG.isContactEmailPlaceholder && (
                <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                  Configurable email placeholder · update in src/data/siteConfig.ts
                </p>
              )}
            </div>

            <div className="space-y-3 pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Community Social Links
              </p>
              <ul className="divide-y divide-neutral-200 dark:divide-neutral-800 border-y border-neutral-200 dark:border-neutral-800">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3.5 flex items-center justify-between gap-4 group"
                    >
                      <div>
                        <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-[#4285F4] transition-colors">
                          {link.label}
                        </p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                          {link.handle}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#4285F4] transition-colors shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Firestore Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#151A22] p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 space-y-4">
                  <div className="w-11 h-11 rounded-lg bg-[#34A853]/15 text-[#34A853] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-neutral-950 dark:text-white">
                    Message received
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-md">
                    Your inquiry has been saved to our chapter inbox in Cloud Firestore. Chapter coordinators can review and respond via the Admin Dashboard.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 text-sm font-medium rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                      Send an Inquiry
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Messages are stored directly in Cloud Firestore for chapter administrators.
                    </p>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-[#EA4335]/40 bg-[#EA4335]/10 px-4 py-3 text-sm text-[#B91C1C] dark:text-[#FCA5A5]"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                      >
                        Your Name <span className="text-[#EA4335]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Aarav Sharma"
                        className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40 focus:border-[#4285F4]"
                      />
                      {errors.senderName && (
                        <p className="text-xs text-[#EA4335] dark:text-[#F87171]">
                          {errors.senderName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                      >
                        Email Address <span className="text-[#EA4335]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40 focus:border-[#4285F4]"
                      />
                      {errors.senderEmail && (
                        <p className="text-xs text-[#EA4335] dark:text-[#F87171]">
                          {errors.senderEmail}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                    >
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value as ContactTopic)}
                      className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40 focus:border-[#4285F4]"
                    >
                      {CONTACT_TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-neutral-800 dark:text-neutral-200"
                    >
                      Message <span className="text-[#EA4335]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about your question, workshop idea, or collaboration..."
                      className="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#11151C] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#4285F4]/40 focus:border-[#4285F4]"
                    />
                    {errors.message && (
                      <p className="text-xs text-[#EA4335] dark:text-[#F87171]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#4285F4] hover:bg-[#3367D6] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
