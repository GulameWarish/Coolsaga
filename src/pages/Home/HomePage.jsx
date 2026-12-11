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
  Calendar,
  Clock,
  MessageCircle,
  SlidersHorizontal,
  Snowflake,
  Camera,
  Users,
  Leaf,
  Award,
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

const HERO_STRIP_ITEMS = [
  { icon: Snowflake, title: 'HVAC Solutions', sub: 'Design • Supply • Installation' },
  { icon: Camera, title: 'Robotic Inspection', sub: 'CCTV Duct Assessment' },
  { icon: Wind, title: 'Duct Cleaning', sub: 'Safe & Professional Cleaning' },
  { icon: Sparkles, title: 'Indoor Air Quality', sub: 'Cleaner & Healthier Spaces' },
];

const FEATURED_SERVICES = [
  {
    title: 'Residential AC',
    desc: 'Comfortable and energy-efficient cooling for your home.',
    image: '/assets/hero/hero-vrf-villa.jpg',
    icon: Home,
    to: '/hvac-solutions/residential-ac',
  },
  {
    title: 'Commercial HVAC',
    desc: 'Reliable HVAC solutions for offices, hotels and commercial spaces.',
    image: '/assets/hvac/supermarket-ductable.jpg',
    icon: Building2,
    to: '/hvac-solutions/commercial-ac',
  },
  {
    title: 'Robotic Duct Cleaning',
    desc: 'Advanced robotic inspection and deep cleaning of HVAC ducts.',
    image: '/assets/hero/hero-robotic-duct.webp',
    icon: Sparkles,
    to: '/services/robotic-duct-cleaning',
  },
  {
    title: 'Industrial Cleaning',
    desc: 'Pipeline, chilled water, AHU and specialised HVAC cleaning services.',
    image: '/assets/services/ahu-hall-clean.webp',
    icon: Wrench,
    to: '/services/chilled-water-cleaning',
  },
];

const FEATURED_PRODUCTS = [
  {
    title: 'Split AC',
    desc: 'Efficient and reliable cooling for residential and small commercial use.',
    image: '/assets/products/split-inverter.jpg',
    to: '/product-category/split-ac',
  },
  {
    title: 'Cassette AC',
    desc: 'Space-saving 4-way cooling for modern offices and showrooms.',
    image: '/assets/hvac/in-ceiling-cassette.jpg',
    to: '/product-category/cassette-ac',
  },
  {
    title: 'VRF / VRV Systems',
    desc: 'Flexible, energy-efficient cooling for large and multi-zone buildings.',
    image: '/assets/products/vrf-outdoor-unit.jpg',
    to: '/product-category/vrf-vrv-systems',
  },
  {
    title: 'Chillers & AHU',
    desc: 'High-performance cooling and air handling for commercial & industrial use.',
    image: '/assets/products/trane-chiller.jpg',
    to: '/product-category/chillers',
  },
];

