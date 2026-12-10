import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Clock, ArrowRight } from 'lucide-react';
import SEO from '../../components/common/SEO';
import { BLOG_CATEGORIES, BLOGS } from '../../data/blogs';

export default function BlogListPage() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = BLOGS.filter((post) => {
    const matchCat = category === 'All' || post.category === category;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <>
      <SEO
        title="HVAC & Duct Cleaning Blog"
        description="Read CoolSaga engineering articles on VRF/VRV systems, robotic duct cleaning, indoor air quality, kitchen exhaust fire safety, and HVAC maintenance."
        path="/blog"
      />
      <section className="bg-[#123B73] text-white py-14">
        <div className="cs-container max-w-3xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white/15 text-[#DDF4FC] mb-3">
            CoolSaga Insights
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            HVAC &amp; Clean-Air Knowledge Hub
          </h1>
          <p className="mt-3 text-slate-200 text-base sm:text-lg">
            Technical guides on air conditioning selection, robotic duct inspection, indoor air
            quality, and preventive maintenance.
          </p>
        </div>
      </section>

      <section className="py-12 bg-[#F5F9FC]">
        <div className="cs-container space-y-8">
          <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <div className="relative max-w-md w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm focus:border-[#087EB8] focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    category === cat
                      ? 'bg-[#123B73] text-white'
                      : 'bg-white border border-slate-200 text-[#152C48] hover:border-[#087EB8]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <p className="font-semibold text-[#152C48]">No articles match your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#087EB8] mb-2">
                      <span>{post.category}</span>
                      <span className="text-[#64748B] font-normal inline-flex items-center gap-1">
                        &bull; <Calendar className="w-3 h-3" /> {post.date}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-[#152C48] group-hover:text-[#087EB8] transition">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#64748B] leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-[#64748B] inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {post.readingTime}
                      </span>
                      <span className="font-bold text-[#123B73] inline-flex items-center gap-1">
                        Read More <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
