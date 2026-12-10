import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../../components/common/SEO';
import SectionHeading from '../../components/common/SectionHeading';
import { SERVICES } from '../../data/services';

export default function ServicesIndexPage() {
  return (
    <>
      <SEO
        title="Duct Cleaning & HVAC Services"
        description="Professional robotic duct cleaning, CCTV duct inspection, commercial kitchen exhaust cleaning, chilled water flushing, AHU cleaning, DG stack cleaning, and IAQ testing."
        path="/services"
      />
      <section className="bg-[#123B73] text-white py-14 lg:py-16">
        <div className="cs-container max-w-3xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white/15 text-[#DDF4FC] mb-3">
            Clean Ducts &amp; Industrial Hygiene
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            Specialized Duct Cleaning, Inspection &amp; Maintenance Services
          </h1>
          <p className="mt-3 text-slate-200 text-base sm:text-lg">
            Robotic CCTV inspection, HEPA-contained air duct cleaning, kitchen exhaust degreasing,
            and central HVAC plant hygiene for residential, commercial, and industrial spaces.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F9FC]">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Service Directory"
            title="Choose a Specialized Cleaning or Maintenance Service"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((srv) => (
              <Link
                key={srv.slug}
                to={`/services/${srv.slug}`}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col"
              >
                <img
                  src={srv.heroImage}
                  alt={srv.imageAlt}
                  loading="lazy"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="text-xl font-bold text-[#152C48] group-hover:text-[#087EB8] transition">
                    {srv.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#64748B] leading-relaxed flex-1">
                    {srv.shortDesc}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#123B73]">
                    View Service Details <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
