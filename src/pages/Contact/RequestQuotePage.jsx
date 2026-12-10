import { useState } from 'react';
import SEO from '../../components/common/SEO';
import QuoteRequestForm from '../../components/forms/QuoteRequestForm';
import DuctCleaningEnquiryForm from '../../components/forms/DuctCleaningEnquiryForm';
import HvacInstallationEnquiryForm from '../../components/forms/HvacInstallationEnquiryForm';
import ProductEnquiryForm from '../../components/forms/ProductEnquiryForm';

const TABS = [
  { id: 'quote', label: 'General Quote' },
  { id: 'duct', label: 'Duct Cleaning' },
  { id: 'hvac', label: 'HVAC Installation' },
  { id: 'product', label: 'Product Enquiry' },
];

export default function RequestQuotePage() {
  const [tab, setTab] = useState('quote');

  return (
    <>
      <SEO
        title="Request a Free Quote"
        description="Request a quotation from CoolSaga for VRF/VRV systems, residential or commercial AC installation, HVAC products, or robotic duct cleaning."
        path="/request-a-quote"
      />

      <section className="bg-[#123B73] text-white py-14">
        <div className="cs-container max-w-3xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white/15 text-[#DDF4FC] mb-3">
            Fast Estimation
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            Request a Free Quote
          </h1>
          <p className="mt-3 text-slate-200 text-base sm:text-lg">
            Select the enquiry type that matches your requirement and receive a tailored technical
            and commercial proposal.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#F5F9FC]">
        <div className="cs-container max-w-4xl">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-6">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                    tab === t.id
                      ? 'bg-[#123B73] text-white'
                      : 'bg-[#F5F9FC] text-[#152C48] hover:bg-slate-100'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {tab === 'quote' && <QuoteRequestForm />}
            {tab === 'duct' && <DuctCleaningEnquiryForm />}
            {tab === 'hvac' && <HvacInstallationEnquiryForm />}
            {tab === 'product' && <ProductEnquiryForm />}
          </div>
        </div>
      </section>
    </>
  );
}
