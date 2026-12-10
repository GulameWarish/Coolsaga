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
} from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../../config/company';
import SEO from '../../components/common/SEO';
import SectionHeading from '../../components/common/SectionHeading';
import { SERVICES } from '../../data/services';
import { PRODUCT_CATEGORIES } from '../../data/products';
import { INDUSTRIES } from '../../data/industries';
import { PROJECTS } from '../../data/projects';
import { BLOGS } from '../../data/blogs';

const DIVISIONS = [
  {
    title: 'Residential Air Conditioning',
    desc: 'Inverter split ACs, concealed ducted units, and whole-home VRF comfort with clutter-free exteriors.',
    icon: Home,
    to: '/hvac-solutions/residential-ac',
    image: '/assets/hero/hero-vrf-villa.jpg',
  },
  {
    title: 'Commercial HVAC Solutions',
    desc: 'VRF/VRV systems, 4-way cassettes, high-static ductables, chillers, and AHUs for offices, hotels, and hospitals.',
    icon: Building2,
    to: '/hvac-solutions/commercial-ac',
    image: '/assets/hvac/supermarket-ductable.jpg',
  },
  {
    title: 'Industrial Duct Cleaning',
    desc: '4WD robotic CCTV duct inspection, HEPA duct cleaning, kitchen exhaust degreasing, pipeline & DG stack cleaning.',
    icon: Sparkles,
    to: '/services/robotic-duct-cleaning',
    image: '/assets/hero/hero-robotic-duct.png',
  },
  {
    title: 'HVAC Maintenance & IAQ',
    desc: 'Preventive AMCs, AHU sanitization, chilled-water flushing, and calibrated Indoor Air Quality testing.',
    icon: Wind,
    to: '/services/indoor-air-quality',
    image: '/assets/services/iaq-co2-meter.webp',
  },
];