const WHY_STRIP = [
  { icon: Wrench, title: 'End-to-End HVAC Solutions' },
  { icon: Sparkles, title: 'Advanced Robotic Technology' },
  { icon: ShieldCheck, title: 'Reliable & Quality Service' },
  { icon: Users, title: 'Dedicated Engineering Team' },
  { icon: Leaf, title: 'Energy-Efficient Systems' },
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

      {/* SECTION 1: CURVED SPLIT HERO BANNER (Matching Mockup) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F7FAFD] to-[#EBF5FC]">
        <div className="cs-container relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 py-10 md:py-14 lg:py-16">
          {/* Left Text Column — Uniform Solid Text Color */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-5 pr-0 lg:pr-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#087EB8]">
              <span className="w-5 h-0.5 bg-[#087EB8]" />
              <span>COOLSAGA</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold leading-[1.12] text-[#0F2942]">
              {COMPANY.tagline}
            </h1>

            <p className="text-base sm:text-lg font-semibold text-[#0F2942]">
              Complete HVAC Solutions &amp; Professional Air Duct Cleaning Services.
            </p>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl">
              Air conditioning, HVAC maintenance and professional duct cleaning for residential,
              commercial and industrial spaces.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#087EB8] text-white font-bold text-sm hover:bg-[#0B4F8A] transition shadow-md shadow-sky-900/15"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/request-a-quote"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-slate-300 text-[#0F2942] font-bold text-sm hover:bg-slate-50 transition"
              >
                <Phone className="w-4 h-4 text-[#087EB8]" />
                <span>Get a Free Quote</span>
              </Link>
            </div>

            {/* 3 Icon Highlights */}
            <div className="pt-4 grid grid-cols-3 gap-3 border-t border-slate-200/80">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#EBF5FC] text-[#087EB8] flex items-center justify-center shrink-0">
                  <Home className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-[#0F2942] leading-tight">
                  Residential &amp; Commercial
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#EBF5FC] text-[#087EB8] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-[#0F2942] leading-tight">
                  Robotic Duct Cleaning
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#EBF5FC] text-[#087EB8] flex items-center justify-center shrink-0">
                  <Wrench className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-[#0F2942] leading-tight">
                  HVAC Maintenance
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Visual Column with Curved Sky-Blue Arc & Robotic Inset */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#0B4F8A]">
              {/* Curved Sky-Blue Decorative Edge */}
              <div className="hidden lg:block absolute -left-8 top-0 bottom-0 w-16 bg-[#28A9D6]/35 rounded-r-full blur-[1px] z-10 pointer-events-none" />
              <img
                src="/assets/hvac/vrf-rooftop-piping.jpg"
                alt="Commercial HVAC rooftop piping and chiller system"
                className="w-full h-72 sm:h-96 lg:h-[420px] object-cover"
              />
            </div>

            {/* Circular Robotic Duct Cleaning Inset */}
            <div className="hidden sm:block absolute -bottom-5 right-6 w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-white z-20">
              <img
                src="/assets/hero/hero-robotic-duct.webp"
                alt="Robotic HVAC duct cleaning crawler"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* 4-COLUMN BLUE FEATURE STRIP DIRECTLY UNDER HERO */}
        <div className="bg-gradient-to-r from-[#0B4F8A] via-[#087EB8] to-[#0B4F8A] text-white">
          <div className="cs-container py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HERO_STRIP_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white">{item.title}</h2>
                    <p className="text-xs text-white/80">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: OUR SERVICES — 4-CARD FEATURED GRID (Matching Mockup) */}
      <section className="py-16 bg-white">
        <div className="cs-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#087EB8] mb-2">
                <span className="w-4 h-0.5 bg-[#087EB8]" />
                <span>OUR SERVICES</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F2942]">
                Complete Cooling &amp; Clean-Air Solutions
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#087EB8] hover:text-[#0B4F8A] transition shrink-0"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <Link
                  key={srv.title}
                  to={srv.to}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#087EB8] transition-all flex flex-col"
                >
                  <div className="h-44 overflow-hidden bg-slate-100">
                    <img
                      src={srv.image}
                      alt={srv.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-[#EBF5FC] text-[#087EB8] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-base text-[#0F2942] group-hover:text-[#087EB8] transition">
                        {srv.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#475569] leading-relaxed flex-1">{srv.desc}</p>
                    <div className="mt-4 flex justify-end">
                      <span className="w-7 h-7 rounded-full bg-[#EBF5FC] text-[#087EB8] group-hover:bg-[#087EB8] group-hover:text-white flex items-center justify-center transition">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR PRODUCTS — 4-CARD STUDIO GRID (Matching Mockup) */}
      <section className="py-16 bg-[#F7FAFD] border-y border-slate-200/80">
        <div className="cs-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#087EB8] mb-2">
                <span className="w-4 h-0.5 bg-[#087EB8]" />
                <span>OUR PRODUCTS</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F2942]">
                HVAC Products &amp; Systems
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#087EB8] hover:text-[#0B4F8A] transition shrink-0"
            >
              <span>Explore All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_PRODUCTS.map((prod) => (
              <Link
                key={prod.title}
                to={prod.to}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#087EB8] transition-all flex flex-col"
              >
                <div className="h-44 overflow-hidden bg-white p-3 flex items-center justify-center border-b border-slate-100">
                  <img
                    src={prod.image}
                    alt={prod.title}
                    loading="lazy"
                    className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-bold text-base text-[#0F2942] group-hover:text-[#087EB8] transition">
                    {prod.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#475569] leading-relaxed flex-1">{prod.desc}</p>
                  <div className="mt-4 flex justify-end">
                    <span className="w-7 h-7 rounded-full bg-[#EBF5FC] text-[#087EB8] group-hover:bg-[#087EB8] group-hover:text-white flex items-center justify-center transition">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE COOLSAGA STRIP (Matching Mockup) */}
      <section className="py-12 bg-[#EBF5FC]/65 border-b border-slate-200">
        <div className="cs-container flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="lg:w-64 shrink-0">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#087EB8] mb-1.5">
              <span className="w-4 h-0.5 bg-[#087EB8]" />
              <span>WHY CHOOSE COOLSAGA</span>
            </span>
            <h2 className="text-2xl font-bold text-[#0F2942]">Why Choose CoolSaga?</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 flex-1">
            {WHY_STRIP.map((w) => {
              const Icon = w.icon;
              return (
                <div
                  key={w.title}
                  className="bg-white rounded-xl border border-slate-200/90 p-4 text-center flex flex-col items-center justify-center gap-2 shadow-2xs"
                >
                  <div className="w-10 h-10 rounded-full bg-[#EBF5FC] text-[#087EB8] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-[#0F2942] leading-snug">{w.title}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE SERVICE EXPLORER + ALL 12 CORE SERVICES */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="cs-container">
          <SectionHeading
            eyebrow="All Services Directory"
            title="Explore HVAC Engineering & Duct Cleaning Services"
            description="Switch between Duct & Industrial Cleaning and HVAC & Cooling Systems, or jump directly to any service."
          />

          <ServiceExplorerTabs />

          <div className="mt-14 pt-10 border-t border-slate-200">
            <p className="text-xs font-bold uppercase tracking-wider text-[#475569] text-center mb-5">
              All 12 Core Services — Direct Access
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {ALL_CORE_SERVICES.map((srv) => (
                <Link
                  key={srv.title}
                  to={srv.to}
                  className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F7FAFD] text-xs font-semibold text-[#0F2942] hover:bg-white hover:border-[#087EB8] hover:text-[#087EB8] transition"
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

      {/* SECTION 6: INTERACTIVE BEFORE / AFTER COMPARISON */}
      <section className="py-16 lg:py-20 bg-[#F7FAFD] border-y border-slate-200">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#087EB8]">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Interactive Proof</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2942]">
              See the Difference Robotic Duct Cleaning Makes
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Drag the slider to compare heavily dust-laden HVAC supply ductwork against a
              HEPA-vacuumed, robotically brushed bare-metal finish. Every cleaning project is
              documented with pre- and post-service CCTV visuals.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/services/robotic-duct-cleaning"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#087EB8] text-white text-sm font-semibold hover:bg-[#0B4F8A] transition"
              >
                <span>Explore Robotic Cleaning</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-300 text-[#0F2942] text-sm font-semibold hover:bg-slate-50 transition"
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

      {/* SECTION 7: ALL 12 PRODUCT CATEGORIES */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Full Equipment Catalogue"
            title="Browse All HVAC & Refrigeration Categories"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCT_CATEGORIES.slice(0, 9).map((cat) => (
              <Link
                key={cat.slug}
                to={`/product-category/${cat.slug}`}
                className="group bg-[#F7FAFD] rounded-2xl border border-slate-200 p-4 hover:bg-white hover:shadow-lg hover:border-[#087EB8] transition-all flex items-center gap-4"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-24 h-24 rounded-xl object-cover shrink-0 bg-white group-hover:scale-105 transition-transform"
                />
                <div className="min-w-0">
                  <h3 className="font-bold text-[#0F2942] group-hover:text-[#087EB8] transition truncate">
                    {cat.shortName}
                  </h3>
                  <p className="text-xs text-[#475569] mt-1 line-clamp-2">{cat.name}</p>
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#087EB8] text-white text-sm font-semibold hover:bg-[#0B4F8A] transition"
            >
              <span>Browse All 12 Product Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 8: INDUSTRIES WE SERVE */}
      <section className="py-16 lg:py-20 bg-[#F7FAFD] border-t border-slate-200">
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/90 via-[#0F2942]/30 to-transparent flex items-end p-4">
                  <span className="text-sm font-bold text-white">{ind.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: FEATURED PROJECTS */}
      <section className="py-16 lg:py-20 bg-white">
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
                    <span className="text-[#475569]">{proj.industry}</span>
                  </div>
                  <h3 className="font-bold text-lg text-[#0F2942]">{proj.name}</h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed flex-1">{proj.shortDesc}</p>
                  <Link
                    to={`/projects/${proj.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#087EB8] hover:underline"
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
      <section className="py-14 bg-[#F7FAFD] border-y border-slate-200">
        <div className="cs-container">
          <SectionHeading
            eyebrow="Multi-Brand Supply"
            title="Leading HVAC Brands We Supply & Service"
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {SUPPORTED_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="rounded-xl border border-slate-200 bg-white p-3 text-center flex flex-col items-center justify-center gap-2 hover:border-[#087EB8] transition"
              >
                <img
                  src={brand.img}
                  alt={`${brand.name} HVAC equipment`}
                  loading="lazy"
                  className="w-16 h-12 object-cover rounded-md"
                />
                <span className="text-xs font-bold text-[#0F2942]">{brand.name}</span>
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
              className="lg:col-span-6 group rounded-2xl border border-slate-200 overflow-hidden bg-[#F7FAFD] flex flex-col"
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
                  <span className="inline-flex items-center gap-1 text-[#475569]">
                    <Calendar className="w-3.5 h-3.5" /> {featuredBlog.date}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#0F2942] group-hover:text-[#087EB8] transition">
                  {featuredBlog.title}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed flex-1">
                  {featuredBlog.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#087EB8]">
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
                      <span className="text-[#475569] font-normal inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.readingTime}
                      </span>
                    </div>
                    <h3 className="mt-1 font-bold text-[#0F2942] group-hover:text-[#087EB8] line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#475569] line-clamp-2">{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: FINAL CTA */}
      <section className="py-16 bg-gradient-to-r from-[#0B4F8A] to-[#087EB8] text-white">
        <div className="cs-container flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
              Ready for Better Cooling and Cleaner Air?
            </h2>
            <p className="mt-2 text-white/90">
              Speak with CoolSaga for equipment supply, VRF installation, AMC, or robotic duct cleaning.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <Link
              to="/request-a-quote"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#0B4F8A] font-bold text-sm hover:bg-slate-100 transition shadow-md"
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
