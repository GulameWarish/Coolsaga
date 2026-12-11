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
        <div className="inline-flex p-1.5 rounded-2xl bg-[#F6F8FA] border border-slate-200 shadow-xs">
          <button
            type="button"
            onClick={() => setActiveTab('cleaning')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
              activeTab === 'cleaning'
                ? 'bg-[#0F4C81] text-white shadow-sm'
                : 'text-[#111827] hover:bg-white'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Duct &amp; Industrial Cleaning</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('hvac')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
              activeTab === 'hvac'
                ? 'bg-[#0F4C81] text-white shadow-sm'
                : 'text-[#111827] hover:bg-white'
            }`}
          >
            <Wind className="w-4 h-4" />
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
            className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-[#0F4C81] transition-all duration-300 flex flex-col"
          >
            <div className="relative h-48 overflow-hidden bg-slate-100">
              <img
                src={item.heroImage}
                alt={item.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488] mb-1">
                {activeTab === 'hvac' ? 'HVAC Engineering' : 'Clean-Air Service'}
              </span>
              <h3 className="text-lg font-bold text-[#111827] group-hover:text-[#0F4C81] transition">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#4B5563] leading-relaxed flex-1">
                {item.shortDesc}
              </p>

              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0D9488]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Inspection &amp; Quote</span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F4C81]">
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
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#0F4C81] text-[#0F4C81] font-bold text-sm hover:bg-[#0F4C81] hover:text-white transition"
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
