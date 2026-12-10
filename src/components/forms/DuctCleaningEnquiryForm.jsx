import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, Sparkles, Paperclip } from 'lucide-react';
import FormStatusBanner from './FormStatusBanner';
import {
  sanitizeText,
  generateReferenceCode,
  isDuplicateSubmission,
  uploadAttachment,
  submitEnquiryToBackend,
} from '../../lib/submitEnquiry';

const CLEANING_TYPES = [
  'Robotic Duct Cleaning',
  'Normal HVAC Duct Cleaning',
  'CCTV Duct Inspection',
  'Commercial Kitchen Exhaust Cleaning',
  'Pipeline Cleaning',
  'Chilled Water System Cleaning',
  'AHU Cleaning & Sanitization',
  'DG Stack Cleaning',
  'Indoor Air Quality Testing',
];

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#152C48] placeholder:text-slate-400 focus:border-[#087EB8] focus:outline-none focus:ring-2 focus:ring-[#28A9D6]/25';

export default function DuctCleaningEnquiryForm({ defaultCleaningType = '' }) {
  const [status, setStatus] = useState(null);
  const [file, setFile] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { cleaning_type: defaultCleaningType },
  });

  const onSubmit = async (data) => {
    setStatus(null);
    const sig = `duct:${data.email}:${data.phone}:${data.cleaning_type}`;
    if (isDuplicateSubmission(sig)) {
      setStatus({
        type: 'error',
        message: 'A similar service enquiry was just submitted. Please wait 30 seconds.',
      });
      return;
    }

    let attachmentPath = null;
    if (file) {
      const uploadRes = await uploadAttachment(file);
      if (uploadRes.error) {
        setStatus({ type: 'error', message: uploadRes.error });
        return;
      }
      attachmentPath = uploadRes.path;
    }

    const referenceCode = generateReferenceCode('CS-SRV');
    const payload = {
      reference_code: referenceCode,
      name: sanitizeText(data.name),
      company: sanitizeText(data.company) || null,
      phone: sanitizeText(data.phone),
      email: sanitizeText(data.email).toLowerCase(),
      industry: sanitizeText(data.industry),
      cleaning_type: sanitizeText(data.cleaning_type),
      site_location: sanitizeText(data.site_location),
      approx_duct_size: sanitizeText(data.approx_duct_size) || null,
      project_description: sanitizeText(data.project_description),
      attachment_path: attachmentPath,
    };

    const res = await submitEnquiryToBackend({
      table: 'service_enquiries',
      payload,
      emailSubject: `Service Enquiry: ${payload.cleaning_type}`,
      formName: 'Duct & Industrial Cleaning Enquiry Form',
      referenceCode,
    });

    if (res.ok) {
      setStatus({
        type: 'success',
        referenceCode: res.referenceCode,
        emailWarning: res.emailWarning,
        message: 'Your service enquiry has been submitted. Our inspection team will contact you.',
      });
      setFile(null);
      reset({ cleaning_type: defaultCleaningType });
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
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Company / Facility</label>
          <input type="text" placeholder="Facility or company name" className={inputClass} {...register('company')} />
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
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Industry *</label>
          <input
            type="text"
            placeholder="e.g., Hospital, Hotel, IT Park, Pharma"
            className={inputClass}
            {...register('industry', { required: 'Industry is required' })}
          />
          {errors.industry && <p className="text-xs text-rose-600 mt-1">{errors.industry.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Cleaning / Service Type *</label>
          <select className={inputClass} {...register('cleaning_type', { required: 'Select cleaning type' })}>
            <option value="">Select service...</option>
            {CLEANING_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.cleaning_type && <p className="text-xs text-rose-600 mt-1">{errors.cleaning_type.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Site Location *</label>
          <input
            type="text"
            placeholder="City / Industrial Estate"
            className={inputClass}
            {...register('site_location', { required: 'Site location is required' })}
          />
          {errors.site_location && <p className="text-xs text-rose-600 mt-1">{errors.site_location.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Approximate Duct / System Size</label>
          <input
            type="text"
            placeholder="e.g., 500 running ft / 4 AHUs"
            className={inputClass}
            {...register('approx_duct_size')}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#152C48] mb-1">Project Description *</label>
        <textarea
          rows={3}
          placeholder="Describe duct condition, access timings, or inspection needs..."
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

      <div>
        <label className="block text-xs font-semibold text-[#152C48] mb-1">
          Optional Attachment (PDF, JPG, PNG, WebP — max 5 MB)
        </label>
        <label className="flex items-center gap-2.5 rounded-lg border border-dashed border-slate-300 bg-[#F5F9FC] px-4 py-3 text-xs text-[#64748B] hover:border-[#087EB8] cursor-pointer">
          <Paperclip className="w-4 h-4 text-[#087EB8] shrink-0" />
          <span className="truncate">{file ? file.name : 'Attach site layout, BOQ, or photo (optional)'}</span>
          <input
            type="file"
            accept=".pdf,image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#123B73] text-white text-sm font-semibold hover:bg-[#087EB8] disabled:opacity-60 transition cursor-pointer"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
        <span>{isSubmitting ? 'Submitting...' : 'Book Cleaning / Inspection'}</span>
      </button>
    </form>
  );
}
