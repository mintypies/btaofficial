import { ArrowUpRight, Play, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ASSETS, COMPANY_INFO, OFFICIAL_VIDEOS, type OfficialVideoRecord } from '../data/btaData';
import { NAV_ITEMS, type InquiryType, type RouteId } from '../utils/btaLogic';
import { RollingPillButton } from './BtaStickers';

interface HeaderProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  onOpenInquiry: (type: InquiryType) => void;
  onPlayVideo: (video: OfficialVideoRecord) => void;
  scrollProgress: number;
}

export function Header({
  currentRoute,
  onNavigate,
  onOpenInquiry,
  onPlayVideo,
  scrollProgress,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const handleLinkClick = (route: RouteId) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  return (
    <>
      {/* Minimal Floating Obsidian Glass Top Pill Bar (matches approved Mockup 01) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 lg:px-10">
        <div className="pointer-events-auto relative mx-auto flex h-[64px] max-w-[1380px] items-center justify-between gap-6 overflow-hidden rounded-full border border-white/12 bg-[#0D0E14]/78 px-4 shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6">
          {/* Zone 1: Brand Emblem */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            aria-label="BTA GlobalX Home"
            className="flex shrink-0 items-center transition-opacity hover:opacity-85 whitespace-nowrap"
          >
            <img
              src={ASSETS.logo}
              alt="BTA GlobalX — Excellence Together"
              className="h-9 w-auto object-contain brightness-0 invert sm:h-10"
            />
          </a>

          {/* Zone 2: Clean Single-Line Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.id;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`text-[13px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-[#E3C17C]' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Compact center / Menu hint on tablet/mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="text-xs font-medium tracking-[0.08em] uppercase text-white/70 transition-colors hover:text-white lg:hidden cursor-pointer whitespace-nowrap"
          >
            / Menu
          </button>

          {/* Zone 3: Single Primary Rolling Pill Action */}
          <div className="flex shrink-0 items-center">
            <RollingPillButton
              label="Partner With Us"
              variant="glass"
              onClick={() => onOpenInquiry('membership')}
              className="!min-h-[40px] !px-5 !py-2 !text-[11px]"
              icon={<ArrowUpRight className="h-3.5 w-3.5 text-[#E3C17C]" aria-hidden="true" />}
            />
          </div>

          {/* Ultra-subtle scroll hairline inside capsule bottom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 bottom-0 left-6 h-[1.5px] overflow-hidden bg-white/[0.04]"
          >
            <div
              className="h-full origin-left bg-gradient-to-r from-[#3B6EF6] via-[#C9A45C] to-[#E3C17C] transition-transform duration-150 ease-out"
              style={{ transform: `scaleX(${Math.min(Math.max(scrollProgress, 0), 1)})` }}
            />
          </div>
        </div>
      </header>

      {/* Floating Bottom Frosted Glass Dock ("Menu =") — inspired by omeduogroningen.nl */}
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4">
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close full navigation menu' : 'Open full navigation menu'}
          className="pointer-events-auto inline-flex h-[44px] items-center gap-6 rounded-full border border-white/15 bg-[#12131B]/88 px-6 text-xs font-medium tracking-[0.04em] text-white shadow-[0_14px_38px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-all duration-300 hover:border-[#C9A45C]/60 hover:bg-[#191B26] cursor-pointer whitespace-nowrap"
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <span className="flex flex-col gap-[4px]" aria-hidden="true">
            <span
              className={`block h-[1.5px] w-4 bg-white transition-transform duration-300 ${
                menuOpen ? 'translate-y-[2.75px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[1.5px] w-4 bg-white transition-transform duration-300 ${
                menuOpen ? '-translate-y-[2.75px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      {/* Full-Screen Kinetic Overlay Menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#09090D]/96 px-6 py-8 backdrop-blur-2xl sm:px-10 lg:px-16"
        >
          <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between">
            <img
              src={ASSETS.logo}
              alt="BTA GlobalX"
              className="h-10 w-auto object-contain brightness-0 invert"
            />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white hover:text-[#09090D] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-12 py-8 lg:grid-cols-12">
            <nav className="flex flex-col gap-3 lg:col-span-7" aria-label="Full Screen Navigation">
              {NAV_ITEMS.map((item, idx) => {
                const active = currentRoute === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`group flex items-baseline gap-5 py-1 transition-colors ${
                      active ? 'text-[#E3C17C]' : 'text-white hover:text-[#E3C17C]'
                    }`}
                  >
                    <span className="font-mono-tabular text-xs text-white/35">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-3xl uppercase tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl">
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="space-y-6 rounded-[28px] border border-white/10 bg-[#111219] p-7 lg:col-span-5">
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#C9A45C]">
                Official Screening &amp; Secretariat
              </p>
              <p className="text-sm leading-relaxed text-white/75">
                {COMPANY_INFO.legalName} ({COMPANY_INFO.registrationNumber}) — connecting leaders
                across Malaysia, Singapore, the Middle East, and Europe.
              </p>
              <div className="flex flex-wrap gap-3">
                <RollingPillButton
                  label="Watch Profile Film"
                  variant="gold"
                  onClick={() => {
                    setMenuOpen(false);
                    onPlayVideo(OFFICIAL_VIDEOS[0]);
                  }}
                  icon={<Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />}
                />
                <RollingPillButton
                  label="Partner With Us"
                  variant="glass"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenInquiry('membership');
                  }}
                  icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                />
              </div>
              <div className="border-t border-white/10 pt-5 text-xs text-white/60">
                <p>{COMPANY_INFO.email} · {COMPANY_INFO.phone}</p>
                <div className="mt-3 flex items-center gap-5">
                  <a
                    href={COMPANY_INFO.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/80 underline-offset-4 hover:text-[#E3C17C] hover:underline"
                  >
                    YouTube @BTAGlobalx
                  </a>
                  <a
                    href={COMPANY_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/80 underline-offset-4 hover:text-[#E3C17C] hover:underline"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[1380px] flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-white/45">
            <span>{COMPANY_INFO.hubs}</span>
            <span className="font-mono-tabular">Incorporated {COMPANY_INFO.incorporatedDate}</span>
          </div>
        </div>
      )}
    </>
  );
}
