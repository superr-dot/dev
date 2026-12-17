import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowRight, CheckCircle2, Info, Loader2 } from 'lucide-react';
import {
  CURIOSITY_STARTERS,
  FEATURED_CAMPUS_OPTIONS,
  PAKISTANI_UNIVERSITIES,
} from '../data';
import {
  submitWaitlistEntry,
  type WaitlistSubmissionResult,
} from '../services/waitlistService';
import { isFirebaseConfigured } from '../services/firebase';
import {
  WAITLIST_CONSTRAINTS,
  type WaitlistFieldErrors,
  type WaitlistFormInput,
} from '../utils/waitlistValidation';
import { hasCuriosityTopic, toggleCuriosityTopic } from '../utils/curiosityTopics';

interface WaitlistSectionProps {
  nameInputRef: React.RefObject<HTMLInputElement | null>;
  externalCuriosityTopic?: { topic: string; nonce: number } | null;
  onSignupComplete?: (email: string) => void;
}

const INITIAL_FORM: WaitlistFormInput = {
  name: '',
  email: '',
  university: '',
  curiosity: '',
};

export const WaitlistSection: React.FC<WaitlistSectionProps> = ({
  nameInputRef,
  externalCuriosityTopic,
  onSignupComplete,
}) => {
  const [form, setForm] = useState<WaitlistFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<WaitlistFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<WaitlistSubmissionResult | null>(null);
  const dbReady = isFirebaseConfigured();

  useEffect(() => {
    if (!externalCuriosityTopic) return;
    setResult((prev) => (prev?.status === 'saved' ? prev : null));
    setForm((prev) => {
      if (hasCuriosityTopic(prev.curiosity, externalCuriosityTopic.topic)) {
        return prev;
      }
      return {
        ...prev,
        curiosity: toggleCuriosityTopic(
          prev.curiosity,
          externalCuriosityTopic.topic,
          WAITLIST_CONSTRAINTS.curiosity.maxLength
        ),
      };
    });
  }, [externalCuriosityTopic]);

  const updateField = (field: keyof WaitlistFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (result && result.status !== 'saved') {
      setResult(null);
    }
  };

  const handleToggleStarter = (topic: string) => {
    updateField(
      'curiosity',
      toggleCuriosityTopic(form.curiosity, topic, WAITLIST_CONSTRAINTS.curiosity.maxLength)
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setResult(null);

    try {
      const outcome = await submitWaitlistEntry(form);
      if (outcome.status === 'validation_error') {
        setErrors(outcome.errors);
      } else {
        setErrors({});
        setResult(outcome);
        if (outcome.status === 'saved') {
          onSignupComplete?.(outcome.email);
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setResult(null);
    requestAnimationFrame(() => {
      nameInputRef.current?.focus();
    });
  };

  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-heading"
      className="relative z-10 border-b border-[#0A0B09]/12 bg-[#F6F8F4]/90 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left editorial column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs font-medium text-[#2C7A00] tracking-[0.06em] mb-3">
                01. Early access · Pakistan
              </p>
              <h2
                id="waitlist-heading"
                className="font-display font-bold text-[#0A0B09] text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.01em] [text-wrap:balance]"
              >
                Join the waitlist.
              </h2>
            </div>

            <p className="text-base leading-[1.65] text-neutral-700 max-w-[44ch]">
              The smartest room on campus isn’t a lecture hall—it’s the table where curious students
              compare notes. Open to undergrads across Pakistani universities and incoming entrance
              students preparing for university.
            </p>

            {!dbReady && (
              <div
                role="status"
                className="border border-amber-400 bg-amber-50 p-4 text-sm text-amber-950 leading-relaxed flex items-start gap-3"
              >
                <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  Waitlist storage is currently disconnected in this environment. The form is ready
                  to connect, and submissions will not be saved until a database is configured.
                </p>
              </div>
            )}

            <div className="pt-4 border-t border-[#0A0B09]/12 space-y-2">
              <h3 className="text-sm font-semibold text-[#0A0B09]">How we use your details</h3>
              <p className="text-xs sm:text-sm leading-[1.6] text-neutral-600 max-w-[46ch]">
                Your name, email, university or entrance track, and optional curiosity note are used
                only to notify you when Dev Orbit opens and to shape our first student sessions
                around what you want to learn. We won’t share or sell your email.
              </p>
            </div>
          </div>

          {/* Right waitlist form column */}
          <div className="lg:col-span-7">
            <div className="border border-[#0A0B09]/14 bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(10,11,9,0.04)]">
              {result?.status === 'saved' ? (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="waitlist-success"
                  className="py-4 space-y-6"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="w-6 h-6 text-[#2C7A00] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-2">
                      <h3 className="font-display font-bold text-3xl text-[#0A0B09] leading-tight">
                        You’re on the waitlist, {result.name}.
                      </h3>
                      <p className="text-base text-neutral-700 leading-relaxed">
                        We saved <span className="text-[#0A0B09] font-medium">{result.email}</span> (
                        {result.university}). We’ll reach out as soon as Dev Orbit opens for the
                        first cohort of students across Pakistan.
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#0A0B09]/12 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-sm text-neutral-600">
                      Know a classmate or friend preparing for university who’d love this?
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 border border-[#0A0B09]/25 text-sm font-medium text-[#0A0B09] hover:border-[#0A0B09] hover:bg-[#75FF00] active:scale-[0.98] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Register another student
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="waitlist-name"
                        className="block text-sm font-medium text-[#0A0B09] mb-2"
                      >
                        Name <span className="text-[#2C7A00]" aria-hidden="true">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="waitlist-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        maxLength={WAITLIST_CONSTRAINTS.name.maxLength}
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'waitlist-name-error' : undefined}
                        placeholder="Areeba Khan"
                        className={`w-full min-h-[46px] px-3.5 py-2.5 bg-white text-[#0A0B09] placeholder:text-neutral-500 text-base border transition-colors ${
                          errors.name
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-[#0A0B09]/20 hover:border-[#0A0B09]/45 focus:border-[#0A0B09]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="waitlist-name-error"
                          role="alert"
                          className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-red-700"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="waitlist-email"
                        className="block text-sm font-medium text-[#0A0B09] mb-2"
                      >
                        Email <span className="text-[#2C7A00]" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="waitlist-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        required
                        autoComplete="email"
                        maxLength={WAITLIST_CONSTRAINTS.email.maxLength}
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'waitlist-email-error' : undefined}
                        placeholder="areeba@student.nust.edu.pk"
                        className={`w-full min-h-[46px] px-3.5 py-2.5 bg-white text-[#0A0B09] placeholder:text-neutral-500 text-base border transition-colors ${
                          errors.email
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-[#0A0B09]/20 hover:border-[#0A0B09]/45 focus:border-[#0A0B09]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="waitlist-email-error"
                          role="alert"
                          className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-red-700"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* University / Entrance track with Pakistani quick-select + searchable datalist */}
                  <div>
                    <label
                      htmlFor="waitlist-university"
                      className="block text-sm font-medium text-[#0A0B09] mb-2"
                    >
                      University or Entrance Track{' '}
                      <span className="text-[#2C7A00]" aria-hidden="true">*</span>
                    </label>

                    <div
                      className="flex flex-wrap gap-2 mb-3"
                      role="group"
                      aria-label="Quick select Pakistani university or entrance track"
                    >
                      {FEATURED_CAMPUS_OPTIONS.map((campus) => {
                        const selected =
                          form.university.trim().toLowerCase() ===
                          campus.fullName.toLowerCase();
                        return (
                          <button
                            key={campus.shortName}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => updateField('university', campus.fullName)}
                            className={`min-h-[38px] px-3 py-1.5 text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                              selected
                                ? 'border-[#0A0B09] bg-[#75FF00] text-[#0A0B09] font-semibold'
                                : 'border-[#0A0B09]/16 bg-[#F6F8F4] text-neutral-800 font-medium hover:border-[#0A0B09]/45 hover:text-[#0A0B09]'
                            }`}
                          >
                            {campus.shortName}
                          </button>
                        );
                      })}
                    </div>

                    <input
                      id="waitlist-university"
                      name="university"
                      type="text"
                      list="pk-universities"
                      required
                      autoComplete="organization"
                      maxLength={WAITLIST_CONSTRAINTS.university.maxLength}
                      value={form.university}
                      onChange={(e) => updateField('university', e.target.value)}
                      aria-invalid={Boolean(errors.university)}
                      aria-describedby={
                        errors.university ? 'waitlist-university-error' : undefined
                      }
                      placeholder="Tap above or type any university (NUST, FAST, LUMS, NED, ITU, FSc/A-Levels...)"
                      className={`w-full min-h-[46px] px-3.5 py-2.5 bg-white text-[#0A0B09] placeholder:text-neutral-500 text-base border transition-colors ${
                        errors.university
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#0A0B09]/20 hover:border-[#0A0B09]/45 focus:border-[#0A0B09]'
                      }`}
                    />
                    <datalist id="pk-universities">
                      {PAKISTANI_UNIVERSITIES.map((uni) => (
                        <option key={uni.fullName} value={uni.fullName} />
                      ))}
                    </datalist>

                    {errors.university && (
                      <p
                        id="waitlist-university-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-red-700"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{errors.university}</span>
                      </p>
                    )}
                  </div>

                  {/* Optional Curiosity field with interactive topic starters */}
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <label
                        htmlFor="waitlist-curiosity"
                        className="block text-sm font-medium text-[#0A0B09]"
                      >
                        What are you curious about?{' '}
                        <span className="text-neutral-600 font-normal">(Optional)</span>
                      </label>
                      {form.curiosity.length > 0 && (
                        <span className="font-mono text-xs text-neutral-600 tabular-nums">
                          {form.curiosity.length}/{WAITLIST_CONSTRAINTS.curiosity.maxLength}
                        </span>
                      )}
                    </div>

                    <div
                      className="flex flex-wrap gap-2 mb-3"
                      role="group"
                      aria-label="Quick curiosity topic starters"
                    >
                      {CURIOSITY_STARTERS.map((topic) => {
                        const active = hasCuriosityTopic(form.curiosity, topic);
                        return (
                          <button
                            key={topic}
                            type="button"
                            aria-pressed={active}
                            onClick={() => handleToggleStarter(topic)}
                            className={`min-h-[38px] px-3 py-1.5 text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'border-[#0A0B09] bg-[#75FF00] text-[#0A0B09] font-semibold'
                                : 'border-[#0A0B09]/16 bg-[#F6F8F4] text-neutral-800 font-medium hover:border-[#0A0B09]/45 hover:text-[#0A0B09]'
                            }`}
                          >
                            {active ? `− ${topic}` : `+ ${topic}`}
                          </button>
                        );
                      })}
                    </div>

                    <textarea
                      id="waitlist-curiosity"
                      name="curiosity"
                      rows={3}
                      maxLength={WAITLIST_CONSTRAINTS.curiosity.maxLength}
                      value={form.curiosity}
                      onChange={(e) => updateField('curiosity', e.target.value)}
                      aria-invalid={Boolean(errors.curiosity)}
                      aria-describedby={errors.curiosity ? 'waitlist-curiosity-error' : undefined}
                      placeholder="Tap any topics above or write your own—a tool you want to understand, a project idea, or a question you’ve been thinking about"
                      className={`w-full px-3.5 py-2.5 bg-white text-[#0A0B09] placeholder:text-neutral-500 text-base border transition-colors resize-y ${
                        errors.curiosity
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#0A0B09]/20 hover:border-[#0A0B09]/45 focus:border-[#0A0B09]'
                      }`}
                    />
                    {errors.curiosity && (
                      <p
                        id="waitlist-curiosity-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-red-700"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{errors.curiosity}</span>
                      </p>
                    )}
                  </div>

                  {/* Status / duplicate / backend error feedback */}
                  {result?.status === 'duplicate' && (
                    <div
                      role="status"
                      aria-live="polite"
                      data-testid="waitlist-duplicate"
                      className="border border-[#2C7A00]/40 bg-[#75FF00]/18 p-4 flex items-start gap-3 text-sm text-[#0A0B09]"
                    >
                      <Info className="w-4 h-4 text-[#2C7A00] shrink-0 mt-0.5" aria-hidden="true" />
                      <p>{result.message} No need to submit again—we’ll email you when we open.</p>
                    </div>
                  )}

                  {(result?.status === 'error' || result?.status === 'unconfigured') && (
                    <div
                      role="alert"
                      data-testid="waitlist-error"
                      className="border border-red-300 bg-red-50 p-4 flex items-start gap-3 text-sm text-red-900"
                    >
                      <AlertCircle
                        className="w-4 h-4 text-red-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <p>{result.message}</p>
                    </div>
                  )}

                  {/* Submit row */}
                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-7 py-3 bg-[#75FF00] text-[#0A0B09] text-base font-semibold tracking-[-0.01em] hover:bg-[#64E000] active:scale-[0.98] disabled:opacity-65 disabled:cursor-not-allowed transition-[background-color,transform,opacity] duration-150 cursor-pointer whitespace-nowrap"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                          <span>Saving your spot...</span>
                        </>
                      ) : (
                        <>
                          <span>Join the waitlist</span>
                          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </>
                      )}
                    </button>

                    <p className="text-xs text-neutral-600">
                      Required fields marked with{' '}
                      <span className="text-[#2C7A00] font-semibold" aria-hidden="true">
                        *
                      </span>
                      <span className="sr-only">an asterisk</span>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
