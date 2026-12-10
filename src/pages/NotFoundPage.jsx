import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/common/SEO';

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found" description="The requested page could not be found." path="/404" />
      <section className="py-24 bg-[#F5F9FC]">
        <div className="cs-container max-w-lg text-center space-y-5">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#DDF4FC] text-[#123B73] text-xs font-bold">
            404 — Page Not Found
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#123B73]">
            We couldn&apos;t find that page
          </h1>
          <p className="text-sm text-[#64748B]">
            The link may have moved or been typed incorrectly. Return to the CoolSaga homepage or
            explore our services.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#123B73] text-white text-sm font-semibold hover:bg-[#087EB8] transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-[#152C48] text-sm font-semibold hover:bg-slate-50 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
