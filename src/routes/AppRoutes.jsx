import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { SEO_LANDING_PAGES } from '../data/seoLandingPages';

const SeoLandingPage = lazy(() => import('../pages/SEO/SeoLandingPage'));

const HomePage = lazy(() => import('../pages/Home/HomePage'));
const AboutPage = lazy(() => import('../pages/About/AboutPage'));
const HvacSolutionsIndexPage = lazy(() => import('../pages/HVACSolutions/HvacSolutionsIndexPage'));
const HvacSolutionDetailPage = lazy(() => import('../pages/HVACSolutions/HvacSolutionDetailPage'));
const ProductsCatalogPage = lazy(() => import('../pages/Products/ProductsCatalogPage'));
const ProductDetailPage = lazy(() => import('../pages/Products/ProductDetailPage'));
const ServicesIndexPage = lazy(() => import('../pages/Services/ServicesIndexPage'));
const ServiceDetailPage = lazy(() => import('../pages/Services/ServiceDetailPage'));
const IndustriesIndexPage = lazy(() => import('../pages/Industries/IndustriesIndexPage'));
const IndustryDetailPage = lazy(() => import('../pages/Industries/IndustryDetailPage'));
const ProjectsPage = lazy(() => import('../pages/Projects/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('../pages/Projects/ProjectDetailPage'));
const BlogListPage = lazy(() => import('../pages/Blog/BlogListPage'));
const BlogDetailPage = lazy(() => import('../pages/Blog/BlogDetailPage'));
const ContactPage = lazy(() => import('../pages/Contact/ContactPage'));
const RequestQuotePage = lazy(() => import('../pages/Contact/RequestQuotePage'));
const PrivacyPolicyPage = lazy(() => import('../pages/Legal/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('../pages/Legal/TermsPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-3 border-[#DDF4FC] border-t-[#123B73] animate-spin" />
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />

        {/* HVAC Solutions */}
        <Route path="/hvac-solutions" element={<HvacSolutionsIndexPage />} />
        <Route path="/hvac-solutions/:slug" element={<HvacSolutionDetailPage />} />

        {/* Products */}
        <Route path="/products" element={<ProductsCatalogPage />} />
        <Route path="/product-category/:slug" element={<ProductsCatalogPage />} />
        <Route path="/products/:slug" element={<ProductDetailPage />} />

        {/* Services */}
        <Route path="/services" element={<ServicesIndexPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />

        {/* Industries */}
        <Route path="/industries" element={<IndustriesIndexPage />} />
        <Route path="/industries/:slug" element={<IndustryDetailPage />} />

        {/* Projects */}
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />

        {/* Blog */}
        <Route path="/blog" element={<BlogListPage />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />

        {/* Contact & Legal */}
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/request-a-quote" element={<RequestQuotePage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsPage />} />

        {/* Hidden-from-nav Google SEO Landing Pages */}
        {SEO_LANDING_PAGES.map((page) => (
          <Route key={page.path} path={page.path} element={<SeoLandingPage page={page} />} />
        ))}

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
