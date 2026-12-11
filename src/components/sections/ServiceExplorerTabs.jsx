import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Wind, Sparkles, CheckCircle2 } from 'lucide-react';
import { HVAC_SOLUTIONS } from '../../data/hvacSolutions';
import { SERVICES } from '../../data/services';

export default function ServiceExplorerTabs() {
  const [activeTab, setActiveTab] = useState('cleaning');

  const hvacItems = HVAC_SOLUTIONS.slice(0, 6);
  const cleaningItems = SERVICES.slice(0, 6);
  const items = activeTab === 'hvac' ? hvacItems : cleaningItems;
  const basePath = activeTab === 'hvac' ? '/hvac-solutions' : '/services';

  return (
    <div className="space-y-8">
      {/* Segmented Switcher */}
      <div className="flex justify-center">
        <div className="inline-flex p-1.5 rounded-2xl bg-[#DDF4FC]/70 border border-[#28A9D6]/30 shadow-xs">
          <button
            type="button"
            onClick={() => setActiveTab('cleaning')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
              activeTab === 'cleaning'
                ? 'bg-[#123B73] text-white shadow-sm'
                : 'text-[#123B73] hover:bg-white/60'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#28A9D6]" />
            <span>Duct &amp; Industrial Cleaning</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('hvac')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
              activeTab === 'hvac'
                ? 'bg-[#123B73] text-white shadow-sm'
                : 'text-[#123B73] hover:bg-white/60'
            }`}
          >
            <Wind className="w-4 h-4 text-[#28A9D6]" />
            <span>HVAC &amp; Cooling Systems</span>
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <Link
            key={item.slug}
            to={`${basePath}/${item.slug}`}
            className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 hover:border-[#28A9D6] transition-all duration-300 flex flex-col"
          >
            <div className="relative h-48 overflow-hidden bg-slate-100">
              <img
                src={item.heroImage}
                alt={item.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#123B73]/60 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-4 px-2.5 py-1 rounded-md bg-white/95 text-[#123B73] text-[11px] font-bold shadow-xs">
                {activeTab === 'hvac' ? 'HVAC Engineering' : 'Clean-Air Service'}
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-lg font-bold text-[#152C48] group-hover:text-[#087EB8] transition">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#64748B] leading-relaxed flex-1">
                {item.shortDesc}
              </p>

              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Inspection &amp; Quote</span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#123B73] group-hover:text-[#087EB8]">
                  Details <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center">
        <Link
          to={basePath}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#123B73] text-[#123B73] font-bold text-sm hover:bg-[#123B73] hover:text-white transition"
        >
          <span>
            {activeTab === 'hvac' ? 'Explore All 9 HVAC Solutions' : 'Explore All 10 Cleaning & Maintenance Services'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