const CORE_SERVICE_CARDS = [
  { title: 'AC Installation', to: '/hvac-solutions/hvac-installation', desc: 'Precision rigging, nitrogen-brazed copper piping & commissioning.' },
  { title: 'AC Repair & Maintenance', to: '/hvac-solutions/hvac-maintenance', desc: 'Fault diagnostics, PCB & compressor servicing, and coil care.' },
  { title: 'VRF / VRV Solutions', to: '/hvac-solutions/vrf-vrv', desc: 'Multi-zone inverter central cooling for villas & commercial buildings.' },
  { title: 'HVAC Duct Cleaning', to: '/services/normal-duct-cleaning', desc: 'Mechanical brushing & HEPA vacuuming for residential and commercial ducts.' },
  { title: 'Robotic Duct Cleaning', to: '/services/robotic-duct-cleaning', desc: 'Automated 4WD robotic crawlers for deep, non-invasive duct cleaning.' },
  { title: 'CCTV Inspection', to: '/services/cctv-duct-inspection', desc: 'HD internal duct video inspection with before/after reporting.' },
  { title: 'Kitchen Exhaust Cleaning', to: '/services/kitchen-exhaust-cleaning', desc: 'Hood, filter, fan & duct degreasing guided by NFPA 96 practices.' },
  { title: 'Pipeline Cleaning', to: '/services/pipeline-cleaning', desc: 'Internal CCTV inspection and hydro/mechanical scale removal.' },
  { title: 'Chilled Water Cleaning', to: '/services/chilled-water-cleaning', desc: 'Chilled water loop flushing, sludge removal & condenser tube care.' },
  { title: 'AHU Cleaning', to: '/services/ahu-cleaning', desc: 'Coil washing, blower cleaning, drain pan & chamber disinfection.' },
  { title: 'Indoor Air Quality Testing', to: '/services/indoor-air-quality', desc: 'Calibrated CO2, PM2.5, PM10, temperature & humidity assessment.' },
  { title: 'Annual Maintenance Contracts', to: '/services/annual-maintenance', desc: 'Scheduled preventive HVAC & air-hygiene plans with priority support.' },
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

      {/* SECTION 1: HERO BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#123B73] via-[#0e4d8a] to-[#087EB8] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(40,169,214,0.25),transparent_55%)] pointer-events-none" />
        <div className="cs-container relative py-14 md:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 border border-white/20 text-xs font-semibold tracking-wider uppercase text-[#DDF4FC]">
              <Wind className="w-3.5 h-3.5 text-[#28A9D6]" />
              Ahmedabad &bull; Sanand &bull; Gujarat &amp; Pan-India Support
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] font-extrabold leading-[1.12] tracking-tight">
              {COMPANY.tagline}
            </h1>
            <p className="text-lg sm:text-xl font-semibold text-[#DDF4FC]">
              Complete HVAC Solutions and Professional Air Duct Cleaning Services.
            </p>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              From advanced air conditioning systems to professional HVAC maintenance and robotic duct
              cleaning, CoolSaga delivers complete cooling and indoor air quality solutions for
              residential, commercial and industrial spaces.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#28A9D6] text-[#123B73] font-bold text-sm hover:bg-[#DDF4FC] transition shadow-lg shadow-sky-950/20"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/request-a-quote"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#123B73] font-bold text-sm hover:bg-[#F5F9FC] transition"
              >
                <span>Request a Free Quote</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/35 text-white font-semibold text-sm hover:bg-white/10 transition"
              >
                <Phone className="w-4 h-4" />
                <span>Contact Us</span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            <div className="rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#0d2c57]">
              <img
                src="/assets/hero/hero-vrf-villa.jpg"
                alt="Modern building with CoolSaga VRF central air conditioning"
                className="w-full h-72 sm:h-96 object-cover"
              />
            </div>
            <div className="hidden sm:flex items-center gap-3 bg-white text-[#152C48] rounded-xl p-3 shadow-xl border border-slate-100 absolute -bottom-5 -left-5 max-w-xs">
              <img
                src="/assets/hero/hero-robotic-duct.png"
                alt="Robotic duct cleaning crawler"
                className="w-16 h-14 rounded-lg object-cover shrink-0"
              />
              <div>
                <p className="text-xs font-bold text-[#123B73]">Robotic Duct &amp; CCTV</p>
                <p className="text-[11px] text-[#64748B] leading-snug">
                  Deep internal duct inspection &amp; HEPA extraction
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: COMPANY INTRODUCTION */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-[#DDF4FC] text-[#123B73]">
              Welcome to CoolSaga
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#152C48]">
              Your Complete Partner for Cooling and Clean Air.
            </h2>
            <p className="text-[#64748B] leading-relaxed">
              Headquartered in Moraiya, Sanand, Ahmedabad, CoolSaga is a dedicated HVAC solutions,
              equipment supply, and indoor air hygiene company. We bridge the gap between high-efficiency
              air conditioning and clean, contaminant-free air distribution.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {[
                'HVAC Products & Equipment Supply',
                'Residential Air Conditioning',
                'Commercial HVAC Engineering',
                'Industrial HVAC & Ventilation',
                'Robotic Duct Cleaning & CCTV',
                'Preventive HVAC Maintenance',
                'Indoor Air Quality (IAQ) Services',
                'Technical Consultancy & AMC',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm font-medium text-[#152C48]">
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
                <span>Learn more about CoolSaga</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="/assets/hvac/in-ceiling-cassette.jpg"
              alt="Commercial 4-way cassette AC installation"
              loading="lazy"
              className="rounded-2xl object-cover h-52 sm:h-64 w-full shadow-sm"
            />
            <img
              src="/assets/duct-cleaning/hvac-clean-galvanized.webp"
              alt="Clean galvanized HVAC air duct interior"
              loading="lazy"
              className="rounded-2xl object-cover h-52 sm:h-64 w-full shadow-sm mt-6"
            />
          </div>
        </div>
      </section>

      {/* SECTION 3: BUSINESS DIVISIONS */}
      <section className="py-16 lg:py-20 bg-[#F5F9FC]">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Our Divisions"
            title="Integrated HVAC & Clean-Air Capabilities"
            description="Four specialized divisions working together to supply, install, maintain, and sanitize your cooling infrastructure."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DIVISIONS.map((div) => {
              const Icon = div.icon;
              return (
                <Link
                  key={div.title}
                  to={div.to}
                  className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg hover:border-[#28A9D6] transition-all flex flex-col"
                >
                  <div className="h-44 overflow-hidden bg-slate-100">
                    <img
                      src={div.image}
                      alt={div.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="w-10 h-10 rounded-xl bg-[#DDF4FC] text-[#123B73] flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#152C48] group-hover:text-[#087EB8] transition">
                      {div.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#64748B] leading-relaxed flex-1">{div.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#087EB8]">
                      Explore Division <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: CORE SERVICES */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Core Services"
            title="End-to-End HVAC Engineering & Cleaning Services"
            description="Every service is backed by structured methodology, proper safety gear, and clear technical documentation."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {CORE_SERVICE_CARDS.map((srv) => (
              <Link
                key={srv.title}
                to={srv.to}
                className="group rounded-xl border border-slate-200 bg-[#F5F9FC]/60 p-5 hover:bg-white hover:border-[#087EB8] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 rounded-lg bg-[#DDF4FC] text-[#123B73] flex items-center justify-center mb-3">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-[#152C48] group-hover:text-[#087EB8] transition">
                    {srv.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">{srv.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#123B73] group-hover:text-[#087EB8]">
                  View Service Details <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: FEATURED PRODUCTS */}
      <section className="py-16 lg:py-20 bg-[#F5F9FC]">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Product Catalogue"
            title="HVAC Equipment & Cooling Systems"
            description="Supply, trading, and project procurement across residential, commercial, and central air conditioning categories."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCT_CATEGORIES.slice(0, 9).map((cat) => (
              <Link
                key={cat.slug}
                to={`/product-category/${cat.slug}`}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex items-center gap-4 p-4"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-24 h-24 rounded-xl object-cover shrink-0 bg-slate-100"
                />
                <div className="min-w-0">
                  <h3 className="font-bold text-[#152C48] group-hover:text-[#087EB8] transition truncate">
                    {cat.shortName}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-1 line-clamp-2">{cat.name}</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#087EB8]">
                    Browse Category <ArrowRight className="w-3.5 h-3.5" />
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
              <span>View Full Product Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE COOLSAGA */}
      <section className="py-16 lg:py-20 bg-[#123B73] text-white">
        <div className="cs-container">
          <SectionHeading
            light
            eyebrow="Why Choose CoolSaga"
            title="Engineering Discipline Meets Clean-Air Accountability"
            description="We focus on practical reliability, transparent inspection reporting, and long-term system efficiency."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_COOLSAGA.map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-white/8 border border-white/12 p-5 hover:bg-white/12 transition"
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

      {/* SECTION 7: INDUSTRIES WE SERVE */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Industries Served"
            title="Tailored Cooling & Air Hygiene Across 12+ Sectors"
            description="Explore how CoolSaga configures HVAC equipment and duct cleaning protocols for your facility type."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.slug}
                to={`/industries/${ind.slug}`}
                className="group relative rounded-xl overflow-hidden border border-slate-200 h-40 shadow-xs"
              >
                <img
                  src={ind.image}
                  alt={ind.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#123B73]/90 via-[#123B73]/35 to-transparent flex items-end p-4">
                  <span className="text-sm font-bold text-white group-hover:text-[#DDF4FC] transition">
                    {ind.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: FEATURED PROJECTS / CAPABILITY SHOWCASE */}
      <section className="py-16 lg:py-20 bg-[#F5F9FC]">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Technical Showcase"
            title="Before & After Cleaning and HVAC Installations"
            description="Visual documentation of robotic duct cleaning, chilled-water descaling, and VRF/commercial HVAC execution."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.slice(0, 3).map((proj) => (
              <div
                key={proj.slug}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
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

      {/* SECTION 9: HVAC BRANDS WE SUPPLY & SUPPORT */}
      <section className="py-14 bg-white border-y border-slate-200/80">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Multi-Brand Equipment Supply"
            title="Leading HVAC Brands We Supply & Service"
            description="Equipment procurement, installation, and maintenance support across major global and Indian HVAC manufacturers."
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {SUPPORTED_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="rounded-xl border border-slate-200 bg-[#F5F9FC] p-3 text-center flex flex-col items-center justify-center gap-2"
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

      {/* SECTION 10: VERIFIED VISUAL PROOF & SERVICE STANDARDS (No Fabricated Reviews) */}
      <section className="py-16 lg:py-20 bg-[#DDF4FC]/50">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white text-[#123B73]">
              Transparent Verification
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#152C48]">
              Proof You Can See—Before &amp; After Every Service
            </h2>
            <p className="text-[#64748B] leading-relaxed">
              Rather than relying on generic promises, CoolSaga documents internal duct cleaning and
              CCTV inspections with timestamped before-and-after visuals and clear commissioning
              checklists for every HVAC installation.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#123B73] text-white text-sm font-semibold hover:bg-[#087EB8] transition"
              >
                <span>View Before &amp; After Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services/cctv-duct-inspection"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 text-[#152C48] text-sm font-semibold hover:bg-slate-50 transition"
              >
                <span>Book CCTV Duct Inspection</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src="/assets/duct-cleaning/round-duct-before-after.png"
              alt="Before and after HVAC duct cleaning comparison"
              loading="lazy"
              className="rounded-2xl shadow-lg border border-white w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 11: LATEST BLOGS */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Knowledge Hub"
            title="Latest HVAC & Indoor Air Quality Insights"
            description="Practical engineering guides on VRF systems, robotic duct cleaning, kitchen exhaust safety, and preventive maintenance."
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
