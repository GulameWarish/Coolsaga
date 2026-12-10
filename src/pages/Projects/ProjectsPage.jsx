import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import SEO from '../../components/common/SEO';
import { PROJECTS } from '../../data/projects';

const CATEGORIES = [
  'All',
  'Robotic Duct Cleaning',
  'Kitchen Exhaust Cleaning',
  'AHU Cleaning',
  'VRF/VRV Installation',
  'Commercial HVAC',
  'Chilled Water Cleaning',
];

export default function ProjectsPage() {
  const [selectedCat, setSelectedCat] = useState('All');

  const filtered =
    selectedCat === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCat);

  return (
    <>
      <SEO
        title="Projects & Visual Showcase"
        description="Explore CoolSaga's HVAC installation, VRF central air conditioning, robotic duct cleaning, and before-and-after hygiene showcases."
        path="/projects"
      />
      <section className="bg-[#123B73] text-white py-14">
        <div className="cs-container max-w-3xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white/15 text-[#DDF4FC] mb-3">
            Technical Portfolio
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            HVAC &amp; Duct Cleaning Showcases
          </h1>
          <p className="mt-3 text-slate-200 text-base sm:text-lg">
            Review real-world methodology, scope of work, and before-and-after cleaning outcomes
            across residential, commercial, healthcare, and hospitality environments.
          </p>
        </div>
      </section>

      <section className="py-12 bg-[#F5F9FC]">
        <div className="cs-container space-y-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-[#123B73] text-white'
                    : 'bg-white border border-slate-200 text-[#152C48] hover:border-[#087EB8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((proj) => (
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
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#087EB8] mb-2">
                    <span>{proj.category}</span>
                    <span className="text-[#64748B]">{proj.industry}</span>
                  </div>
                  <h2 className="text-lg font-bold text-[#152C48]">{proj.name}</h2>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#64748B]">
                    <MapPin className="w-3.5 h-3.5 text-[#087EB8]" />
                    <span>{proj.location}</span>
                  </p>
                  <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed flex-1">
                    {proj.shortDesc}
                  </p>
                  <Link
                    to={`/projects/${proj.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#123B73] hover:text-[#087EB8]"
                  >
                    <span>View Case Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
