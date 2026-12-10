import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, ExternalLink } from 'lucide-react';
import SEO from '../../components/common/SEO';
import { COMPANY, buildWhatsAppUrl } from '../../config/company';
import GeneralContactForm from '../../components/forms/GeneralContactForm';
import QuoteRequestForm from '../../components/forms/QuoteRequestForm';

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState('contact');

  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact CoolSaga in Moraiya, Sanand, Ahmedabad for HVAC equipment supply, installation, maintenance, and robotic duct cleaning."
        path="/contact"
      />

      <section className="bg-[#123B73] text-white py-14">
        <div className="cs-container max-w-3xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white/15 text-[#DDF4FC] mb-3">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">Contact CoolSaga</h1>
          <p className="mt-3 text-slate-200 text-base sm:text-lg">
            Reach our engineering and customer support desk in Ahmedabad for equipment quotes,
            site inspections, or duct cleaning bookings.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#F5F9FC]">
        <div className="cs-container grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
              <img
                src={COMPANY.logo}
                alt={`${COMPANY.name} — ${COMPANY.tagline}`}
                className="h-16 w-auto object-contain"
              />

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#087EB8] shrink-0 mt-1" />
                <div>
                  <h2 className="text-sm font-bold text-[#123B73]">Official Office Address</h2>
                  <p className="text-sm text-[#64748B] leading-relaxed mt-1">{COMPANY.address.full}</p>
                  <a
                    href={COMPANY.address.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087EB8] hover:underline mt-2"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#087EB8] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold text-[#123B73]">Phone Numbers</h2>
                  <div className="mt-1 space-y-1 text-sm">
                    <a
                      href={`tel:${COMPANY.phones.primaryRaw}`}
                      className="block text-[#152C48] font-semibold hover:text-[#087EB8]"
                    >
                      {COMPANY.phones.primary}
                    </a>
                    <a
                      href={`tel:${COMPANY.phones.secondaryRaw}`}
                      className="block text-[#152C48] font-semibold hover:text-[#087EB8]"
                    >
                      {COMPANY.phones.secondary}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#087EB8] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold text-[#123B73]">Official Email</h2>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-sm text-[#152C48] font-semibold hover:text-[#087EB8] mt-1 block"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] text-white text-sm font-bold hover:bg-[#1ebe5d] transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat with Us on WhatsApp</span>
              </a>
            </div>

            {/* Embedded Google Map */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="px-4 py-3 border-b border-slate-200 text-xs font-bold text-[#123B73]">
                Location Map — Satyam Arcade Building, Moraiya, Ahmedabad
              </div>
              <iframe
                title="CoolSaga Office Location Map"
                src={COMPANY.address.mapsEmbedUrl}
                className="w-full h-64 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Forms Column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
              <div className="flex gap-2 border-b border-slate-200 pb-4 mb-6">
                <button
                  type="button"
                  onClick={() => setActiveTab('contact')}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                    activeTab === 'contact'
                      ? 'bg-[#123B73] text-white'
                      : 'bg-[#F5F9FC] text-[#152C48] hover:bg-slate-100'
                  }`}
                >
                  General Contact Form
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('quote')}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                    activeTab === 'quote'
                      ? 'bg-[#123B73] text-white'
                      : 'bg-[#F5F9FC] text-[#152C48] hover:bg-slate-100'
                  }`}
                >
                  Request a Quote
                </button>
              </div>

              {activeTab === 'contact' ? <GeneralContactForm /> : <QuoteRequestForm />}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
