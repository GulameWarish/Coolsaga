import { Link, useParams } from 'react-router-dom';
import { Calendar, Clock, User, Share2, ArrowLeft } from 'lucide-react';
import SEO from '../../components/common/SEO';
import { BLOGS } from '../../data/blogs';
import { COMPANY, buildWhatsAppUrl } from '../../config/company';
import NotFoundPage from '../NotFoundPage';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const post = BLOGS.find((b) => b.slug === slug);

  if (!post) {
    return <NotFoundPage />;
  }

  const related = BLOGS.filter((b) => b.slug !== slug).slice(0, 3);
  const articleUrl = `${COMPANY.website}/blog/${post.slug}`;

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        image={post.image}
        type="article"
      />

      <article className="py-12 bg-white">
        <div className="cs-container max-w-4xl space-y-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087EB8] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all articles</span>
          </Link>

          <div className="space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-[#DDF4FC] text-[#123B73] text-xs font-bold">
              {post.category}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#152C48] leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#087EB8]" /> {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#087EB8]" /> {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#087EB8]" /> {post.readingTime}
              </span>
            </div>
          </div>

          <img
            src={post.image}
            alt={post.title}
            className="w-full h-72 sm:h-96 object-cover rounded-2xl border border-slate-200"
          />

          <div className="space-y-4 text-[#152C48] leading-relaxed text-base">
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Share */}
          <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#152C48]">
              <Share2 className="w-4 h-4 text-[#087EB8]" />
              <span>Share this article:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={buildWhatsAppUrl(`Read this CoolSaga article: ${post.title} - ${articleUrl}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-lg bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1ebe5d]"
              >
                Share on WhatsApp
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-lg bg-[#0A66C2] text-white text-xs font-semibold hover:opacity-90"
              >
                Share on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </article>

      <section className="py-12 bg-[#F5F9FC] border-t border-slate-200">
        <div className="cs-container max-w-5xl">
          <h2 className="text-xl font-bold text-[#152C48] mb-5">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/blog/${rel.slug}`}
                className="bg-white rounded-xl border border-slate-200 p-4 hover:border-[#087EB8] transition"
              >
                <span className="text-[11px] font-bold text-[#087EB8]">{rel.category}</span>
                <h3 className="mt-1 font-bold text-sm text-[#152C48] line-clamp-2">{rel.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
