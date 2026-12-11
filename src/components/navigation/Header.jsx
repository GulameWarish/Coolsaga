import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Phone,
  ChevronDown,
  Menu,
  X,
  MessageCircle,
  ArrowRight,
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
    const onScroll = () => setScrolled(window.scrollY > 10);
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
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-shadow border-b border-slate-200 ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="cs-container flex items-center justify-between h-20 gap-4">
        {/* Official Logo directly on clean white header */}
        <BrandLogo imgClassName="h-13 md:h-14 w-auto" />

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const isOpen = openDropdown === item.label;

            if (!hasChildren) {
              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-[#0F4C81] bg-[#F6F8FA] font-semibold'
                        : 'text-[#111827] hover:text-[#0F4C81] hover:bg-[#F6F8FA]'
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
                      `pl-3 pr-1 py-2 rounded-l-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? 'text-[#0F4C81] font-semibold'
                          : 'text-[#111827] hover:text-[#0F4C81]'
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
                    className="pr-2 pl-0.5 py-2 text-slate-400 hover:text-[#0F4C81] transition cursor-pointer"
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0F4C81]' : ''
                      }`}
                    />
                  </button>
                </div>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-2 z-50">
                    <div className="w-[460px] bg-white rounded-2xl shadow-xl border border-slate-200 p-3 grid grid-cols-2 gap-1 max-h-[75vh] overflow-y-auto">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          className={({ isActive }) =>
                            `flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-colors ${
                              isActive
                                ? 'bg-[#0F4C81]/10 text-[#0F4C81] font-semibold'
                                : 'text-[#111827] hover:bg-[#F6F8FA] hover:text-[#0F4C81]'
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
            href={`tel:${COMPANY.phones.primaryRaw}`}
            className="hidden 2xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-[#111827] hover:border-[#0F4C81] transition"
          >
            <Phone className="w-3.5 h-3.5 text-[#0F4C81]" />
            <span>{COMPANY.phones.primary}</span>
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-semibold hover:bg-emerald-600 hover:text-white transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
          <Link
            to="/request-a-quote"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F4C81] text-white text-xs font-bold hover:bg-[#0D9488] transition whitespace-nowrap"
          >
            <span>Request Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex xl:hidden items-center gap-2">
          <a
            href={`tel:${COMPANY.phones.primaryRaw}`}
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F6F8FA] border border-slate-200 text-[#0F4C81]"
            aria-label="Call CoolSaga"
          >
            <Phone className="w-5 h-5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-white text-[#111827] hover:bg-[#F6F8FA] transition"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="cs-container py-4 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const expanded = mobileExpanded === item.label;

              if (!hasChildren) {
                return (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    className={({ isActive }) =>
                      `block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                        isActive
                          ? 'bg-[#0F4C81]/10 text-[#0F4C81] font-semibold'
                          : 'text-[#111827] hover:bg-[#F6F8FA]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div key={item.label} className="rounded-xl border border-slate-200 bg-[#F6F8FA]/50">
                  <div className="flex items-center justify-between px-3.5 py-2.5">
                    <Link to={item.to} className="text-sm font-medium text-[#111827] flex-1">
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : item.label)}
                      aria-label={`Expand ${item.label}`}
                      className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/60"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          expanded ? 'rotate-180 text-[#0F4C81]' : ''
                        }`}
                      />
                    </button>
                  </div>
                  {expanded && (
                    <div className="bg-white px-3 py-2 space-y-1 border-t border-slate-200">
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          className="block py-2 px-2.5 rounded-lg text-xs text-[#111827] hover:bg-[#F6F8FA] hover:text-[#0F4C81]"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-4 mt-3 border-t border-slate-200 space-y-2.5">
              <Link
                to="/request-a-quote"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0F4C81] text-white font-bold text-sm"
              >
                <span>Request a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: {COMPANY.phones.primary}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
