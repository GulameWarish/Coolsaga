import SEO from '../../components/common/SEO';
import { COMPANY } from '../../config/company';

export default function PrivacyPolicyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Privacy Policy for CoolSaga (coolsaga.in) regarding enquiry submissions and customer contact details."
        path="/privacy-policy"
      />
      <section className="py-14 bg-white">
        <div className="cs-container max-w-3xl space-y-6">
          <h1 className="text-3xl font-extrabold text-[#123B73]">Privacy Policy</h1>
          <p className="text-sm text-[#64748B]">
            {COMPANY.name} ({COMPANY.website}) respects your privacy and is committed to protecting
            the contact and project information you share through our website forms.
          </p>
          <div className="space-y-4 text-sm text-[#152C48] leading-relaxed">
            <h2 className="text-lg font-bold text-[#123B73]">1. Information We Collect</h2>
            <p className="text-[#64748B]">
              When you submit a contact message, quote request, product enquiry, or service enquiry,
              we collect your name, company name (if provided), phone number, email address,
              location, and project details.
            </p>
            <h2 className="text-lg font-bold text-[#123B73]">2. How We Use Your Information</h2>
            <p className="text-[#64748B]">
              Submitted details are used solely to respond to your HVAC or duct cleaning enquiries,
              prepare quotations, and coordinate site inspections. We do not sell or rent customer
              records to third parties.
            </p>
            <h2 className="text-lg font-bold text-[#123B73]">3. Data Storage &amp; Security</h2>
            <p className="text-[#64748B]">
              Enquiries are stored securely in our database with strict access controls preventing
              public reading of customer submissions.
            </p>
            <h2 className="text-lg font-bold text-[#123B73]">4. Contact for Privacy Requests</h2>
            <p className="text-[#64748B]">
              To request correction or deletion of your enquiry records, email us at{' '}
              <a href={`mailto:${COMPANY.email}`} className="text-[#087EB8] underline">
                {COMPANY.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
