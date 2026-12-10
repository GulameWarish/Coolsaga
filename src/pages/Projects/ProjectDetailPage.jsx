import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, MapPin, ArrowRight } from 'lucide-react';
import SEO from '../../components/common/SEO';
import { PROJECTS } from '../../data/projects';
import NotFoundPage from '../NotFoundPage';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SEO
        title={project.name}
        description={project.shortDesc}
        path={`/projects/${project.slug}`}
        image={project.image}
      />

      <section className="bg-[#123B73] text-white py-14">
        <div className="cs-container max-w-4xl space-y-4">
          <div className="text-xs text-[#DDF4FC] flex items-center gap-2">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link to="/projects" className="hover:underline">Projects</Link>
            <span>/</span>
            <span>{project.name}</span>
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-[#DDF4FC] text-xs font-semibold">
            {project.category} &bull; {project.industry}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold">{project.name}</h1>
          <p className="inline-flex items-center gap-1.5 text-sm text-slate-200">
            <MapPin className="w-4 h-4 text-[#28A9D6]" />
            <span>{project.location}</span>
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="cs-container max-w-5xl space-y-10">
          {/* Before & After Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200">
              <div className="bg-slate-800 text-white px-4 py-2 text-xs font-bold uppercase tracking-wider">
                Before / Reference Condition
              </div>
              <img src={project.beforeImage} alt={`${project.name} before`} className="w-full h-64 object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-200">
              <div className="bg-[#087EB8] text-white px-4 py-2 text-xs font-bold uppercase tracking-wider">
                After / Completed Outcome
              </div>
              <img src={project.afterImage} alt={`${project.name} after`} className="w-full h-64 object-cover" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-[#152C48] mb-2">Overview</h2>
                <p className="text-[#64748B] leading-relaxed">{project.description}</p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#152C48] mb-2">Execution Methodology</h2>
                <p className="text-[#64748B] leading-relaxed">{project.methodology}</p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-[#F5F9FC] border border-slate-200 p-6">
                <h3 className="font-bold text-[#123B73] mb-3">Scope of Work</h3>
                <ul className="space-y-2">
                  {project.scope.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-[#152C48]">
                      <CheckCircle2 className="w-4 h-4 text-[#087EB8] shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-6">
                <h3 className="font-bold text-emerald-900 mb-3">Verified Outcomes</h3>
                <ul className="space-y-2">
                  {project.results.map((r) => (
                    <li key={r} className="flex items-start gap-2 text-sm text-emerald-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#123B73] text-white p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">Need a Similar Solution for Your Facility?</h3>
              <p className="text-sm text-slate-200 mt-1">
                Request a site evaluation and quotation from our engineering team.
              </p>
            </div>
            <Link
              to="/request-a-quote"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#123B73] font-bold text-sm hover:bg-[#DDF4FC] transition shrink-0"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
