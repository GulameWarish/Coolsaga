import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, AlertTriangle, HelpCircle, ArrowRight, MessageCircle } from 'lucide-react';
import SEO from '../../components/common/SEO';
import { SERVICES } from '../../data/services';
import DuctCleaningEnquiryForm from '../../components/forms/DuctCleaningEnquiryForm';
import { buildWhatsAppUrl, COMPANY } from '../../config/company';
import NotFoundPage from '../NotFoundPage';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const related = SERVICES.filter((s) => s.slug !== slug).slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.shortDesc,
    provider: { '@type': 'Organization', name: COMPANY.name, url: COMPANY.website },
    areaServed: COMPANY.serviceAreas,
  };

  return (
    <>
      <SEO
        title={service.title}
        description={service.shortDesc}
        path={`/services/${service.slug}`}
        image={service.heroImage}
        schema={schema}
      />

      {/* Hero */}
      <section className="bg-[#123B73] text-white py-14 lg:py-20">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs text-[#DDF4FC] font-medium flex items-center gap-2">
              <Link to="/" className="hover:underline">Home</Link>
              <span>/</span>
              <Link to="/services" className="hover:underline">Services</Link>
              <span>/</span>
              <span>{service.title}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">{service.title}</h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">{service.shortDesc}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#service-enquiry"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#28A9D6] text-[#123B73] font-bold text-sm hover:bg-[#DDF4FC] transition"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl(`Hello CoolSaga, I would like to book ${service.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1ebe5d] transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={service.heroImage}
              alt={service.imageAlt}
              className="rounded-2xl shadow-xl border border-white/15 w-full h-64 sm:h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-10">
            {/* Problems Addressed */}
            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-6">
              <h2 className="text-xl font-bold text-[#152C48] mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <span>Problems Addressed</span>
              </h2>
              <ul className="space-y-2.5">
                {service.problems.map((prob) => (
                  <li key={prob} className="text-sm text-[#152C48] flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2 shrink-0" />
                    <span>{prob}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Methodology */}
            <div>
              <h2 className="text-2xl font-bold text-[#152C48] mb-4">Our Step-by-Step Methodology</h2>
              <div className="space-y-3">
                {service.methodology.map((step, idx) => (
                  <div
                    key={step}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F5F9FC] p-4"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#123B73] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-sm text-[#152C48] leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Proof */}
            {service.beforeAfterImage && (
              <div>
                <h2 className="text-xl font-bold text-[#152C48] mb-3">Visual Inspection &amp; Results</h2>
                <img
                  src={service.beforeAfterImage}
                  alt={`${service.title} visual result`}
                  loading="lazy"
                  className="rounded-2xl border border-slate-200 shadow-sm w-full object-cover"
                />
              </div>
            )}

            {/* Benefits & Applications */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#F5F9FC] border border-slate-200 p-6">
                <h3 className="font-bold text-[#123B73] mb-3">Key Benefits</h3>
                <ul className="space-y-2.5">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-[#152C48]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-[#F5F9FC] border border-slate-200 p-6">
                <h3 className="font-bold text-[#123B73] mb-3">Target Applications</h3>
                <div className="flex flex-wrap gap-2">
                  {service.applications.map((app) => (
                    <span
                      key={app}
                      className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[#123B73] text-xs font-semibold"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* FAQs */}
            {service.faqs?.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-[#152C48] mb-4">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {service.faqs.map((faq) => (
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
          <div className="lg:col-span-5" id="service-enquiry">
            <div className="sticky top-28 rounded-2xl border border-slate-200 bg-[#F5F9FC] p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#123B73]">Book {service.title}</h2>
              <p className="text-xs text-[#64748B] mt-1 mb-5">
                Provide your site details and optional layout/photo to receive a tailored quotation.
              </p>
              <DuctCleaningEnquiryForm defaultCleaningType={service.title} />
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-14 bg-[#F5F9FC] border-t border-slate-200">
        <div className="cs-container">
          <h2 className="text-2xl font-bold text-[#152C48] mb-6">Related Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="bg-white rounded-xl border border-slate-200 p-5 hover:border-[#087EB8] transition"
              >
                <h3 className="font-bold text-[#152C48]">{rel.title}</h3>
                <p className="mt-1.5 text-xs text-[#64748B] line-clamp-2">{rel.shortDesc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#087EB8]">
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
