import SEO from '../../components/common/SEO';
import { COMPANY } from '../../config/company';

export default function TermsPage() {
  return (
    <>
      <SEO
        title="Terms and Conditions"
        description="Terms and Conditions governing use of the CoolSaga website (coolsaga.in) and quotation enquiries."
        path="/terms-and-conditions"
      />
      <section className="py-14 bg-white">
        <div className="cs-container max-w-3xl space-y-6">
          <h1 className="text-3xl font-extrabold text-[#123B73]">Terms &amp; Conditions</h1>
          <p className="text-sm text-[#64748B]">
            Welcome to {COMPANY.name} ({COMPANY.website}). By accessing this website, you agree to
            the following terms.
          </p>
          <div className="space-y-4 text-sm text-[#152C48] leading-relaxed">
            <h2 className="text-lg font-bold text-[#123B73]">1. Website Purpose</h2>
            <p className="text-[#64748B]">
              This website provides corporate information, HVAC product discovery, and service
              enquiry channels. Product specifications and service scopes are finalized via formal
              written quotations after site evaluation.
            </p>
            <h2 className="text-lg font-bold text-[#123B73]">2. Quotations &amp; Site Inspection</h2>
            <p className="text-[#64748B]">
              Submitting an online enquiry or quote request does not constitute a binding contract
              until a formal commercial proposal is issued and accepted.
            </p>
            <h2 className="text-lg font-bold text-[#123B73]">3. Jurisdiction</h2>
            <p className="text-[#64748B]">
              These terms are governed by the laws of India, with jurisdiction in Ahmedabad,
              Gujarat.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
