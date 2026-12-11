import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../../config/company';
import BrandLogo from '../common/BrandLogo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#071324] text-white border-t border-white/10">
      <div className="cs-container py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-block bg-white rounded-xl p-3 shadow-sm">
              <BrandLogo imgClassName="h-14 w-auto" />
            </div>
            <p className="text-sm font-semibold text-[#38BDF8]">{COMPANY.tagline}</p>
            <p className="text-sm text-slate-400 leading-relaxed">
              CoolSaga delivers complete air conditioning equipment supply, VRF/VRV HVAC engineering,
              preventive maintenance, and robotic duct cleaning services for residential, commercial,
              and industrial facilities across Gujarat and India.
            </p>
            <div className="pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1ebe5d] transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#38BDF8] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link to="/" className="hover:text-white transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link to="/hvac-solutions" className="hover:text-white transition">HVAC Solutions</Link></li>
              <li><Link to="/industries" className="hover:text-white transition">Industries Served</Link></li>
              <li><Link to="/projects" className="hover:text-white transition">Projects Portfolio</Link></li>
              <li><Link to="/blog" className="hover:text-white transition">Knowledge Blog</Link></li>
              <li><Link to="/request-a-quote" className="hover:text-white transition">Request a Quote</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Products & Solutions */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#38BDF8] mb-4">
              Products &amp; Services
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link to="/product-category/split-ac" className="hover:text-white transition">Split &amp; Cassette AC</Link></li>
              <li><Link to="/product-category/vrf-vrv-systems" className="hover:text-white transition">VRF / VRV Systems</Link></li>
              <li><Link to="/product-category/chillers" className="hover:text-white transition">Chillers, AHU &amp; FCU</Link></li>
              <li><Link to="/services/robotic-duct-cleaning" className="hover:text-white transition">Robotic Duct Cleaning</Link></li>
              <li><Link to="/services/cctv-duct-inspection" className="hover:text-white transition">CCTV Duct Inspection</Link></li>
              <li><Link to="/services/kitchen-exhaust-cleaning" className="hover:text-white transition">Kitchen Exhaust Cleaning</Link></li>
              <li><Link to="/services/chilled-water-cleaning" className="hover:text-white transition">Chilled Water Cleaning</Link></li>
              <li><Link to="/services/indoor-air-quality" className="hover:text-white transition">Indoor Air Quality Testing</Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#38BDF8] mb-4">
              Official Contact
            </h3>
            <div className="flex items-start gap-3 text-sm text-slate-300">
              <MapPin className="w-4 h-4 text-[#0EA5E9] shrink-0 mt-1" />
              <div>
                <p className="leading-relaxed">{COMPANY.address.full}</p>
                <a
                  href={COMPANY.address.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#38BDF8] hover:underline mt-1"
                >
                  <span>View on Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="space-y-2 text-sm text-slate-300">
              <a
                href={`tel:${COMPANY.phones.primaryRaw}`}
                className="flex items-center gap-3 hover:text-white transition"
              >
                <Phone className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                <span>{COMPANY.phones.primary}</span>
              </a>
              <a
                href={`tel:${COMPANY.phones.secondaryRaw}`}
                className="flex items-center gap-3 hover:text-white transition"
              >
                <Phone className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                <span>{COMPANY.phones.secondary}</span>
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-3 hover:text-white transition"
              >
                <Mail className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                <span>{COMPANY.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#040c18]">
        <div className="cs-container py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {year} {COMPANY.name}. All rights reserved. |{' '}
            <a href={COMPANY.website} className="hover:text-white underline">
              {COMPANY.domain}
            </a>
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
