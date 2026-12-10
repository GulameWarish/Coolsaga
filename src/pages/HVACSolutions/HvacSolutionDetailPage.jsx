import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, ArrowRight, HelpCircle, Phone } from 'lucide-react';
import SEO from '../../components/common/SEO';
import { HVAC_SOLUTIONS } from '../../data/hvacSolutions';
import HvacInstallationEnquiryForm from '../../components/forms/HvacInstallationEnquiryForm';
import { COMPANY } from '../../config/company';
import NotFoundPage from '../NotFoundPage';

export default function HvacSolutionDetailPage() {
  const { slug } = useParams();
  const solution = HVAC_SOLUTIONS.find((s) => s.slug === slug);

  if (!solution) {
    return <NotFoundPage />;
  }

  const related = HVAC_SOLUTIONS.filter((s) => s.slug !== slug).slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: solution.title,
    description: solution.shortDesc,
    provider: { '@type': 'Organization', name: COMPANY.name, url: COMPANY.website },
    areaServed: COMPANY.serviceAreas,
  };

  return (
    <>
      <SEO
        title={solution.title}
        description={solution.shortDesc}
        path={`/hvac-solutions/${solution.slug}`}
        image={solution.heroImage}
        schema={schema}
      />

      {/* Hero */}
      <section className="bg-[#123B73] text-white py-14 lg:py-20">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs text-[#DDF4FC] font-medium flex items-center gap-2">
              <Link to="/" className="hover:underline">Home</Link>
              <span>/</span>
              <Link to="/hvac-solutions" className="hover:underline">HVAC Solutions</Link>
              <span>/</span>
              <span>{solution.title}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">{solution.title}</h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">{solution.shortDesc}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#hvac-enquiry"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#28A9D6] text-[#123B73] font-bold text-sm hover:bg-[#DDF4FC] transition"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`tel:${COMPANY.phones.primaryRaw}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition"
              >
                <Phone className="w-4 h-4" />
                <span>{COMPANY.phones.primary}</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={solution.heroImage}
              alt={solution.imageAlt}
              className="rounded-2xl shadow-xl border border-white/15 w-full h-64 sm:h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-[#152C48] mb-3">Solution Overview</h2>
              <p className="text-[#64748B] leading-relaxed">{solution.overview}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#F5F9FC] border border-slate-200 p-6">
                <h3 className="font-bold text-[#123B73] mb-3">Key Features</h3>
                <ul className="space-y-2.5">
                  {solution.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-[#152C48]">
                      <CheckCircle2 className="w-4 h-4 text-[#087EB8] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-[#F5F9FC] border border-slate-200 p-6">
                <h3 className="font-bold text-[#123B73] mb-3">Key Benefits</h3>
                <ul className="space-y-2.5">
                  {solution.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-[#152C48]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#152C48] mb-3">Applications</h3>
              <div className="flex flex-wrap gap-2.5">
                {solution.applications.map((app) => (
                  <span
                    key={app}
                    className="px-3.5 py-1.5 rounded-full bg-[#DDF4FC] text-[#123B73] text-xs font-semibold"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>

            {/* FAQs */}
            {solution.faqs?.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-[#152C48] mb-4">Frequently Asked Questions</h3>
                <div className="space-y-3">
                  {solution.faqs.map((faq) => (
                    <div key={faq.q} className="rounded-xl border border-slate-200 p-4 bg-[#F5F9FC]">
                      <p className="font-semibold text-sm text-[#152C48] flex items-start gap-2">
                        <HelpCircle className="w-4 h-4 text-[#087EB8] shrink-0 mt-0.5" />
                        <span>{faq.q}</span>
                      </p>
                      <p className="mt-1.5 text-sm text-[#64748B] pl-6">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Enquiry Sidebar */}
          <div className="lg:col-span-5" id="hvac-enquiry">
            <div className="sticky top-28 rounded-2xl border border-slate-200 bg-[#F5F9FC] p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#123B73]">Request a Quote for {solution.title}</h2>
              <p className="text-xs text-[#64748B] mt-1 mb-5">
                Share your property details and our HVAC engineering desk will respond promptly.
              </p>
              <HvacInstallationEnquiryForm defaultSystem={solution.title} />
            </div>
          </div>
        </div>
      </section>

      {/* Related Solutions */}
      <section className="py-14 bg-[#F5F9FC] border-t border-slate-200">
        <div className="cs-container">
          <h2 className="text-2xl font-bold text-[#152C48] mb-6">Related HVAC Solutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/hvac-solutions/${rel.slug}`}
                className="bg-white rounded-xl border border-slate-200 p-5 hover:border-[#087EB8] transition"
              >
                <h3 className="font-bold text-[#152C48]">{rel.title}</h3>
                <p className="mt-1.5 text-xs text-[#64748B] line-clamp-2">{rel.shortDesc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#087EB8]">
                  View Solution <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
