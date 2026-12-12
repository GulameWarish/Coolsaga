import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Phone, MapPin, HelpCircle } from 'lucide-react';
import SEO from '../../components/common/SEO';
import QuoteRequestForm from '../../components/forms/QuoteRequestForm';
import { COMPANY } from '../../config/company';

import NotFoundPage from '../NotFoundPage';

export default function SeoLandingPage({ page }) {
  if (!page) {
    return <NotFoundPage />;
  }
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.title,
      description: page.metaDescription,
      areaServed: page.location,
      provider: {
        '@type': 'HVACBusiness',
        name: COMPANY.name,
        url: COMPANY.website,
        telephone: COMPANY.phones.primary,
        email: COMPANY.email,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${COMPANY.website}/` },
        { '@type': 'ListItem', position: 2, name: page.title, item: `${COMPANY.website}${page.path}` },
      ],
    },
  ];

  return (
    <>
      <SEO
        title={page.metaTitle}
        description={page.metaDescription}
        path={page.path}
        image={page.heroImage}
        schema={schema}
      />

      <section className="bg-[#0F2942] text-white py-14 lg:py-20">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 text-[#DDF4FC] text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5 text-[#28A9D6]" />
              <span>{page.location}</span>
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              {page.title}
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">{page.intro}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#seo-quote"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#087EB8] text-white font-bold text-sm hover:bg-[#28A9D6] hover:text-[#0F2942] transition"
              >
                <span>Request a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`tel:${COMPANY.phones.primaryRaw}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition"
              >
                <Phone className="w-4 h-4" />
                <span>{COMPANY.phones.primary}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <img
              src={page.heroImage}
              alt={page.title}
              className="rounded-2xl shadow-xl border border-white/15 w-full h-64 sm:h-80 object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-[#0F2942] mb-4">Key Capabilities &amp; Scope</h2>
              <div className="space-y-3">
                {page.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#F7FAFD] p-4"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#087EB8] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#0F2942] font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {page.secondaryImage && (
              <div>
                <img
                  src={page.secondaryImage}
                  alt={`${page.title} visual`}
                  loading="lazy"
                  className="rounded-2xl border border-slate-200 shadow-sm w-full h-64 sm:h-80 object-cover"
                />
              </div>
            )}

            <div>
              <h3 className="text-lg font-bold text-[#0F2942] mb-3">Coverage &amp; Applications</h3>
              <div className="flex flex-wrap gap-2">
                {page.areasCovered.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1.5 rounded-full bg-[#EBF5FC] text-[#0F2942] text-xs font-semibold"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {page.faqs?.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-[#0F2942] mb-3">Frequently Asked Questions</h3>
                <div className="space-y-3">
                  {page.faqs.map((faq) => (
                    <div key={faq.q} className="rounded-xl border border-slate-200 p-4 bg-[#F7FAFD]">
                      <p className="font-semibold text-sm text-[#0F2942] flex items-start gap-2">
                        <HelpCircle className="w-4 h-4 text-[#087EB8] shrink-0 mt-0.5" />
                        <span>{faq.q}</span>
                      </p>
                      <p className="mt-1.5 text-sm text-[#475569] pl-6">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="text-base font-bold text-[#0F2942] mb-3">Related CoolSaga Pages</h3>
              <div className="flex flex-wrap gap-3">
                {page.relatedLinks.map((lnk) => (
                  <Link
                    key={lnk.to}
                    to={lnk.to}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 text-xs font-bold text-[#087EB8] hover:bg-[#EBF5FC] transition"
                  >
                    <span>{lnk.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5" id="seo-quote">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-[#F7FAFD] p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#0F2942]">Get a Quote — {page.location}</h2>
              <p className="text-xs text-[#475569] mt-1 mb-5">
                Fill out your requirements below or call {COMPANY.phones.primary} /{' '}
                {COMPANY.phones.secondary}.
              </p>
              <QuoteRequestForm defaultSolution={page.title} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
