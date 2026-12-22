import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { ASSETS, COMPANY_INFO } from '../data/btaData';
import {
  NAV_ITEMS,
  validateNewsletterEmail,
  type InquiryType,
  type RouteId,
} from '../utils/btaLogic';
import { RollingPillButton } from './BtaStickers';

interface FooterProps {
  onNavigate: (route: RouteId) => void;
  onOpenInquiry: (type: InquiryType) => void;
}

export function Footer({ onNavigate, onOpenInquiry }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = validateNewsletterEmail(email);
    if (!res.valid) {
      setError(res.errors.email ?? 'Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-[#050507] pt-24 pb-28 text-white">
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Monumental Rounded Obsidian Invitation Card */}
        <div className="relative overflow-hidden rounded-[32px] border border-white/12 bg-gradient-to-br from-[#131624] via-[#0D0F18] to-[#09090D] p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#3B6EF6]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#C9A45C]/12 blur-3xl"
          />

          <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#E3C17C]">
                BTA Globalˣ Secretariat · {COMPANY_INFO.hubs}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4.35rem)] uppercase leading-[0.96] tracking-tight text-white">
                Ready to build trust beyond borders?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">
                Partner with BTA Globalˣ across Excellence Awards galas, practitioner-led executive
                training, and cross-border co-marketing alliances.
              </p>
            </div>

            <div className="shrink-0">
              <RollingPillButton
                label="Connect With Secretariat"
                variant="gold"
                onClick={() => onOpenInquiry('membership')}
                className="!min-h-[54px] !px-8 !text-xs"
                icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              />
            </div>
          </div>
        </div>

        {/* Structured 4-Column Directory */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/10 pt-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Legal */}
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="BTA GlobalX Home"
              className="inline-block"
            >
              <img
                src={ASSETS.logo}
                alt="BTA GlobalX — Excellence Together"
                className="h-11 w-auto object-contain brightness-0 invert"
              />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {COMPANY_INFO.tagline}. Connecting entrepreneurs, executive cohorts, and strategic
              partners across {COMPANY_INFO.regions.join(', ')}.
            </p>
            <p className="mt-4 font-mono-tabular text-[11px] text-white/45">
              {COMPANY_INFO.legalName} · Reg. {COMPANY_INFO.registrationNumber}
            </p>
          </div>

          {/* Directory */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#C9A45C]">
              Directory
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contacts & Official Channels */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#C9A45C]">
              Contacts
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2.5 font-mono-tabular transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5 text-white/60">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                <span>{COMPANY_INFO.hubs}</span>
              </li>
            </ul>

            <h3 className="mt-7 font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#C9A45C]">
              Official Channels
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={COMPANY_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#C9A45C] hover:text-[#E3C17C]"
              >
                <Youtube className="h-3.5 w-3.5" aria-hidden="true" />
                <span>YouTube</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#C9A45C] hover:text-[#E3C17C]"
              >
                <span>Facebook</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Rounded Newsletter Capsule */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#C9A45C]">
              Dispatch &amp; Calendar
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Receive confirmed summit dates, executive workshops, and Excellence Awards windows.
            </p>

            {subscribed ? (
              <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-[#C9A45C]/40 bg-[#C9A45C]/10 px-4 py-3 text-xs text-[#E3C17C]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>You are registered for BTA Globalˣ dispatches.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5" noValidate>
                <label htmlFor="footer-email" className="sr-only">
                  Email address for newsletter
                </label>
                <div className="flex items-center rounded-full border border-white/15 bg-white/[0.05] p-1.5 focus-within:border-[#C9A45C]">
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="name@company.com"
                    className="w-full min-w-0 bg-transparent px-4 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#C9A45C] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#09090D] transition-colors hover:bg-[#E3C17C] cursor-pointer whitespace-nowrap"
                  >
                    <span>Join</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
                {error && <p className="mt-2 px-2 text-xs text-[#F59E0B]">{error}</p>}
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} BTA Globalˣ ({COMPANY_INFO.legalName}). All rights reserved.</p>
          <p className="font-mono-tabular text-[11px]">
            Incorporated {COMPANY_INFO.incorporatedDate} · {COMPANY_INFO.jurisdiction}
          </p>
        </div>
      </div>
    </footer>
  );
}
