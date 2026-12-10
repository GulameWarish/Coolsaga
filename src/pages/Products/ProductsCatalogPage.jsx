import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Search, ArrowRight, MessageCircle } from 'lucide-react';
import SEO from '../../components/common/SEO';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../../data/products';
import { buildWhatsAppUrl } from '../../config/company';

export default function ProductsCatalogPage() {
  const { slug } = useParams();
  const [query, setQuery] = useState('');

  const activeCategory = slug
    ? PRODUCT_CATEGORIES.find((c) => c.slug === slug)
    : null;

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCat = !slug || p.categorySlug === slug;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <SEO
        title={activeCategory ? activeCategory.name : 'HVAC Product Catalogue'}
        description="Browse CoolSaga's HVAC equipment catalogue: Split AC, Cassette AC, Ductable AC, Tower AC, VRF/VRV Systems, Chillers, AHUs, FCUs, and spares."
        path={slug ? `/product-category/${slug}` : '/products'}
      />

      <section className="bg-[#123B73] text-white py-14">
        <div className="cs-container">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white/15 text-[#DDF4FC] mb-3">
            Equipment Supply &amp; Discovery
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            {activeCategory ? activeCategory.name : 'HVAC Products Catalogue'}
          </h1>
          <p className="mt-2 text-slate-200 max-w-2xl text-sm sm:text-base">
            Explore genuine residential, commercial, and central HVAC equipment available for supply
            and turnkey installation. Request a quotation for project pricing.
          </p>
        </div>
      </section>

      <section className="py-12 bg-[#F5F9FC]">
        <div className="cs-container space-y-8">
          {/* Search & Category Filter */}
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
            <div className="relative max-w-md w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, brands, or categories..."
                className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm focus:border-[#087EB8] focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/products"
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  !slug
                    ? 'bg-[#123B73] text-white'
                    : 'bg-white border border-slate-200 text-[#152C48] hover:border-[#087EB8]'
                }`}
              >
                All Categories
              </Link>
              {PRODUCT_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/product-category/${cat.slug}`}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    slug === cat.slug
                      ? 'bg-[#123B73] text-white'
                      : 'bg-white border border-slate-200 text-[#152C48] hover:border-[#087EB8]'
                  }`}
                >
                  {cat.shortName}
                </Link>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <p className="font-semibold text-[#152C48]">No matching products found.</p>
              <Link
                to="/products"
                onClick={() => setQuery('')}
                className="mt-3 inline-block text-sm font-bold text-[#087EB8] hover:underline"
              >
                Reset filters
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.slug}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-52 object-cover bg-slate-100"
                  />
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#087EB8]">
                      {product.categoryName}
                    </span>
                    <h2 className="mt-1 text-lg font-bold text-[#152C48]">{product.name}</h2>
                    <p className="text-xs text-[#64748B] mt-1">
                      <strong>Brands:</strong> {product.brand} &bull; <strong>Model:</strong> {product.model}
                    </p>
                    <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed flex-1">
                      {product.shortDesc}
                    </p>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
                      <Link
                        to={`/products/${product.slug}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#123B73] text-white text-xs font-semibold hover:bg-[#087EB8] transition"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(`Hello CoolSaga, I want a quote for ${product.name} (${product.model}).`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 transition"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Enquire</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
