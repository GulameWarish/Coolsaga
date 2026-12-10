import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, MessageCircle, ArrowRight } from 'lucide-react';
import SEO from '../../components/common/SEO';
import { PRODUCTS } from '../../data/products';
import ProductEnquiryForm from '../../components/forms/ProductEnquiryForm';
import { buildWhatsAppUrl, COMPANY } from '../../config/company';
import NotFoundPage from '../NotFoundPage';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) {
    return <NotFoundPage />;
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const related = PRODUCTS.filter((p) => p.slug !== slug).slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDesc,
    brand: { '@type': 'Brand', name: product.brand },
    model: product.model,
    category: product.categoryName,
    seller: { '@type': 'Organization', name: COMPANY.name },
  };

  return (
    <>
      <SEO
        title={product.name}
        description={product.shortDesc}
        path={`/products/${product.slug}`}
        image={product.image}
        schema={schema}
      />

      <section className="py-10 bg-white border-b border-slate-200">
        <div className="cs-container">
          <div className="text-xs text-[#64748B] mb-6 flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-[#087EB8]">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-[#087EB8]">Products</Link>
            <span>/</span>
            <Link to={`/product-category/${product.categorySlug}`} className="hover:text-[#087EB8]">
              {product.categoryName}
            </Link>
            <span>/</span>
            <span className="text-[#152C48] font-semibold">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Gallery */}
            <div className="lg:col-span-6 space-y-3">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#F5F9FC]">
                <img
                  src={gallery[activeImg] || product.image}
                  alt={product.name}
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>
              {gallery.length > 1 && (
                <div className="flex gap-3">
                  {gallery.map((img, idx) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveImg(idx)}
                      className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition cursor-pointer ${
                        activeImg === idx ? 'border-[#087EB8]' : 'border-slate-200 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Summary */}
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block px-3 py-1 rounded-full bg-[#DDF4FC] text-[#123B73] text-xs font-bold">
                {product.categoryName}
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#152C48]">
                {product.name}
              </h1>
              <div className="flex flex-wrap gap-4 text-sm text-[#64748B]">
                <span><strong>Brands:</strong> {product.brand}</span>
                <span><strong>Series / Model:</strong> {product.model}</span>
              </div>
              <p className="text-[#64748B] leading-relaxed">{product.overview}</p>

              {/* Specs Table */}
              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-[#123B73] text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider">
                  Technical Specifications
                </div>
                <dl className="divide-y divide-slate-200 text-sm">
                  {Object.entries(product.specs).map(([k, v]) => (
                    <div key={k} className="grid grid-cols-2 px-4 py-2.5 bg-white">
                      <dt className="font-semibold text-[#152C48]">{k}</dt>
                      <dd className="text-[#64748B]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#product-enquiry"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#123B73] text-white text-sm font-semibold hover:bg-[#087EB8] transition"
                >
                  <span>Request Quotation</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={buildWhatsAppUrl(`Hello CoolSaga, I am enquiring about ${product.name} (${product.model}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1ebe5d] transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features, Applications & Enquiry Form */}
      <section className="py-14 bg-[#F5F9FC]">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-[#123B73] mb-3">Key Features</h2>
              <ul className="space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-[#152C48]">
                    <CheckCircle2 className="w-4 h-4 text-[#087EB8] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-[#123B73] mb-3">Applications &amp; Benefits</h2>
              <div className="flex flex-wrap gap-2 mb-4">
                {product.applications.map((a) => (
                  <span key={a} className="px-3 py-1 rounded-full bg-[#DDF4FC] text-[#123B73] text-xs font-semibold">
                    {a}
                  </span>
                ))}
              </div>
              <ul className="space-y-2">
                {product.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-[#64748B]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6" id="product-enquiry">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#123B73]">Product Enquiry Form</h2>
              <p className="text-xs text-[#64748B] mt-1 mb-5">
                Get project pricing, technical datasheets, and delivery timelines.
              </p>
              <ProductEnquiryForm
                defaultCategory={product.categoryName}
                defaultBrand={product.brand}
                defaultModel={product.model}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="cs-container">
          <h2 className="text-xl font-bold text-[#152C48] mb-5">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/products/${rel.slug}`}
                className="rounded-xl border border-slate-200 p-4 hover:border-[#087EB8] transition flex items-center gap-4"
              >
                <img src={rel.image} alt={rel.name} loading="lazy" className="w-20 h-20 rounded-lg object-cover shrink-0" />
                <div>
                  <p className="text-xs text-[#087EB8] font-semibold">{rel.categoryName}</p>
                  <h3 className="font-bold text-sm text-[#152C48]">{rel.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
