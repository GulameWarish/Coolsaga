import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, PackageCheck } from 'lucide-react';
import FormStatusBanner from './FormStatusBanner';
import {
  sanitizeText,
  generateReferenceCode,
  isDuplicateSubmission,
  submitEnquiryToBackend,
} from '../../lib/submitEnquiry';

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#152C48] placeholder:text-slate-400 focus:border-[#087EB8] focus:outline-none focus:ring-2 focus:ring-[#28A9D6]/25';

export default function ProductEnquiryForm({
  defaultCategory = '',
  defaultBrand = '',
  defaultModel = '',
}) {
  const [status, setStatus] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      product_category: defaultCategory,
      brand: defaultBrand,
      model: defaultModel,
      quantity: 1,
    },
  });

  const onSubmit = async (data) => {
    setStatus(null);
    const sig = `prod:${data.email}:${data.phone}:${data.product_category}:${data.model}`;
    if (isDuplicateSubmission(sig)) {
      setStatus({
        type: 'error',
        message: 'A similar product enquiry was just submitted. Please wait 30 seconds.',
      });
      return;
    }

    const referenceCode = generateReferenceCode('CS-PRD');
    const payload = {
      reference_code: referenceCode,
      customer_name: sanitizeText(data.customer_name),
      company: sanitizeText(data.company) || null,
      phone: sanitizeText(data.phone),
      email: sanitizeText(data.email).toLowerCase(),
      product_category: sanitizeText(data.product_category),
      brand: sanitizeText(data.brand) || null,
      model: sanitizeText(data.model) || null,
      quantity: Number(data.quantity) || 1,
      location: sanitizeText(data.location),
      requirements: sanitizeText(data.requirements),
    };

    const res = await submitEnquiryToBackend({
      table: 'product_enquiries',
      payload,
      emailSubject: `Product Enquiry: ${payload.product_category}`,
      formName: 'Product Enquiry Form',
      referenceCode,
    });

    if (res.ok) {
      setStatus({
        type: 'success',
        referenceCode: res.referenceCode,
        emailWarning: res.emailWarning,
        message: 'Your product enquiry is received. We will share pricing and availability soon.',
      });
      reset({
        product_category: defaultCategory,
        brand: defaultBrand,
        model: defaultModel,
        quantity: 1,
      });
    } else {
      setStatus({ type: 'error', message: res.error });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <FormStatusBanner status={status} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Customer Name *</label>
          <input
            type="text"
            placeholder="Full name"
            className={inputClass}
            {...register('customer_name', { required: 'Customer name is required', minLength: { value: 2, message: 'Enter at least 2 characters' } })}
          />
          {errors.customer_name && <p className="text-xs text-rose-600 mt-1">{errors.customer_name.message}</p>}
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
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Product Category *</label>
          <input
            type="text"
            placeholder="e.g., VRF / VRV Systems"
            className={inputClass}
            {...register('product_category', { required: 'Product category is required' })}
          />
          {errors.product_category && <p className="text-xs text-rose-600 mt-1">{errors.product_category.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Preferred Brand</label>
          <input type="text" placeholder="e.g., Daikin, Carrier, Voltas" className={inputClass} {...register('brand')} />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Model / Capacity</label>
          <input type="text" placeholder="e.g., 1.5 Ton or 16 HP" className={inputClass} {...register('model')} />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#152C48] mb-1">Quantity *</label>
          <input
            type="number"
            min={1}
            max={10000}
            className={inputClass}
            {...register('quantity', {
              required: 'Quantity is required',
              min: { value: 1, message: 'Minimum quantity is 1' },
            })}
          />
          {errors.quantity && <p className="text-xs text-rose-600 mt-1">{errors.quantity.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#152C48] mb-1">Delivery / Project Location *</label>
        <input
          type="text"
          placeholder="City / Industrial Area"
          className={inputClass}
          {...register('location', { required: 'Location is required' })}
        />
        {errors.location && <p className="text-xs text-rose-600 mt-1">{errors.location.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#152C48] mb-1">Requirements *</label>
        <textarea
          rows={3}
          placeholder="Specify tonnage, voltage, supply-only vs. supply-and-install..."
          className={inputClass}
          {...register('requirements', {
            required: 'Please describe your requirements',
            minLength: { value: 5, message: 'Enter at least 5 characters' },
          })}
        />
        {errors.requirements && <p className="text-xs text-rose-600 mt-1">{errors.requirements.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#123B73] text-white text-sm font-semibold hover:bg-[#087EB8] disabled:opacity-60 transition cursor-pointer"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <PackageCheck className="w-4 h-4" />}
        <span>{isSubmitting ? 'Submitting Enquiry...' : 'Submit Product Enquiry'}</span>
      </button>
    </form>
  );
}
