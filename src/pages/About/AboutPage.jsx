import { Link } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, Wind, Wrench, ArrowRight } from 'lucide-react';
import SEO from '../../components/common/SEO';
import SectionHeading from '../../components/common/SectionHeading';
import { COMPANY } from '../../config/company';

const ACTIVITIES = [
  'HVAC Product Sales & Equipment Supply',
  'Trading, Importing, Exporting & Distribution',
  'Residential Air Conditioning Solutions',
  'Commercial & Industrial HVAC Solutions',
  'HVAC Installation, Repair & Maintenance',
  'Robotic CCTV Duct Inspection & Cleaning',
  'Commercial Kitchen Exhaust Cleaning',
  'Pipeline & Chilled Water System Cleaning',
  'AHU Cleaning & Indoor Air Quality Services',
  'Technical Consultancy & Preventive AMCs',
];

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about CoolSaga—your complete partner for air conditioning equipment supply, VRF HVAC engineering, preventive maintenance, and robotic duct cleaning."
        path="/about"
      />

      {/* Hero */}
      <section className="bg-[#123B73] text-white py-14 lg:py-20">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white/15 text-[#DDF4FC]">
              About CoolSaga
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
              Complete Cooling &amp; Clean-Air Solutions Under One Roof
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              {COMPANY.tagline} Based in Moraiya, Sanand, Ahmedabad, CoolSaga serves residential,
              commercial, and industrial clients with end-to-end HVAC supply, installation,
              maintenance, and professional duct cleaning.
            </p>
          </div>
          <div className="lg:col-span-5">
            <img
              src="/assets/hvac/outdoor-cantilever-row.jpg"
              alt="Commercial HVAC outdoor units installed on cantilever rack"
              className="rounded-2xl shadow-xl border border-white/15 w-full h-64 sm:h-72 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Who We Are, Vision & Mission */}
      <section className="py-16 bg-white">
        <div className="cs-container space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-200 p-6 bg-[#F5F9FC]">
              <h2 className="text-xl font-bold text-[#123B73] mb-3">Who We Are</h2>
              <p className="text-sm text-[#64748B] leading-relaxed">
                CoolSaga is an independent HVAC solutions, equipment trading, and indoor air quality
                services company. We combine reliable air conditioning engineering with specialized
                robotic duct cleaning and industrial system hygiene.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-6 bg-[#F5F9FC]">
              <h2 className="text-xl font-bold text-[#123B73] mb-3">Our Vision</h2>
              <p className="text-sm text-[#64748B] leading-relaxed">
                To set a dependable benchmark for energy-efficient cooling and verifiable indoor air
                hygiene across homes, hospitals, hospitality venues, offices, and industrial campuses.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-6 bg-[#F5F9FC]">
              <h2 className="text-xl font-bold text-[#123B73] mb-3">Our Mission</h2>
              <p className="text-sm text-[#64748B] leading-relaxed">
                To deliver genuine HVAC equipment, disciplined installation, proactive maintenance, and
                transparent CCTV-verified duct cleaning—giving every client total peace of mind.
              </p>
            </div>
          </div>

          {/* Business Activities */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#152C48]">
                Our Core Business Activities
              </h2>
              <p className="text-sm text-[#64748B] leading-relaxed">
                CoolSaga operates across the complete lifecycle of air conditioning and air-handling
                systems—from equipment sourcing and distribution to field commissioning and deep
                internal cleaning.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {ACTIVITIES.map((act) => (
                  <div key={act} className="flex items-start gap-2 text-sm text-[#152C48]">
                    <CheckCircle2 className="w-4 h-4 text-[#087EB8] shrink-0 mt-0.5" />
                    <span>{act}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <img
                src="/assets/hero/hero-robotic-duct.webp"
                alt="Robotic duct cleaning crawler and internal HVAC hygiene operations"
                loading="lazy"
                className="rounded-2xl shadow-md border border-slate-200 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 bg-[#F5F9FC]">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Capabilities"
            title="HVAC Expertise, Air Quality & Safety Approach"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <Wrench className="w-8 h-8 text-[#087EB8] mb-3" />
              <h3 className="text-lg font-bold text-[#152C48]">HVAC Engineering &amp; Supply</h3>
              <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                Selection, supply, and commissioning of Split, Cassette, Ductable, Tower, VRF/VRV,
                Chiller, AHU, and FCU systems with nitrogen-purged piping and pressure testing.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <Wind className="w-8 h-8 text-[#087EB8] mb-3" />
              <h3 className="text-lg font-bold text-[#152C48]">Air Quality &amp; Industrial Hygiene</h3>
              <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                Robotic duct cleaning, kitchen exhaust degreasing, chilled-water loop flushing, AHU
                coil sanitization, DG stack cleaning, and calibrated IAQ evaluation.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <ShieldCheck className="w-8 h-8 text-[#087EB8] mb-3" />
              <h3 className="text-lg font-bold text-[#152C48]">Quality &amp; Safety Approach</h3>
              <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                HEPA negative-pressure containment during duct cleaning, lockout-tagout AHU isolation,
                and transparent before/after visual inspection reporting.
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/request-a-quote"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#123B73] text-white text-sm font-semibold hover:bg-[#087EB8] transition"
            >
              <span>Discuss Your Requirement</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
