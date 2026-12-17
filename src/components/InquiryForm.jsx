import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react';
import { buildWhatsAppUrl, formatInquiryMessage } from '../utils/whatsapp';

const BUSINESS_CATEGORIES = [
  'Small Business',
  'Local Shop',
  'Coaching Institute',
  'Clinic / Healthcare',
  'Restaurant / Cafe',
  'Freelancer',
  'Personal Brand',
  'Local Service Provider',
  'Other',
];

const BUDGET_OPTIONS = [
  '₹5,999 — Professional One-Page Website Package',
  'Custom Quotation (Additional Scope / Requirements)',
];

export default function InquiryForm({
  defaultRequirements = '',
  defaultBudget = BUDGET_OPTIONS[0],
  title = 'Send Your Website Inquiry',
  subtitle = 'Complete the form below. Submitting validates your details and opens WhatsApp (8758068393) with your inquiry message ready to send.',
}) {
  const [form, setForm] = useState({
    fullName: '',
    phoneNumber: '',
    emailAddress: '',
    businessName: '',
    businessCategory: BUSINESS_CATEGORIES[0],
    websiteRequirements: defaultRequirements || 'One-Page Business Website',
    budget: defaultBudget,
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');

  const validate = () => {
    const nextErrors = {};
    const digitsOnly = form.phoneNumber.replace(/\D/g, '');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phoneNumber = 'Please enter a valid 10-digit phone number.';
    }
    if (!emailPattern.test(form.emailAddress.trim())) {
      nextErrors.emailAddress = 'Please enter a valid email address.';
    }
    if (form.businessName.trim().length < 2) {
      nextErrors.businessName = 'Please enter your business or brand name.';
    }
    if (form.websiteRequirements.trim().length < 4) {
      nextErrors.websiteRequirements = 'Please specify your website requirements.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please add a brief message (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedUrl('');
      return;
    }

    const formatted = formatInquiryMessage(form);
    const whatsappUrl = buildWhatsAppUrl(formatted);
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const inputClass = (hasError) =>
    `w-full rounded-xl border bg-ivory/50 px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:bg-white ${
      hasError ? 'border-red-500 focus:border-red-600' : 'border-forest/15 focus:border-forest'
    }`;

  return (
    <div className="rounded-2xl border border-forest/10 bg-white p-6 shadow-editorial sm:p-8">
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-forest">{title}</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-charcoal-muted">{subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Full Name */}
          <div>
            <label
              htmlFor="full-name"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-forest"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="full-name"
              type="text"
              value={form.fullName}
              onChange={handleChange('fullName')}
              placeholder="e.g. Rajesh Patel"
              className={inputClass(errors.fullName)}
            />
            {errors.fullName && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor="phone-number"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-forest"
            >
              Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              id="phone-number"
              type="tel"
              value={form.phoneNumber}
              onChange={handleChange('phoneNumber')}
              placeholder="e.g. 9876543210"
              className={inputClass(errors.phoneNumber)}
            />
            {errors.phoneNumber && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.phoneNumber}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Email Address */}
          <div>
            <label
              htmlFor="email-address"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-forest"
            >
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="email-address"
              type="email"
              value={form.emailAddress}
              onChange={handleChange('emailAddress')}
              placeholder="you@example.com"
              className={inputClass(errors.emailAddress)}
            />
            {errors.emailAddress && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.emailAddress}</span>
              </p>
            )}
          </div>

          {/* Business Name */}
          <div>
            <label
              htmlFor="business-name"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-forest"
            >
              Business Name <span className="text-red-600">*</span>
            </label>
            <input
              id="business-name"
              type="text"
              value={form.businessName}
              onChange={handleChange('businessName')}
              placeholder="e.g. Apex Coaching / Care Clinic"
              className={inputClass(errors.businessName)}
            />
            {errors.businessName && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.businessName}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Business Category */}
          <div>
            <label
              htmlFor="business-category"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-forest"
            >
              Business Category <span className="text-red-600">*</span>
            </label>
            <select
              id="business-category"
              value={form.businessCategory}
              onChange={handleChange('businessCategory')}
              className={inputClass(false)}
            >
              {BUSINESS_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Budget */}
          <div>
            <label
              htmlFor="budget"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-forest"
            >
              Budget <span className="text-red-600">*</span>
            </label>
            <select
              id="budget"
              value={form.budget}
              onChange={handleChange('budget')}
              className={inputClass(false)}
            >
              {BUDGET_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Website Requirements */}
        <div>
          <label
            htmlFor="website-requirements"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-forest"
          >
            Website Requirements <span className="text-red-600">*</span>
          </label>
          <input
            id="website-requirements"
            type="text"
            value={form.websiteRequirements}
            onChange={handleChange('websiteRequirements')}
            placeholder="e.g. One-page website with About, Services, Gallery, WhatsApp inquiry form"
            className={inputClass(errors.websiteRequirements)}
          />
          {errors.websiteRequirements && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.websiteRequirements}</span>
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-forest"
          >
            Message <span className="text-red-600">*</span>
          </label>
          <textarea
            id="message"
            rows={4}
            value={form.message}
            onChange={handleChange('message')}
            placeholder="Share any details about your business, preferred timeline, or questions..."
            className={inputClass(errors.message)}
          />
          {errors.message && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-forest px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-forest-700 focus:outline-none focus:ring-4 focus:ring-forest/20"
        >
          <Send className="h-4 w-4 text-gold" />
          <span>Send Inquiry via WhatsApp</span>
        </button>

        {submittedUrl && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="font-semibold">
                  Inquiry formatted! WhatsApp is opening with your details.
                </p>
                <p className="mt-1 text-xs text-emerald-800">
                  If your browser blocked the new tab, click below to open WhatsApp directly:
                </p>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 font-bold text-emerald-950 underline decoration-emerald-600 underline-offset-2 hover:text-forest"
                >
                  <span>Open WhatsApp Chat (8758068393)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
