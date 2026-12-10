import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../../components/common/SEO';
import SectionHeading from '../../components/common/SectionHeading';
import { HVAC_SOLUTIONS } from '../../data/hvacSolutions';

export default function HvacSolutionsIndexPage() {
  return (
    <>
      <SEO
        title="HVAC Solutions"
        description="Explore CoolSaga residential AC, commercial HVAC, VRF/VRV systems, central air conditioning, chillers, AHUs, ventilation, installation, and maintenance solutions."
        path="/hvac-solutions"
      />
      <section className="bg-[#123B73] text-white py-14 lg:py-16">
        <div className="cs-container max-w-3xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white/15 text-[#DDF4FC] mb-3">
            HVAC Engineering
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            Complete HVAC &amp; Air Conditioning Solutions
          </h1>
          <p className="mt-3 text-slate-200 text-base sm:text-lg">
            From single-room inverter split systems to multi-zone VRF networks and central chiller
            plants, CoolSaga supplies, installs, and maintains reliable cooling infrastructure.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F9FC]">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Solutions Portfolio"
            title="Choose the Right Cooling Architecture"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HVAC_SOLUTIONS.map((sol) => (
              <Link
                key={sol.slug}
                to={`/hvac-solutions/${sol.slug}`}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col"
              >
                <img
                  src={sol.heroImage}
                  alt={sol.imageAlt}
                  loading="lazy"
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="text-xl font-bold text-[#152C48] group-hover:text-[#087EB8] transition">
                    {sol.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#64748B] leading-relaxed flex-1">
                    {sol.shortDesc}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#123B73]">
                    Explore Solution <ArrowRight className="w-4 h-4" />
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
