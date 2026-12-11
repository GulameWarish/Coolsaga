import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Phone,
  ShieldCheck,
  Sparkles,
  Wind,
  Building2,
  Home,
  Wrench,
  CheckCircle2,
  Calendar,
  Clock,
  MessageCircle,
  SlidersHorizontal,
} from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../../config/company';
import SEO from '../../components/common/SEO';
import SectionHeading from '../../components/common/SectionHeading';
import BeforeAfterSlider from '../../components/common/BeforeAfterSlider';
import ServiceExplorerTabs from '../../components/sections/ServiceExplorerTabs';
import { PRODUCT_CATEGORIES } from '../../data/products';
import { INDUSTRIES } from '../../data/industries';
import { PROJECTS } from '../../data/projects';
import { BLOGS } from '../../data/blogs';

const QUICK_JUMP_PILLS = [
  { label: 'Residential AC', to: '/hvac-solutions/residential-ac' },
  { label: 'VRF / VRV Systems', to: '/hvac-solutions/vrf-vrv' },
  { label: 'Robotic Duct Cleaning', to: '/services/robotic-duct-cleaning' },
  { label: 'Kitchen Exhaust', to: '/services/kitchen-exhaust-cleaning' },
  { label: 'AHU & IAQ Testing', to: '/services/ahu-cleaning' },
];

const DIVISIONS = [
  {
    num: '01',
    title: 'Residential Air Conditioning',
    desc: 'Inverter split ACs, concealed ducted units, and whole-home VRF comfort with clutter-free exteriors.',
    icon: Home,
    to: '/hvac-solutions/residential-ac',
    image: '/assets/hero/hero-vrf-villa.jpg',
    accent: 'border-t-[#28A9D6]',
  },
  {
    num: '02',
    title: 'Commercial HVAC Solutions',
    desc: 'VRF/VRV systems, 4-way cassettes, high-static ductables, chillers, and AHUs for offices, hotels, and hospitals.',
    icon: Building2,
    to: '/hvac-solutions/commercial-ac',
    image: '/assets/hvac/supermarket-ductable.jpg',
    accent: 'border-t-[#087EB8]',
  },
  {
    num: '03',
    title: 'Industrial Duct Cleaning',
    desc: '4WD robotic CCTV duct inspection, HEPA duct cleaning, kitchen exhaust degreasing, pipeline & DG stack cleaning.',
    icon: Sparkles,
    to: '/services/robotic-duct-cleaning',
    image: '/assets/hero/hero-robotic-duct.png',
    accent: 'border-t-[#123B73]',
  },
  {
    num: '04',
    title: 'HVAC Maintenance & IAQ',
    desc: 'Preventive AMCs, AHU sanitization, chilled-water flushing, and calibrated Indoor Air Quality testing.',
    icon: Wind,
    to: '/services/indoor-air-quality',
    image: '/assets/services/iaq-co2-meter.webp',
    accent: 'border-t-emerald-500',
  },
];

const ALL_CORE_SERVICES = [
  { title: 'AC Installation', to: '/hvac-solutions/hvac-installation' },
  { title: 'AC Repair & Maintenance', to: '/hvac-solutions/hvac-maintenance' },
  { title: 'VRF / VRV Solutions', to: '/hvac-solutions/vrf-vrv' },
  { title: 'HVAC Duct Cleaning', to: '/services/normal-duct-cleaning' },
  { title: 'Robotic Duct Cleaning', to: '/services/robotic-duct-cleaning' },
  { title: 'CCTV Inspection', to: '/services/cctv-duct-inspection' },
  { title: 'Kitchen Exhaust Cleaning', to: '/services/kitchen-exhaust-cleaning' },
  { title: 'Pipeline Cleaning', to: '/services/pipeline-cleaning' },
  { title: 'Chilled Water Cleaning', to: '/services/chilled-water-cleaning' },
  { title: 'AHU Cleaning', to: '/services/ahu-cleaning' },
  { title: 'Indoor Air Quality Testing', to: '/services/indoor-air-quality' },
  { title: 'Annual Maintenance Contracts', to: '/services/annual-maintenance' },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site & CCTV Assessment',
    desc: 'Heat-load evaluation for new HVAC or HD robotic CCTV video inspection inside existing air ducts.',
  },
  {
    step: '02',
    title: 'Tailored Engineering Plan',
    desc: 'Right-sized equipment selection or HEPA negative-pressure containment plan with clear scope.',
  },
  {
    step: '03',
    title: 'Disciplined Execution',
    desc: 'Nitrogen-purged copper brazing, vacuum testing, or 4WD robotic rotary brushing & degreasing.',
  },
  {
    step: '04',
    title: 'Visual Proof & AMC Support',
    desc: 'Before/after visual report, commissioning checklist, and scheduled preventive maintenance.',
  },
];

