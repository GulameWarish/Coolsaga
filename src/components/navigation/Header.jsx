import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Phone,
  Mail,
  ChevronDown,
  Menu,
  X,
  MessageCircle,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../../config/company';
import { NAV_ITEMS } from '../../config/navigation';
import BrandLogo from '../common/BrandLogo';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setMobileExpanded(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Info Bar */}
      <div className="bg-[#123B73] text-white text-xs border-b border-white/10">
        <div className="cs-container flex flex-wrap items-center justify-between gap-2 py-2">
          <div className="hidden md:flex items-center gap-2 text-slate-200">
            <MapPin className="w-3.5 h-3.5 text-[#28A9D6] shrink-0" />
            <span>Moraiya, Sanand, Ahmedabad - 382213, Gujarat</span>
          </div>
          <div className="flex flex-wrap items-center justify-between md:justify-end gap-x-5 gap-y-1 w-full md:w-auto">
            <a
              href={`tel:${COMPANY.phones.primaryRaw}`}
              className="inline-flex items-center gap-1.5 hover:text-[#DDF4FC] transition"
            >
              <Phone className="w-3.5 h-3.5 text-[#28A9D6]" />
              <span>{COMPANY.phones.primary}</span>
            </a>
            <a
              href={`tel:${COMPANY.phones.secondaryRaw}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#DDF4FC] transition"
            >
              <Phone className="w-3.5 h-3.5 text-[#28A9D6]" />
              <span>{COMPANY.phones.secondary}</span>
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#DDF4FC] transition"
            >
              <Mail className="w-3.5 h-3.5 text-[#28A9D6]" />
              <span>{COMPANY.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Nav */}
      <div
        ref={navRef}
        className={`bg-white/95 backdrop-blur-md transition-shadow border-b border-slate-200/80 ${
          scrolled ? 'shadow-md' : 'shadow-xs'
        }`}
      >
        <div className="cs-container flex items-center justify-between h-18 md:h-20 gap-4">
          <BrandLogo imgClassName="h-12 md:h-14 w-auto" />

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openDropdown === item.label;

              if (!hasChildren) {
                return (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    className={({ isActive }) =>
                      `px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? 'text-[#087EB8] bg-[#DDF4FC]/60 font-semibold'
                          : 'text-[#152C48] hover:text-[#087EB8] hover:bg-slate-50'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div className="inline-flex items-center">
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `pl-3 pr-1.5 py-2 rounded-l-lg text-sm font-medium transition-colors whitespace-nowrap ${
                          isActive
                            ? 'text-[#087EB8] font-semibold'
                            : 'text-[#152C48] hover:text-[#087EB8]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                    <button
                      type="button"
                      onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                      aria-expanded={isOpen}
                      aria-label={`Toggle ${item.label} menu`}
                      className="pr-2.5 pl-1 py-2 text-[#64748B] hover:text-[#087EB8] transition"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#087EB8]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2 z-50">
                      <div className="w-[460px] bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-3 grid grid-cols-2 gap-1.5 max-h-[75vh] overflow-y-auto">
                        {item.children.map((child) => (
                          <NavLink
                            key={child.to}
                            to={child.to}
                            className={({ isActive }) =>
                              `flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm transition-all ${
                                isActive
                                  ? 'bg-[#DDF4FC] text-[#123B73] font-semibold'
                                  : 'text-[#152C48] hover:bg-[#F5F9FC] hover:text-[#087EB8]'
                              }`
                            }
                          >
                            <span className="truncate">{child.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-40 shrink-0 ml-1" />
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 text-sm font-semibold hover:bg-emerald-100 transition"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp</span>
            </a>
            <Link
              to="/request-a-quote"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#123B73] text-white text-sm font-semibold hover:bg-[#087EB8] shadow-sm transition whitespace-nowrap"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex xl:hidden items-center gap-2">
            <a
              href={`tel:${COMPANY.phones.primaryRaw}`}
              className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#DDF4FC] text-[#123B73]"
              aria-label="Call CoolSaga"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-[#152C48] hover:bg-slate-50 transition"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white max-h-[calc(100vh-7rem)] overflow-y-auto">
            <div className="cs-container py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const expanded = mobileExpanded === item.label;

                if (!hasChildren) {
                  return (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      className={({ isActive }) =>
                        `block px-3 py-2.5 rounded-lg text-base font-medium ${
                          isActive
                            ? 'bg-[#DDF4FC] text-[#123B73] font-semibold'
                            : 'text-[#152C48] hover:bg-slate-50'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  );
                }

                return (
                  <div key={item.label} className="rounded-lg border border-slate-100">
                    <div className="flex items-center justify-between px-3 py-2.5">
                      <Link
                        to={item.to}
                        className="text-base font-medium text-[#152C48] flex-1"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(expanded ? null : item.label)}
                        aria-label={`Expand ${item.label}`}
                        className="p-1.5 rounded-md text-[#64748B] hover:bg-slate-100"
                      >
                        <ChevronDown
                          className={`w-5 h-5 transition-transform ${
                            expanded ? 'rotate-180 text-[#087EB8]' : ''
                          }`}
                        />
                      </button>
                    </div>
                    {expanded && (
                      <div className="bg-[#F5F9FC] px-3 py-2 space-y-1 border-t border-slate-100">
                        {item.children.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            className="block py-2 px-2.5 rounded-md text-sm text-[#152C48] hover:bg-white hover:text-[#087EB8]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Mobile CTAs & Direct Contact */}
              <div className="pt-4 mt-3 border-t border-slate-200 space-y-2.5">
                <Link
                  to="/request-a-quote"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#123B73] text-white font-semibold"
                >
                  <span>Request a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp: {COMPANY.phones.primary}</span>
                </a>
                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <a
                    href={`tel:${COMPANY.phones.primaryRaw}`}
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#F5F9FC] text-[#123B73] font-medium"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{COMPANY.phones.primary}</span>
                  </a>
                  <a
                    href={`tel:${COMPANY.phones.secondaryRaw}`}
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#F5F9FC] text-[#123B73] font-medium"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{COMPANY.phones.secondary}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
