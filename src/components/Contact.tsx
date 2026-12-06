import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Info,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  siteSettings,
} from '../config/siteSettings';
import {
  BUDGET_OPTIONS,
  REFERENCE_PROJECT_OPTIONS,
  SERVICES,
} from '../data/content';
import { supabase } from '../lib/supabase';

export interface InquiryPrefill {
  service?: string;
  referenceProject?: string;
  budget?: string;
  token: number;
}

interface ContactProps {
  preselectedService?: string;
  prefill?: InquiryPrefill;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  requiredService: string;
  referenceProject: string;
  estimatedBudget: string;
  projectDetails: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Custom Digital Solution',
];

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  businessName: '',
  requiredService: SERVICE_OPTIONS[0],
  referenceProject: REFERENCE_PROJECT_OPTIONS[0],
  estimatedBudget: BUDGET_OPTIONS[1],
  projectDetails: '',
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }

  if (!values.requiredService.trim()) {
    errors.requiredService = 'Please select the service you need.';
  }

  if (!values.projectDetails.trim() || values.projectDetails.trim().length < 15) {
    errors.projectDetails = 'Please share at least 15 characters about your project goals.';
  }

  return errors;
}

function formatWhatsAppInquiryMessage(values: FormValues): string {
  return [
    'Hi GooglyLabs, I just submitted a project inquiry:',
    '',
    `Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Business Name: ${values.businessName.trim() || 'Not specified'}`,
    `Selected Service: ${values.requiredService}`,
    `Reference Project: ${values.referenceProject}`,
    `Estimated Budget: ${values.estimatedBudget}`,
    `Project Details: ${values.projectDetails.trim()}`,
  ].join('\n');
}