const WHY_COOLSAGA = [
  { title: 'Complete Cooling Solutions', desc: 'Equipment supply, trading, installation, and lifecycle support under one roof.' },
  { title: 'Professional HVAC Services', desc: 'Disciplined engineering execution for split, cassette, ductable, VRF, and chiller systems.' },
  { title: 'Advanced Robotic Inspection', desc: '4WD CCTV crawler cameras provide objective before-and-after duct visibility.' },
  { title: 'Quality-Focused Work', desc: 'Nitrogen-purged brazing, vacuum dehydration, and HEPA-contained cleaning.' },
  { title: 'Residential & Commercial Expertise', desc: 'Tailored solutions from modern villas to multi-story corporate & hospital campuses.' },
  { title: 'Industrial Cleaning Capabilities', desc: 'Kitchen exhaust degreasing, chilled-water flushing, pipeline & DG stack remediation.' },
  { title: 'Energy-Efficient Solutions', desc: 'Inverter VRF technology and clean coils that reduce unnecessary power draw.' },
  { title: 'Responsive Customer Support', desc: 'Direct access to our Moraiya, Ahmedabad engineering desk via phone and WhatsApp.' },
  { title: 'Preventive Maintenance', desc: 'Structured AMC programs designed to prevent peak-summer downtime.' },
];

const SUPPORTED_BRANDS = [
  { name: 'Voltas', img: '/assets/products/voltas-outdoor.jpg' },
  { name: 'Carrier', img: '/assets/products/carrier-outdoor.jpg' },
  { name: 'Daikin / VRF', img: '/assets/products/vrf-outdoor-unit.jpg' },
  { name: 'Mitsubishi Electric', img: '/assets/products/mitsubishi-outdoor.jpg' },
  { name: 'Hitachi', img: '/assets/products/hitachi-outdoor.jpg' },
  { name: 'Haier', img: '/assets/products/haier-outdoor.jpg' },
  { name: 'Trane', img: '/assets/products/trane-outdoor.jpg' },
  { name: 'O General', img: '/assets/products/ogeneral-outdoor.jpg' },
];

