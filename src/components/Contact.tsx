import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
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
  DEMO_PROJECTS,
  REFERENCE_PROJECT_OPTIONS,
  SERVICES,
} from '../data/content';
import { supabase } from '../lib/supabase';
import type { LocaleDictionary } from '../locales/types';

export interface InquiryPrefill {
  service?: string;
  referenceProject?: string;
  budget?: string;
  token: number;
}

interface ContactProps {
  copy: LocaleDictionary['contact'];
  servicesCopy: LocaleDictionary['services'];
  portfolioCopy: LocaleDictionary['portfolio'];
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

const CANONICAL_SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Custom Digital Solution',
];

const PROJECT_ID_TO_CANONICAL_TITLE = new Map(DEMO_PROJECTS.map((p) => [p.id, p.title]));

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  businessName: '',
  requiredService: CANONICAL_SERVICE_OPTIONS[0],
  referenceProject: REFERENCE_PROJECT_OPTIONS[0],
  estimatedBudget: BUDGET_OPTIONS[1],
  projectDetails: '',
};

function validateForm(values: FormValues, copy: LocaleDictionary['contact']): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = copy.errName;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = copy.errEmailRequired;
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = copy.errEmailInvalid;
  }

  const phoneDigits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = copy.errPhoneRequired;
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = copy.errPhoneInvalid;
  }

  if (!values.requiredService.trim()) {
    errors.requiredService = copy.errService;
  }

  if (!values.projectDetails.trim() || values.projectDetails.trim().length < 15) {
    errors.projectDetails = copy.errDetails;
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

export function Contact({ copy, servicesCopy, portfolioCopy, prefill }: ContactProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<
    | { status: 'idle' }
    | { status: 'success'; whatsappUrl: string }
    | { status: 'error'; message: string }
  >({ status: 'idle' });
  const [showToast, setShowToast] = useState(false);

  const serviceOptions = useMemo(() => {
    const localizedById = new Map(servicesCopy.items.map((item) => [item.id, item.title]));
    return [
      ...SERVICES.map((svc) => ({
        value: svc.title,
        label: localizedById.get(svc.id) || svc.title,
      })),
      {
        value: 'Custom Digital Solution',
        label: copy.customServiceOption,
      },
    ];
  }, [servicesCopy.items, copy.customServiceOption]);

  const referenceOptions = useMemo(() => {
    const localizedById = new Map(portfolioCopy.items.map((item) => [item.id, item.title]));
    return [
      { value: REFERENCE_PROJECT_OPTIONS[0], label: copy.referenceNone },
      ...DEMO_PROJECTS.map((proj) => ({
        value: proj.title,
        label: localizedById.get(proj.id) || proj.title,
      })),
    ];
  }, [portfolioCopy.items, copy.referenceNone]);

  useEffect(() => {
    if (!prefill) return;

    setValues((prev) => {
      const next = { ...prev };

      if (prefill.service) {
        const matchedService = CANONICAL_SERVICE_OPTIONS.find((opt) =>
          opt.toLowerCase().includes(prefill.service!.toLowerCase()),
        );
        if (matchedService) {
          next.requiredService = matchedService;
        }
      }

      if (prefill.referenceProject) {
        const canonicalFromId = PROJECT_ID_TO_CANONICAL_TITLE.get(prefill.referenceProject);
        const candidate = canonicalFromId || prefill.referenceProject;
        const matchedRef = REFERENCE_PROJECT_OPTIONS.find(
          (opt) => opt.toLowerCase() === candidate.toLowerCase(),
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

    const validationErrors = validateForm(values, copy);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({
        status: 'error',
        message: copy.validationSummary,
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
          message: error.message ? `${copy.errFallback} (${error.message})` : copy.errFallback,
        });
        return;
      }

      setValues(INITIAL_VALUES);
      setErrors({});
      setSubmitState({ status: 'success', whatsappUrl: whatsappTargetUrl });
      setShowToast(true);
      openExternalInNewTab(whatsappTargetUrl);
    } catch (err) {
      const message = err instanceof Error && err.message ? err.message : copy.errNetwork;
      setSubmitState({ status: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const directWhatsAppUrl =
    buildWhatsAppUrl() ||
    'https://wa.me/918380097740?text=Hi%20GooglyLabs%2C%20I%20would%20like%20to%20discuss%20a%20website%20project.';
  const mailtoUrl =
    buildMailtoUrl('Project Inquiry - GooglyLabs') ||
    'mailto:Googlylabs.business@gmail.com?subject=Project%20Inquiry%20-%20GooglyLabs';
  const configuredPhone = siteSettings.contact.phone.trim();
  const configuredEmail = siteSettings.contact.email.trim() || 'Googlylabs.business@gmail.com';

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
          className="fixed end-4 bottom-4 z-50 flex items-center gap-3 rounded-xl border border-[#39E600]/40 bg-[#0A1410] px-5 py-3.5 text-sm font-semibold text-white shadow-xl"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#39E600]" aria-hidden="true" />
          <span>{copy.toastSaved}</span>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#15803D]">{copy.kicker}</p>
          <h2
            id="contact-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl [text-wrap:balance]"
          >
            {copy.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#64748B] sm:text-lg">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Direct Channels Dark Panel */}
          <aside className="rounded-2xl bg-[#0A1410] p-7 text-white sm:p-8 lg:col-span-5">
            <h3 className="text-xl font-bold tracking-tight">{copy.directTitle}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{copy.directSubtitle}</p>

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
                  <span>{copy.whatsappLabel}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
              </a>

              {/* Email Contact Option */}
              <a
                href={mailtoUrl}
                className="flex min-h-[48px] w-full items-center justify-between rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#39E600] hover:text-[#39E600]"
              >
                <span className="flex items-center gap-3 truncate">
                  <Mail className="h-5 w-5 shrink-0 text-[#39E600]" aria-hidden="true" />
                  <span className="flex flex-col text-start">
                    <span className="font-semibold">{copy.emailLabel}</span>
                    <span className="truncate text-xs text-slate-400" dir="ltr">
                      {configuredEmail}
                    </span>
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
              </a>

              {/* Optional Phone Option if configured */}
              {configuredPhone && (
                <a
                  href={`tel:${configuredPhone.replace(/\s+/g, '')}`}
                  className="flex min-h-[48px] w-full items-center justify-between rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#39E600] hover:text-[#39E600]"
                >
                  <span className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-[#39E600]" aria-hidden="true" />
                    <span className="tabular-nums" dir="ltr">
                      {configuredPhone}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold text-[#39E600]">{copy.whatNextTitle}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{copy.whatNextBody}</p>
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
                    <p className="text-sm font-semibold">{copy.successTitle}</p>
                    <p className="mt-0.5 text-xs text-emerald-800">{copy.successBody}</p>
                  </div>
                </div>

                <a
                  href={submitState.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#0A1410] px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[#39E600] transition-colors hover:bg-[#14261f]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.openWhatsapp}</span>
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
                    {copy.fullNameLabel} <span className="text-red-600">*</span>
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
                    placeholder={copy.fullNamePlaceholder}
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
                    {copy.emailFieldLabel} <span className="text-red-600">*</span>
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
                    placeholder={copy.emailFieldPlaceholder}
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
                    {copy.phoneLabel} <span className="text-red-600">*</span>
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
                    placeholder={copy.phonePlaceholder}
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
                    {copy.businessLabel}{' '}
                    <span className="font-normal text-[#64748B]">{copy.businessOptional}</span>
                  </label>
                  <input
                    id="contact-businessName"
                    name="businessName"
                    type="text"
                    value={values.businessName}
                    onChange={(e) => handleFieldChange('businessName', e.target.value)}
                    placeholder={copy.businessPlaceholder}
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
                    {copy.serviceLabel} <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="contact-service"
                    name="requiredService"
                    value={values.requiredService}
                    onChange={(e) => handleFieldChange('requiredService', e.target.value)}
                    aria-invalid={Boolean(errors.requiredService)}
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0A1410] focus:bg-white focus:outline-none"
                  >
                    {serviceOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-sm font-semibold text-[#111827]"
                  >
                    {copy.budgetLabel}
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
                  {copy.referenceLabel}{' '}
                  <span className="font-normal text-[#64748B]">{copy.referenceOptional}</span>
                </label>
                <select
                  id="contact-referenceProject"
                  name="referenceProject"
                  value={values.referenceProject}
                  onChange={(e) => handleFieldChange('referenceProject', e.target.value)}
                  className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0A1410] focus:bg-white focus:outline-none"
                >
                  {referenceOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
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
                  {copy.detailsLabel} <span className="text-red-600">*</span>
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
                  placeholder={copy.detailsPlaceholder}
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
                      <span>{copy.submitSending}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.submitIdle}</span>
                    </>
                  )}
                </button>

                <p className="text-xs text-[#64748B]">{copy.helperNote}</p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
