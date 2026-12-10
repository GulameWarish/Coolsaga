import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, Send } from 'lucide-react';
import FormStatusBanner from './FormStatusBanner';
import {
  sanitizeText,
  generateReferenceCode,
  isDuplicateSubmission,
  submitEnquiryToBackend,
} from '../../lib/submitEnquiry';

const SERVICE_OPTIONS = [
  'Residential Air Conditioning',
  'Commercial HVAC Solutions',
  'VRF / VRV Systems',
  'Robotic Duct Cleaning',
  'Normal HVAC Duct Cleaning',
  'CCTV Duct Inspection',
  'Commercial Kitchen Exhaust Cleaning',
  'Pipeline / Chilled Water Cleaning',
  'AHU Cleaning & Sanitization',
  'DG Stack Cleaning',
  'Indoor Air Quality Testing',
  'Annual Maintenance Contract (AMC)',
];

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#152C48] placeholder:text-slate-400 focus:border-[#087EB8] focus:outline-none focus:ring-2 focus:ring-[#28A9D6]/25';

export default function GeneralContactForm({ defaultService = '' }) {
  const [status, setStatus] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { required_service: defaultService },
  });

  const onSubmit = async (data) => {
    setStatus(null);
    const sig = `contact:${data.email}:${data.phone}:${data.required_service}`;
    if (isDuplicateSubmission(sig)) {
      setStatus({
        type: 'error',
        message: 'A similar enquiry was just submitted. Please wait 30 seconds before resubmitting.',
      });
      return;
    }

    const referenceCode = generateReferenceCode('CS-MSG');
    const payload = {
      reference_code: referenceCode,
      full_name: sanitizeText(data.full_name),
      company_name: sanitizeText(data.company_name) || null,
      phone: sanitizeText(data.phone),
      email: sanitizeText(data.email).toLowerCase(),
      city: sanitizeText(data.city),
      required_service: sanitizeText(data.required_service),
      message: sanitizeText(data.message),
    };

    const res = await submitEnquiryToBackend({
      table: 'contact_messages',
      payload,
      emailSubject: `New Contact Message from ${payload.full_name}`,
      formName: 'General Contact Form',
      referenceCode,
    });

    if (res.ok) {
      setStatus({
        type: 'success',
        referenceCode: res.referenceCode,
        emailWarning: res.emailWarning,
        message: 'Thank you for contacting CoolSaga. Our engineering team will reach out shortly.',
      });
      reset();
    } else {
      setStatus({ type: 'error', message: res.error });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <FormStatusBanner status={status} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">
            Full Name *
          </label>
          <input
            type="text"
            placeholder="Your full name"
            className={inputClass}
            {...register('full_name', { required: 'Full name is required', minLength: { value: 2, message: 'Enter at least 2 characters' } })}
          />
          {errors.full_name && <p className="text-xs text-rose-600 mt-1">{errors.full_name.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">
            Company Name
          </label>
          <input
            type="text"
            placeholder="Company / Organization (optional)"
            className={inputClass}
            {...register('company_name')}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">
            Phone Number *
          </label>
          <input
            type="tel"
            placeholder="+91 98XXXXXXXX"
            className={inputClass}
            {...register('phone', {
              required: 'Phone number is required',
              pattern: { value: /^[+\d\s()-]{7,20}$/, message: 'Enter a valid phone number' },
            })}
          />
          {errors.phone && <p className="text-xs text-rose-600 mt-1">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">
            Email Address *
          </label>
          <input
            type="email"
            placeholder="you@company.com"
            className={inputClass}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
            })}
          />
          {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">
            City *
          </label>
          <input
            type="text"
            placeholder="e.g., Ahmedabad, Sanand, Vadodara"
            className={inputClass}
            {...register('city', { required: 'City is required' })}
          />
          {errors.city && <p className="text-xs text-rose-600 mt-1">{errors.city.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">
            Required Service *
          </label>
          <select
            className={inputClass}
            {...register('required_service', { required: 'Please select a service' })}
          >
            <option value="">Select a service...</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.required_service && (
            <p className="text-xs text-rose-600 mt-1">{errors.required_service.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#152C48] mb-1">
          Message *
        </label>
        <textarea
          rows={4}
          placeholder="Tell us about your cooling, HVAC, or duct cleaning requirements..."
          className={inputClass}
          {...register('message', {
            required: 'Message is required',
            minLength: { value: 5, message: 'Please enter at least 5 characters' },
          })}
        />
        {errors.message && <p className="text-xs text-rose-600 mt-1">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#123B73] text-white text-sm font-semibold hover:bg-[#087EB8] disabled:opacity-60 transition cursor-pointer"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        <span>{isSubmitting ? 'Submitting...' : 'Send Message'}</span>
      </button>
    </form>
  );
}