export default function HomePage() {
  const featuredBlog = BLOGS.find((b) => b.featured) || BLOGS[0];
  const recentBlogs = BLOGS.filter((b) => b.slug !== featuredBlog.slug).slice(0, 3);

  return (
    <>
      <SEO
        title="Complete HVAC Solutions & Professional Air Duct Cleaning"
        description="CoolSaga delivers complete air conditioning, VRF/VRV HVAC solutions, and professional robotic duct cleaning services across Ahmedabad, Sanand, Moraiya, and Gujarat."
        path="/"
      />

      {/* SECTION 1: ARCHITECTURAL LIGHT-ICE BENTO HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F5F9FC] to-[#DDF4FC] border-b border-slate-200/80">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #123B73 1px, transparent 1px), linear-gradient(to bottom, #123B73 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="cs-container relative py-12 md:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#28A9D6]/40 shadow-xs text-xs font-bold text-[#123B73]">
              <span className="w-2 h-2 rounded-full bg-[#087EB8] animate-pulse" />
              <span>Ahmedabad &bull; Sanand &bull; Moraiya &bull; Gujarat</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.35rem] font-extrabold leading-[1.1] text-[#123B73] tracking-tight">
              Cool Air. <span className="text-[#087EB8]">Clean Ducts.</span> Total Peace of Mind.
            </h1>

            <p className="text-base sm:text-lg font-semibold text-[#152C48]">
              Complete HVAC Solutions and Professional Air Duct Cleaning Services.
            </p>

            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              From advanced air conditioning systems to professional HVAC maintenance and robotic
              duct cleaning, CoolSaga delivers complete cooling and indoor air quality solutions for
              residential, commercial and industrial spaces.
            </p>

            {/* Quick Service Finder Pills */}
            <div className="pt-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-2">
                Quick Service Navigation:
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_JUMP_PILLS.map((pill) => (
                  <Link
                    key={pill.to}
                    to={pill.to}
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#123B73] hover:border-[#087EB8] hover:bg-[#DDF4FC]/50 transition shadow-2xs"
                  >
                    {pill.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#123B73] text-white font-bold text-sm hover:bg-[#087EB8] transition shadow-lg shadow-blue-950/15"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/request-a-quote"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#087EB8] text-white font-bold text-sm hover:bg-[#123B73] transition"
              >
                <span>Request a Free Quote</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white border border-slate-300 text-[#123B73] font-semibold text-sm hover:bg-slate-50 transition"
              >
                <Phone className="w-4 h-4 text-[#087EB8]" />
                <span>Contact Us</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Bento Visual Collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6 grid grid-cols-12 gap-4"
          >
            <div className="col-span-12 sm:col-span-8 rounded-2xl overflow-hidden border border-white shadow-xl bg-white">
              <img
                src="/assets/hero/hero-vrf-villa.jpg"
                alt="Modern residential building with concealed VRF central air conditioning"
                className="w-full h-64 sm:h-80 object-cover"
              />
            </div>

            <div className="col-span-12 sm:col-span-4 flex flex-col gap-4">
              <div className="rounded-2xl overflow-hidden border border-white shadow-lg bg-white flex-1">
                <img
                  src="/assets/hero/hero-robotic-duct.png"
                  alt="4WD Robotic HVAC duct cleaning crawler"
                  className="w-full h-36 sm:h-full object-cover"
                />
              </div>
              <div className="rounded-2xl bg-[#123B73] text-white p-4 shadow-lg">
                <p className="text-xs font-bold uppercase tracking-wider text-[#28A9D6]">
                  Dual Expertise
                </p>
                <p className="text-sm font-bold mt-1 leading-snug">
                  HVAC Supply + Robotic Duct Hygiene
                </p>
              </div>
            </div>

            <div className="col-span-12 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-200/90 p-4 shadow-md flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-[#152C48]">
                <CheckCircle2 className="w-4 h-4 text-[#087EB8]" />
                <span>VRF / Chiller / Split Supply</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-[#152C48]">
                <CheckCircle2 className="w-4 h-4 text-[#087EB8]" />
                <span>CCTV Duct Inspection</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-[#152C48]">
                <CheckCircle2 className="w-4 h-4 text-[#087EB8]" />
                <span>Kitchen Exhaust &amp; IAQ</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: COMPANY INTRO + 4-STEP WORKFLOW */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-[#DDF4FC] text-[#123B73]">
              About CoolSaga
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#152C48] leading-tight">
              Your Complete Partner for Cooling and Clean Air.
            </h2>
            <p className="text-[#64748B] leading-relaxed">
              Headquartered in Moraiya, Sanand, Ahmedabad, CoolSaga combines multi-brand HVAC
              equipment supply and installation with specialized robotic duct cleaning, kitchen
              exhaust degreasing, and Indoor Air Quality testing.
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-2 text-xs font-semibold text-[#152C48]">
              {[
                'HVAC Products & Trading',
                'Residential & Commercial AC',
                'Industrial HVAC & Chillers',
                'Robotic Duct Cleaning',
                'HVAC Maintenance & AMC',
                'Indoor Air Quality Testing',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087EB8] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="pt-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#087EB8] hover:text-[#123B73] transition"
              >
                <span>Read Our Company Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROCESS_STEPS.map((st) => (
              <div
                key={st.step}
                className="rounded-2xl border border-slate-200 bg-[#F5F9FC] p-5 hover:bg-white hover:border-[#28A9D6] hover:shadow-md transition"
              >
                <span className="inline-block text-xs font-extrabold text-[#087EB8] bg-[#DDF4FC] px-2.5 py-1 rounded-md mb-3">
                  STEP {st.step}
                </span>
                <h3 className="font-bold text-[#123B73] text-base">{st.title}</h3>
                <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: BUSINESS DIVISIONS BENTO */}
      <section className="py-16 lg:py-20 bg-[#F5F9FC]">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Business Divisions"
            title="Four Specialized Divisions, One Accountable Partner"
            description="Seamless coordination between air conditioning engineering and internal duct & plant hygiene."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DIVISIONS.map((div) => {
              const Icon = div.icon;
              return (
                <Link
                  key={div.title}
                  to={div.to}
                  className={`group bg-white rounded-2xl border border-slate-200 border-t-4 ${div.accent} overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col`}
                >
                  <div className="h-40 overflow-hidden bg-slate-100 relative">
                    <img
                      src={div.image}
                      alt={div.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-[#123B73]/85 text-white text-[11px] font-bold">
                      {div.num}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="w-9 h-9 rounded-lg bg-[#DDF4FC] text-[#123B73] flex items-center justify-center mb-3">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-[#152C48] group-hover:text-[#087EB8] transition">
                      {div.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#64748B] leading-relaxed flex-1">{div.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#087EB8]">
                      Explore Division <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE SERVICE EXPLORER + ALL 12 CORE SERVICES */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Core Services"
            title="Switch Between Clean-Air & HVAC Engineering Services"
            description="Select a category below to explore our specialized services, or jump directly to any of our 12 core offerings."
          />

          <ServiceExplorerTabs />

          {/* Compact 12-Service Quick Index */}
          <div className="mt-14 pt-10 border-t border-slate-200">
            <p className="text-xs font-bold uppercase tracking-wider text-[#64748B] text-center mb-5">
              All 12 Core Services — Direct Access
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {ALL_CORE_SERVICES.map((srv) => (
                <Link
                  key={srv.title}
                  to={srv.to}
                  className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F5F9FC] text-xs font-semibold text-[#152C48] hover:bg-white hover:border-[#087EB8] hover:text-[#087EB8] transition"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <Wrench className="w-3.5 h-3.5 text-[#087EB8] shrink-0" />
                    <span className="truncate">{srv.title}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-50 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE BEFORE / AFTER COMPARISON */}
      <section className="py-16 lg:py-20 bg-[#DDF4FC]/45 border-y border-[#28A9D6]/20">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white text-[#123B73]">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#087EB8]" />
              Interactive Proof
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#123B73]">
              See the Difference Robotic Duct Cleaning Makes
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              Drag the slider to compare heavily dust-laden HVAC supply ductwork against a
              HEPA-vacuumed, robotically brushed bare-metal finish. Every cleaning project is
              documented with pre- and post-service CCTV visuals.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/services/robotic-duct-cleaning"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#123B73] text-white text-sm font-semibold hover:bg-[#087EB8] transition"
              >
                <span>Explore Robotic Cleaning</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-300 text-[#123B73] text-sm font-semibold hover:bg-slate-50 transition"
              >
                <span>View Case Showcases</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BeforeAfterSlider
              beforeImage="/assets/projects/duct-before.jpg"
              afterImage="/assets/projects/duct-after.jpg"
              beforeLabel="Before: Dust & Debris Buildup"
              afterLabel="After: Bare-Metal Clean Duct"
            />
          </div>
        </div>
      </section>

      {/* SECTION 6: FEATURED PRODUCTS */}
      <section className="py-16 lg:py-20 bg-[#F5F9FC]">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Equipment Catalogue"
            title="HVAC Products We Supply & Commission"
            description="Residential, commercial, and central cooling equipment backed by sizing guidance and installation."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCT_CATEGORIES.slice(0, 9).map((cat) => (
              <Link
                key={cat.slug}
                to={`/product-category/${cat.slug}`}
                className="group bg-white rounded-2xl border border-slate-200 p-4 shadow-xs hover:shadow-lg hover:border-[#28A9D6] transition-all flex items-center gap-4"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-24 h-24 rounded-xl object-cover shrink-0 bg-slate-100 group-hover:scale-105 transition-transform"
                />
                <div className="min-w-0">
                  <h3 className="font-bold text-[#152C48] group-hover:text-[#087EB8] transition truncate">
                    {cat.shortName}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-1 line-clamp-2">{cat.name}</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#087EB8]">
                    View Products <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#123B73] text-white text-sm font-semibold hover:bg-[#087EB8] transition"
            >
              <span>Browse All 12 Product Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY CHOOSE COOLSAGA */}
      <section className="py-16 lg:py-20 bg-[#123B73] text-white">
        <div className="cs-container">
          <SectionHeading
            light
            eyebrow="Why Choose CoolSaga"
            title="Engineering Discipline Meets Clean-Air Accountability"
            description="Practical reliability, transparent inspection reporting, and long-term system efficiency."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_COOLSAGA.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white/8 border border-white/12 p-5 hover:bg-white/12 transition"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <ShieldCheck className="w-5 h-5 text-[#28A9D6] shrink-0" />
                  <h3 className="font-bold text-base">{item.title}</h3>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: INDUSTRIES WE SERVE */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Industries Served"
            title="Tailored Cooling & Air Hygiene Across 12+ Sectors"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.slug}
                to={`/industries/${ind.slug}`}
                className="group relative rounded-2xl overflow-hidden border border-slate-200 h-40 shadow-xs"
              >
                <img
                  src={ind.image}
                  alt={ind.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#123B73]/90 via-[#123B73]/30 to-transparent flex items-end p-4">
                  <span className="text-sm font-bold text-white group-hover:text-[#DDF4FC] transition">
                    {ind.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: FEATURED PROJECTS */}
      <section className="py-16 lg:py-20 bg-[#F5F9FC]">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Technical Showcases"
            title="Featured HVAC & Duct Hygiene Showcases"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.slice(0, 3).map((proj) => (
              <div
                key={proj.slug}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col"
              >
                <img
                  src={proj.image}
                  alt={proj.name}
                  loading="lazy"
                  className="w-full h-52 object-cover"
                />
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#087EB8] mb-2">
                    <span>{proj.category}</span>
                    <span className="text-[#64748B]">{proj.industry}</span>
                  </div>
                  <h3 className="font-bold text-lg text-[#152C48]">{proj.name}</h3>
                  <p className="mt-2 text-sm text-[#64748B] leading-relaxed flex-1">{proj.shortDesc}</p>
                  <Link
                    to={`/projects/${proj.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#123B73] hover:text-[#087EB8]"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: HVAC BRANDS */}
      <section className="py-14 bg-white border-y border-slate-200/80">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Multi-Brand Supply"
            title="Leading HVAC Brands We Supply & Service"
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {SUPPORTED_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="rounded-xl border border-slate-200 bg-[#F5F9FC] p-3 text-center flex flex-col items-center justify-center gap-2 hover:border-[#28A9D6] transition"
              >
                <img
                  src={brand.img}
                  alt={`${brand.name} HVAC equipment`}
                  loading="lazy"
                  className="w-16 h-12 object-cover rounded-md"
                />
                <span className="text-xs font-bold text-[#152C48]">{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: LATEST BLOGS */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Knowledge Hub"
            title="Latest HVAC & Indoor Air Quality Insights"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Link
              to={`/blog/${featuredBlog.slug}`}
              className="lg:col-span-6 group rounded-2xl border border-slate-200 overflow-hidden bg-[#F5F9FC] flex flex-col"
            >
              <img
                src={featuredBlog.image}
                alt={featuredBlog.title}
                loading="lazy"
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-3 text-xs text-[#087EB8] font-semibold mb-2">
                  <span>{featuredBlog.category}</span>
                  <span>&bull;</span>
                  <span className="inline-flex items-center gap-1 text-[#64748B]">
                    <Calendar className="w-3.5 h-3.5" /> {featuredBlog.date}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#152C48] group-hover:text-[#087EB8] transition">
                  {featuredBlog.title}
                </h3>
                <p className="mt-2 text-sm text-[#64748B] leading-relaxed flex-1">
                  {featuredBlog.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#123B73]">
                  Read Featured Article <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            <div className="lg:col-span-6 space-y-4">
              {recentBlogs.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="group flex flex-col sm:flex-row gap-4 rounded-xl border border-slate-200 p-4 hover:border-[#087EB8] hover:shadow-sm transition bg-white"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full sm:w-36 h-28 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#087EB8] font-semibold">
                      <span>{post.category}</span>
                      <span className="text-[#64748B] font-normal inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.readingTime}
                      </span>
                    </div>
                    <h3 className="mt-1 font-bold text-[#152C48] group-hover:text-[#087EB8] line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#64748B] line-clamp-2">{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: FINAL CTA */}
      <section className="py-16 bg-gradient-to-r from-[#123B73] to-[#087EB8] text-white">
        <div className="cs-container flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
              Ready for Better Cooling and Cleaner Air?
            </h2>
            <p className="mt-2 text-slate-200">
              Speak with CoolSaga for equipment supply, VRF installation, AMC, or robotic duct cleaning.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <Link
              to="/request-a-quote"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#123B73] font-bold text-sm hover:bg-[#DDF4FC] transition shadow-md"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-bold text-sm hover:bg-[#1ebe5d] transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Talk to Our Experts</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
