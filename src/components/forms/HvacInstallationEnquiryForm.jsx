import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, Wrench } from 'lucide-react';
import FormStatusBanner from './FormStatusBanner';
import {
  sanitizeText,
  generateReferenceCode,
  isDuplicateSubmission,
  submitEnquiryToBackend,
} from '../../lib/submitEnquiry';

const HVAC_SYSTEMS = [
  'Residential Split / Inverter AC',
  'Commercial 4-Way Cassette AC',
  'Ductable Air Conditioning',
  'VRF / VRV Multi-Zone System',
  'Central Chiller & AHU / FCU Plant',
  'Fresh-Air & Exhaust Ventilation',
];

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#152C48] placeholder:text-slate-400 focus:border-[#087EB8] focus:outline-none focus:ring-2 focus:ring-[#28A9D6]/25';

export default function HvacInstallationEnquiryForm({ defaultSystem = '' }) {
  const [status, setStatus] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { required_solution: defaultSystem },
  });

  const onSubmit = async (data) => {
    setStatus(null);
    const sig = `hvac:${data.email}:${data.phone}:${data.required_solution}`;
    if (isDuplicateSubmission(sig)) {
      setStatus({
        type: 'error',
        message: 'A similar HVAC installation enquiry was just submitted. Please wait 30 seconds.',
      });
      return;
    }

    const referenceCode = generateReferenceCode('CS-HVC');
    const payload = {
      reference_code: referenceCode,
      enquiry_type: 'hvac_installation',
      name: sanitizeText(data.name),
      company: null,
      phone: sanitizeText(data.phone),
      email: sanitizeText(data.email).toLowerCase(),
      property_type: sanitizeText(data.property_type),
      required_solution: sanitizeText(data.required_solution),
      location: sanitizeText(data.location),
      project_description: sanitizeText(data.project_requirements),
    };

    const res = await submitEnquiryToBackend({
      table: 'enquiries',
      payload,
      emailSubject: `HVAC Installation Enquiry: ${payload.required_solution}`,
      formName: 'HVAC Installation Enquiry Form',
      referenceCode,
    });

    if (res.ok) {
      setStatus({
        type: 'success',
        referenceCode: res.referenceCode,
        emailWarning: res.emailWarning,
        message: 'Your HVAC installation enquiry is saved. Our engineering team will schedule a site evaluation.',
      });
      reset({ required_solution: defaultSystem });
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
            placeholder="you@domain.com"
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
          <input
            type="text"
            placeholder="e.g., Villa, Office, Hospital, Showroom"
            className={inputClass}
            {...register('property_type', { required: 'Property type is required' })}
          />
          {errors.property_type && <p className="text-xs text-rose-600 mt-1">{errors.property_type.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Required HVAC System *</label>
          <select className={inputClass} {...register('required_solution', { required: 'Select HVAC system' })}>
            <option value="">Select HVAC system...</option>
            {HVAC_SYSTEMS.map((sys) => (
              <option key={sys} value={sys}>{sys}</option>
            ))}
          </select>
          {errors.required_solution && <p className="text-xs text-rose-600 mt-1">{errors.required_solution.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Location *</label>
          <input
            type="text"
            placeholder="City / Area"
            className={inputClass}
            {...register('location', { required: 'Location is required' })}
          />
          {errors.location && <p className="text-xs text-rose-600 mt-1">{errors.location.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#152C48] mb-1">Project Requirements *</label>
        <textarea
          rows={3}
          placeholder="Floor area, number of rooms/zones, construction stage..."
          className={inputClass}
          {...register('project_requirements', {
            required: 'Please describe your project requirements',
            minLength: { value: 5, message: 'Enter at least 5 characters' },
          })}
        />
        {errors.project_requirements && (
          <p className="text-xs text-rose-600 mt-1">{errors.project_requirements.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#123B73] text-white text-sm font-semibold hover:bg-[#087EB8] disabled:opacity-60 transition cursor-pointer"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wrench className="w-4 h-4" />}
        <span>{isSubmitting ? 'Submitting...' : 'Request HVAC Site Assessment'}</span>
      </button>
    </form>
  );
}