function openExternalInNewTab(url: string) {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

export function Contact({ prefill }: ContactProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<
    | { status: 'idle' }
    | { status: 'success'; whatsappUrl: string }
    | { status: 'error'; message: string }
  >({ status: 'idle' });
  const [showToast, setShowToast] = useState(false);
  const [channelNotice, setChannelNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!prefill) return;

    setValues((prev) => {
      const next = { ...prev };

      if (prefill.service) {
        const matchedService = SERVICE_OPTIONS.find((opt) =>
          opt.toLowerCase().includes(prefill.service!.toLowerCase()),
        );
        if (matchedService) {
          next.requiredService = matchedService;
        }
      }

      if (prefill.referenceProject) {
        const matchedRef = REFERENCE_PROJECT_OPTIONS.find(
          (opt) => opt.toLowerCase() === prefill.referenceProject!.toLowerCase(),
        );
        if (matchedRef) {
          next.referenceProject = matchedRef;
        }
      }

      if (prefill.budget) {
        const matchedBudget = BUDGET_OPTIONS.find((opt) => opt === prefill.budget);
        if (matchedBudget) {
          next.estimatedBudget = matchedBudget;
        }
      }

      return next;
    });

    setSubmitState({ status: 'idle' });
  }, [prefill]);

  useEffect(() => {
    if (!showToast) return;
    const timer = window.setTimeout(() => setShowToast(false), 6000);
    return () => window.clearTimeout(timer);
  }, [showToast]);

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setChannelNotice(null);

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({
        status: 'error',
        message: 'Please review the highlighted fields before continuing.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitState({ status: 'idle' });

    const prefilledWhatsAppMessage = formatWhatsAppInquiryMessage(values);
    const whatsappTargetUrl =
      buildWhatsAppUrl(prefilledWhatsAppMessage) ||
      `https://wa.me/918380097740?text=${encodeURIComponent(prefilledWhatsAppMessage)}`;

    try {
      const { error } = await supabase.from('googlylabs_inquiries').insert([
        {
          full_name: values.fullName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          business_name: values.businessName.trim(),
          required_service: values.requiredService,
          estimated_budget: values.estimatedBudget,
          reference_project: values.referenceProject,
          project_details: values.projectDetails.trim(),
        },
      ]);

      if (error) {
        setSubmitState({
          status: 'error',
          message: error.message
            ? `Unable to save inquiry: ${error.message}`
            : 'We could not save your inquiry right now. Please try again or reach us on WhatsApp.',
        });
        return;
      }

      setValues(INITIAL_VALUES);
      setErrors({});
      setSubmitState({ status: 'success', whatsappUrl: whatsappTargetUrl });
      setShowToast(true);
      openExternalInNewTab(whatsappTargetUrl);
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? `Unable to submit inquiry: ${err.message}`
          : 'A network error occurred while saving your inquiry. Please try again.';
      setSubmitState({ status: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const directWhatsAppUrl =
    buildWhatsAppUrl() ||
    'https://wa.me/918380097740?text=Hi%20GooglyLabs%2C%20I%20would%20like%20to%20discuss%20a%20website%20project.';
  const mailtoUrl = buildMailtoUrl(`Project Inquiry: ${values.requiredService}`);
  const configuredPhone = siteSettings.contact.phone.trim();
  const configuredEmail = siteSettings.contact.email.trim();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F8FAFC] py-20 lg:py-28"
    >
      {/* Floating Green Success Toast */}
      {showToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-xl border border-[#39E600]/40 bg-[#0A1410] px-5 py-3.5 text-sm font-semibold text-white shadow-xl"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#39E600]" aria-hidden="true" />
          <span>Inquiry saved! Opening WhatsApp...</span>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#15803D]">CONTACT</p>
          <h2
            id="contact-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl [text-wrap:balance]"
          >
            Have a Project in Mind?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#64748B] sm:text-lg">
            Let&apos;s discuss your idea and create something meaningful together.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Direct Channels Dark Panel */}
          <aside className="rounded-2xl bg-[#0A1410] p-7 text-white sm:p-8 lg:col-span-5">
            <h3 className="text-xl font-bold tracking-tight">Direct Contact Options</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Prefer starting a conversation directly? Reach out through WhatsApp or complete the
              project inquiry form with your preferred concept and budget.
            </p>

            <div className="mt-7 space-y-4">
              {/* Live WhatsApp Contact Button */}
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-between rounded-xl bg-[#39E600] px-5 py-3 text-sm font-semibold text-[#0A1410] transition-colors hover:bg-[#4df218]"
              >
                <span className="flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Contact</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              {/* Email Contact Option */}
              {mailtoUrl ? (
                <a
                  href={mailtoUrl}
                  className="flex min-h-[48px] w-full items-center justify-between rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#39E600] hover:text-[#39E600]"
                >
                  <span className="flex items-center gap-3 truncate">
                    <Mail className="h-5 w-5 shrink-0 text-[#39E600]" aria-hidden="true" />
                    <span className="truncate">{configuredEmail}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setChannelNotice(
                      'Please use the inquiry form alongside or click WhatsApp Contact for an immediate response.',
                    )
                  }
                  className="flex min-h-[48px] w-full items-center justify-between rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#39E600] hover:text-[#39E600]"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-[#39E600]" aria-hidden="true" />
                    <span>Send an Email</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              )}

              {/* Optional Phone Option if configured */}
              {configuredPhone && (
                <a
                  href={`tel:${configuredPhone.replace(/\s+/g, '')}`}
                  className="flex min-h-[48px] w-full items-center justify-between rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#39E600] hover:text-[#39E600]"
                >
                  <span className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-[#39E600]" aria-hidden="true" />
                    <span className="tabular-nums">{configuredPhone}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>

            {channelNotice && (
              <div
                role="status"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/15 bg-white/5 p-4 text-xs leading-relaxed text-slate-200"
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#39E600]" aria-hidden="true" />
                <span>{channelNotice}</span>
              </div>
            )}

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold text-[#39E600]">What Happens Next</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                Submit your project brief to save your inquiry and launch an instant WhatsApp chat
                with your selected service, reference concept, and budget pre-filled.
              </p>
            </div>
          </aside>

          {/* Inquiry Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            {submitState.status === 'success' && (
              <div
                role="status"
                className="mb-6 flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold">Inquiry saved! Opening WhatsApp...</p>
                    <p className="mt-0.5 text-xs text-emerald-800">
                      Your project brief has been recorded. If WhatsApp did not open automatically,
                      use the button on the right.
                    </p>
                  </div>
                </div>

                <a
                  href={submitState.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#0A1410] px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[#39E600] transition-colors hover:bg-[#14261f]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open WhatsApp</span>
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                  <span>{submitState.message}</span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-sm font-semibold text-[#111827]"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    value={values.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                    placeholder="Your name"
                    className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:bg-white focus:outline-none ${
                      errors.fullName
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-slate-300 focus:border-[#0A1410]'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="error-fullName"
                      className="mt-1.5 flex items-center gap-1 text-xs text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#111827]"
                  >
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@company.com"
                    className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:bg-white focus:outline-none ${
                      errors.email
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-slate-300 focus:border-[#0A1410]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      className="mt-1.5 flex items-center gap-1 text-xs text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-semibold text-[#111827]"
                  >
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={values.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    placeholder="Include country or area code"
                    className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:bg-white focus:outline-none ${
                      errors.phone
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-slate-300 focus:border-[#0A1410]'
                    }`}
                  />
                  {errors.phone && (
                    <p
                      id="error-phone"
                      className="mt-1.5 flex items-center gap-1 text-xs text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                {/* Business Name */}
                <div>
                  <label
                    htmlFor="contact-businessName"
                    className="block text-sm font-semibold text-[#111827]"
                  >
                    Business Name <span className="font-normal text-[#64748B]">(Optional)</span>
                  </label>
                  <input
                    id="contact-businessName"
                    name="businessName"
                    type="text"
                    value={values.businessName}
                    onChange={(e) => handleFieldChange('businessName', e.target.value)}
                    placeholder="Your company or brand"
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:border-[#0A1410] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Required Service & Estimated Budget */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-semibold text-[#111827]"
                  >
                    Required Service <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="contact-service"
                    name="requiredService"
                    value={values.requiredService}
                    onChange={(e) => handleFieldChange('requiredService', e.target.value)}
                    aria-invalid={Boolean(errors.requiredService)}
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0A1410] focus:bg-white focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-sm font-semibold text-[#111827]"
                  >
                    Estimated Budget
                  </label>
                  <select
                    id="contact-budget"
                    name="estimatedBudget"
                    value={values.estimatedBudget}
                    onChange={(e) => handleFieldChange('estimatedBudget', e.target.value)}
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0A1410] focus:bg-white focus:outline-none"
                  >
                    {BUDGET_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Reference Project / Concept (Optional) */}
              <div>
                <label
                  htmlFor="contact-referenceProject"
                  className="block text-sm font-semibold text-[#111827]"
                >
                  Reference Project / Concept{' '}
                  <span className="font-normal text-[#64748B]">(Optional)</span>
                </label>
                <select
                  id="contact-referenceProject"
                  name="referenceProject"
                  value={values.referenceProject}
                  onChange={(e) => handleFieldChange('referenceProject', e.target.value)}
                  className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0A1410] focus:bg-white focus:outline-none"
                >
                  {REFERENCE_PROJECT_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Project Details */}
              <div>
                <label
                  htmlFor="contact-details"
                  className="block text-sm font-semibold text-[#111827]"
                >
                  Project Details <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="contact-details"
                  name="projectDetails"
                  rows={4}
                  required
                  value={values.projectDetails}
                  onChange={(e) => handleFieldChange('projectDetails', e.target.value)}
                  aria-invalid={Boolean(errors.projectDetails)}
                  aria-describedby={errors.projectDetails ? 'error-details' : undefined}
                  placeholder="Share your goals, key pages or features needed, and your preferred timeline..."
                  className={`mt-1.5 block w-full rounded-lg border bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 focus:bg-white focus:outline-none ${
                    errors.projectDetails
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-slate-300 focus:border-[#0A1410]'
                  }`}
                />
                {errors.projectDetails && (
                  <p
                    id="error-details"
                    className="mt-1.5 flex items-center gap-1 text-xs text-red-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.projectDetails}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#39E600] px-6 py-3 text-sm font-semibold text-[#0A1410] transition-all duration-150 hover:bg-[#4df218] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Inquiry</span>
                    </>
                  )}
                </button>

                <p className="text-xs text-[#64748B]">
                  Saves inquiry &amp; launches WhatsApp with your brief.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
