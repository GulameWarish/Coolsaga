import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, FileCheck2 } from 'lucide-react';
import FormStatusBanner from './FormStatusBanner';
import {
  sanitizeText,
  generateReferenceCode,
  isDuplicateSubmission,
  submitEnquiryToBackend,
} from '../../lib/submitEnquiry';

const PROPERTY_TYPES = [
  'Residential Villa / Apartment',
  'Corporate Office / IT Park',
  'Hospital / Healthcare',
  'Hotel / Resort / Banquet',
  'Restaurant / Commercial Kitchen',
  'Pharmaceutical / Cleanroom',
  'Shopping Mall / Retail',
  'Industrial Building / Warehouse',
  'Educational Institution',
];

const SOLUTIONS = [
  'VRF / VRV Central Air Conditioning',
  'Split / Cassette / Ductable AC Supply & Install',
  'Chiller / AHU / FCU Solution',
  'Robotic HVAC Duct Cleaning',
  'Normal Duct Cleaning & CCTV Inspection',
  'Commercial Kitchen Exhaust Cleaning',
  'Chilled Water / Pipeline Cleaning',
  'AHU Cleaning & IAQ Testing',
  'Annual Maintenance Contract (AMC)',
];

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#152C48] placeholder:text-slate-400 focus:border-[#087EB8] focus:outline-none focus:ring-2 focus:ring-[#28A9D6]/25';

export default function QuoteRequestForm({ defaultSolution = '' }) {
  const [status, setStatus] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { required_solution: defaultSolution },
  });

  const onSubmit = async (data) => {
    setStatus(null);
    const sig = `quote:${data.email}:${data.phone}:${data.required_solution}`;
    if (isDuplicateSubmission(sig)) {
      setStatus({
        type: 'error',
        message: 'A similar quote request was just submitted. Please wait 30 seconds.',
      });
      return;
    }

    const referenceCode = generateReferenceCode('CS-QTE');
    const payload = {
      reference_code: referenceCode,
      enquiry_type: 'quote',
      name: sanitizeText(data.name),
      company: sanitizeText(data.company) || null,
      phone: sanitizeText(data.phone),
      email: sanitizeText(data.email).toLowerCase(),
      property_type: sanitizeText(data.property_type),
      required_solution: sanitizeText(data.required_solution),
      location: sanitizeText(data.location),
      project_description: sanitizeText(data.project_description),
    };

    const res = await submitEnquiryToBackend({
      table: 'enquiries',
      payload,
      emailSubject: `Quote Request: ${payload.required_solution}`,
      formName: 'Request a Quote Form',
      referenceCode,
    });

    if (res.ok) {
      setStatus({
        type: 'success',
        referenceCode: res.referenceCode,
        emailWarning: res.emailWarning,
        message: 'Your quote request has been logged. Our team will prepare a tailored proposal.',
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
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Name *</label>
          <input
            type="text"
            placeholder="Your full name"
            className={inputClass}
            {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Enter at least 2 characters' } })}
          />
          {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Company</label>
          <input type="text" placeholder="Company name (optional)" className={inputClass} {...register('company')} />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Phone *</label>
          <input
            type="tel"
            placeholder="+91 86XXXXXXXX"
            className={inputClass}
            {...register('phone', {
              required: 'Phone number is required',
              pattern: { value: /^[+\d\s()-]{7,20}$/, message: 'Enter a valid phone number' },
            })}
          />
          {errors.phone && <p className="text-xs text-rose-600 mt-1">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Email *</label>
          <input
            type="email"
            placeholder="name@company.com"
            className={inputClass}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
            })}
          />
          {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Property Type *</label>
          <select className={inputClass} {...register('property_type', { required: 'Select property type' })}>
            <option value="">Select property type...</option>
            {PROPERTY_TYPES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          {errors.property_type && <p className="text-xs text-rose-600 mt-1">{errors.property_type.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Required Solution *</label>
          <select className={inputClass} {...register('required_solution', { required: 'Select required solution' })}>
            <option value="">Select solution...</option>
            {SOLUTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.required_solution && <p className="text-xs text-rose-600 mt-1">{errors.required_solution.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#152C48] mb-1">Site Location *</label>
        <input
          type="text"
          placeholder="City / Area (e.g., Sanand, Moraiya, Ahmedabad)"
          className={inputClass}
          {...register('location', { required: 'Location is required' })}
        />
        {errors.location && <p className="text-xs text-rose-600 mt-1">{errors.location.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#152C48] mb-1">Project Description *</label>
        <textarea
          rows={4}
          placeholder="Share approximate area (sq.ft), tonnage, number of units, or duct cleaning scope..."
          className={inputClass}
          {...register('project_description', {
            required: 'Project description is required',
            minLength: { value: 5, message: 'Enter at least 5 characters' },
          })}
        />
        {errors.project_description && (
          <p className="text-xs text-rose-600 mt-1">{errors.project_description.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#123B73] text-white text-sm font-semibold hover:bg-[#087EB8] disabled:opacity-60 transition cursor-pointer"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileCheck2 className="w-4 h-4" />}
        <span>{isSubmitting ? 'Submitting Quote Request...' : 'Request Free Quote'}</span>
      </button>
    </form>
  );
}
