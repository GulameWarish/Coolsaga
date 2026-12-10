import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import SEO from '../../components/common/SEO';
import { INDUSTRIES } from '../../data/industries';
import QuoteRequestForm from '../../components/forms/QuoteRequestForm';
import NotFoundPage from '../NotFoundPage';

export default function IndustryDetailPage() {
  const { slug } = useParams();
  const industry = INDUSTRIES.find((i) => i.slug === slug);

  if (!industry) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SEO
        title={industry.name}
        description={industry.shortDesc}
        path={`/industries/${industry.slug}`}
        image={industry.image}
      />

      <section className="bg-[#123B73] text-white py-14 lg:py-20">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs text-[#DDF4FC] font-medium flex items-center gap-2">
              <Link to="/" className="hover:underline">Home</Link>
              <span>/</span>
              <Link to="/industries" className="hover:underline">Industries</Link>
              <span>/</span>
              <span>{industry.name}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">{industry.name}</h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">{industry.shortDesc}</p>
          </div>
          <div className="lg:col-span-5">
            <img
              src={industry.image}
              alt={industry.name}
              className="rounded-2xl shadow-xl border border-white/15 w-full h-64 sm:h-72 object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-[#152C48] mb-2">Cooling &amp; Air Quality Requirements</h2>
              <p className="text-[#64748B] leading-relaxed">{industry.requirements}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#F5F9FC] border border-slate-200 p-6">
                <h3 className="font-bold text-[#123B73] mb-3">Recommended HVAC Solutions</h3>
                <ul className="space-y-2.5">
                  {industry.hvacSolutions.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-[#152C48]">
                      <CheckCircle2 className="w-4 h-4 text-[#087EB8] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-[#F5F9FC] border border-slate-200 p-6">
                <h3 className="font-bold text-[#123B73] mb-3">Cleaning &amp; Hygiene Services</h3>
                <ul className="space-y-2.5">
                  {industry.cleaningServices.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm text-[#152C48]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#152C48] mb-3">Key Operational Benefits</h3>
              <div className="flex flex-wrap gap-2.5">
                {industry.benefits.map((b) => (
                  <span key={b} className="px-3.5 py-1.5 rounded-full bg-[#DDF4FC] text-[#123B73] text-xs font-semibold">
                    {b}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#087EB8] hover:underline"
              >
                <span>Explore all HVAC &amp; duct cleaning services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-[#F5F9FC] p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#123B73]">Request an Industry Consultation</h2>
              <p className="text-xs text-[#64748B] mt-1 mb-5">
                Tell us about your facility and our team will prepare a tailored cooling or duct-cleaning plan.
              </p>
              <QuoteRequestForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
