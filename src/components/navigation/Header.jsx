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
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#071324]/95 backdrop-blur-xl shadow-xl shadow-slate-950/20 border-b border-white/10'
          : 'bg-[#071324] border-b border-white/10'
      }`}
    >
      <div className="cs-container flex items-center justify-between h-20 gap-4">
        {/* Official Logo in Crisp White Pill */}
        <div className="bg-white rounded-xl px-2.5 py-1.5 shadow-sm shrink-0">
          <BrandLogo imgClassName="h-11 md:h-12 w-auto" />
        </div>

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
                    `px-3 py-2 rounded-lg text-[13px] font-medium transition-all whitespace-nowrap ${
                      isActive
                        ? 'text-[#38BDF8] bg-white/10 font-semibold'
                        : 'text-slate-200 hover:text-white hover:bg-white/8'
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
                          ? 'text-[#38BDF8] font-semibold'
                          : 'text-slate-200 hover:text-white'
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
                    className="pr-2 pl-1 py-2 text-slate-400 hover:text-[#38BDF8] transition cursor-pointer"
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#38BDF8]' : ''
                      }`}
                    />
                  </button>
                </div>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-2 z-50">
                    <div className="w-[460px] bg-[#0B1D35] rounded-2xl shadow-2xl border border-white/15 p-3 grid grid-cols-2 gap-1.5 max-h-[75vh] overflow-y-auto">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          className={({ isActive }) =>
                            `flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-all ${
                              isActive
                                ? 'bg-[#0EA5E9]/20 text-[#38BDF8] font-semibold'
                                : 'text-slate-200 hover:bg-white/10 hover:text-white'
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
            className="hidden 2xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/8 border border-white/10 text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/15 transition"
          >
            <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>{COMPANY.phones.primary}</span>
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp CoolSaga"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold hover:bg-emerald-500 hover:text-white transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
          <Link
            to="/request-a-quote"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#06B6D4] text-[#071324] text-xs font-extrabold hover:brightness-110 shadow-lg shadow-sky-500/20 transition whitespace-nowrap"
          >
            <span>Request Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex xl:hidden items-center gap-2">
          <a
            href={`tel:${COMPANY.phones.primaryRaw}`}
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 text-[#38BDF8]"
            aria-label="Call CoolSaga"
          >
            <Phone className="w-5 h-5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/15 bg-white/8 text-white hover:bg-white/15 transition"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-white/10 bg-[#0B1D35] max-h-[calc(100vh-5rem)] overflow-y-auto">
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
                          ? 'bg-[#0EA5E9]/20 text-[#38BDF8] font-semibold'
                          : 'text-slate-200 hover:bg-white/8'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div key={item.label} className="rounded-xl border border-white/10 bg-white/4">
                  <div className="flex items-center justify-between px-3.5 py-2.5">
                    <Link to={item.to} className="text-sm font-medium text-white flex-1">
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : item.label)}
                      aria-label={`Expand ${item.label}`}
                      className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          expanded ? 'rotate-180 text-[#38BDF8]' : ''
                        }`}
                      />
                    </button>
                  </div>
                  {expanded && (
                    <div className="bg-[#071324] px-3 py-2 space-y-1 border-t border-white/10">
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          className="block py-2 px-2.5 rounded-lg text-xs text-slate-300 hover:bg-white/8 hover:text-[#38BDF8]"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-4 mt-3 border-t border-white/10 space-y-2.5">
              <Link
                to="/request-a-quote"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#06B6D4] text-[#071324] font-extrabold text-sm"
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
