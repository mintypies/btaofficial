import { ArrowUpRight, Bookmark, Check, Quote } from 'lucide-react';
import { useState } from 'react';
import { DieCutSticker, RollingPillButton } from '../components/BtaStickers';
import { HorizontalCinemaSection } from '../components/HorizontalCinemaSection';
import { LiveScreeningStudio } from '../components/LiveScreeningStudio';
import { OrbitalGlobeSection } from '../components/OrbitalGlobeSection';
import { OrbitingHeroSection } from '../components/OrbitingHeroSection';
import { StackingCapabilitiesSection } from '../components/StackingCapabilitiesSection';
import {
  ANNIVERSARY_AGENDA,
  ASSETS,
  COMPANY_INFO,
  NOTABLE_ASSOCIATES,
  TESTIMONIAL_VOICES,
  type AgendaSlot,
  type OfficialVideoRecord,
} from '../data/btaData';
import type { InquiryType, RouteId } from '../utils/btaLogic';

interface HomePageProps {
  onNavigate: (route: RouteId) => void;
  onOpenInquiry: (type: InquiryType, awardCategory?: string) => void;
  onPlayVideo: (video: OfficialVideoRecord) => void;
  bookmarkedSlots: string[];
  onToggleBookmark: (slotId: string) => void;
}

type AgendaTrackFilter = 'All' | AgendaSlot['track'];

const TRACK_FILTERS: AgendaTrackFilter[] = [
  'All',
  'Leadership',
  'AI & Strategy',
  'Culture & Stage',
  'Gala & Dining',
];

export function HomePage({
  onNavigate,
  onOpenInquiry,
  onPlayVideo,
  bookmarkedSlots,
  onToggleBookmark,
}: HomePageProps) {
  const [selectedTrack, setSelectedTrack] = useState<AgendaTrackFilter>('All');
  const [activeVoiceIndex, setActiveVoiceIndex] = useState(0);

  const visibleSlots =
    selectedTrack === 'All'
      ? ANNIVERSARY_AGENDA
      : ANNIVERSARY_AGENDA.filter((slot) => slot.track === selectedTrack);

  const activeVoice = TESTIMONIAL_VOICES[activeVoiceIndex] ?? TESTIMONIAL_VOICES[0];

  return (
    <div className="bg-[#09090D] text-white">
      {/* 1. Approved Mockup 01 — Orbiting Hero Architecture */}
      <OrbitingHeroSection onOpenInquiry={onOpenInquiry} onPlayVideo={onPlayVideo} />

      {/* 2. Approved Mockup 02 — Orbital Wireframe Globe & Staggered Event Collage */}
      <OrbitalGlobeSection onPlayVideo={onPlayVideo} />

      {/* 3. Approved Mockup 03 — Diagonal Kinetic Ribbon & Pinned Horizontal Cinema */}
      <HorizontalCinemaSection onPlayVideo={onPlayVideo} />

      {/* 4. Approved Mockup 04 — Scrubbed Manifesto & 4 Sticky Stacking Rounded Cards */}
      <StackingCapabilitiesSection
        onNavigate={onNavigate}
        onOpenInquiry={onOpenInquiry}
        onPlayVideo={onPlayVideo}
      />

      {/* 5. Interactive Embedded @BTAGlobalx Screening Studio (All 12 Verified YouTube Films) */}
      <LiveScreeningStudio onOpenFullTheater={onPlayVideo} />

      {/* 6. Full-Day Anniversary Programme Builder (Persistent Bookmarking) */}
      <section
        aria-label="Full-Day Anniversary Programme"
        className="relative bg-[#09090D] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
          <div className="rounded-[32px] border border-white/10 bg-[#111219] p-7 sm:p-10 lg:p-14">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
                  12-Hour Flagship Architecture · Senibong &amp; Sheraton Standard
                </p>
                <h2 className="mt-3 font-display text-3xl uppercase leading-[0.96] tracking-tight text-white sm:text-5xl">
                  ANNIVERSARY
                  <br />
                  <span className="text-white/45">PROGRAMME</span>
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span
                  data-testid="saved-sessions-count"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/40 bg-[#C9A45C]/12 px-4 py-2 font-mono-tabular text-xs font-semibold text-[#E3C17C]"
                >
                  <Bookmark className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>
                    Saved Sessions: {bookmarkedSlots.length} / {ANNIVERSARY_AGENDA.length}
                  </span>
                </span>
                <RollingPillButton
                  label="Full Events Archive"
                  variant="glass"
                  onClick={() => onNavigate('events')}
                  icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                />
              </div>
            </div>

            {/* Track Filters */}
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Programme tracks">
              {TRACK_FILTERS.map((track) => {
                const active = selectedTrack === track;
                return (
                  <button
                    key={track}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedTrack(track)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-white text-[#09090D]'
                        : 'border border-white/12 bg-white/[0.04] text-white/70 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {track}
                  </button>
                );
              })}
            </div>

            {/* Session Cards */}
            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
              {visibleSlots.map((slot) => {
                const saved = bookmarkedSlots.includes(slot.id);
                return (
                  <div
                    key={slot.id}
                    className={`flex flex-col justify-between rounded-[22px] border p-5 transition-all ${
                      saved
                        ? 'border-[#C9A45C]/50 bg-[#C9A45C]/[0.07]'
                        : 'border-white/10 bg-[#09090D]/80 hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E3C17C]">
                          {slot.time}
                        </span>
                        <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-medium text-white/70">
                          {slot.track}
                        </span>
                      </div>
                      <h3 className="mt-3 font-syne text-base font-bold text-white sm:text-lg">
                        {slot.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">
                        {slot.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
                      <span className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-white/40">
                        {saved ? 'In Your Personal Schedule' : 'Tap to Bookmark'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(slot.id)}
                        aria-pressed={saved}
                        aria-label={
                          saved
                            ? `Remove ${slot.title} from saved schedule`
                            : `Save ${slot.title} to schedule`
                        }
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                          saved
                            ? 'bg-[#C9A45C] text-[#09090D]'
                            : 'border border-white/15 bg-white/[0.05] text-white hover:border-[#C9A45C]'
                        }`}
                      >
                        {saved ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Saved</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Save</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Founder Spotlight, Partner Voices & Notable Associates */}
      <section
        aria-label="Founder, Partner Voices and Notable Associates"
        className="relative bg-[#09090D] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left 7 cols: Founder & Ethos Card */}
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#111219] p-7 sm:p-10 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#C9A45C]">
                  Leadership &amp; Ethos
                </span>
                <DieCutSticker variant="gold" rotate="3deg" className="!px-3.5 !py-1.5 !text-[10px]">
                  GIVERS GET
                </DieCutSticker>
              </div>

              <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                <div className="overflow-hidden rounded-[22px] border border-white/12 sm:col-span-5">
                  <img
                    src={ASSETS.kwcPress2025}
                    alt="H.E. Amb. Dr. Sangeeta Biswas with regional partners at Senibong Golf Club"
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7">
                  <h2 className="font-syne text-2xl font-bold text-white sm:text-3xl">
                    {COMPANY_INFO.founderName}
                  </h2>
                  <p className="mt-1 font-mono-tabular text-xs text-[#E3C17C]">
                    {COMPANY_INFO.founderTitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/70">
                    “True business longevity is never built on short-term transactions. At BTA
                    Globalˣ, our Givers Get ethos brings entrepreneurs, mentors, and regional
                    institutions together to create compounding value across borders.”
                  </p>
                </div>
              </div>

              {/* 13 Verified Notable Associates Pill Cloud */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-white/45">
                  Verified Notable Associates ({NOTABLE_ASSOCIATES.length})
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {NOTABLE_ASSOCIATES.map((name) => (
                    <span
                      key={name}
                      className="rounded-full border border-white/10 bg-[#09090D] px-3.5 py-1.5 text-xs font-medium text-white/80"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 5 cols: Interactive Cohort & Partner Voices */}
            <div className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-[#111219] p-7 sm:p-10 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#3B6EF6]">
                    Community Voices
                  </span>
                  <Quote className="h-6 w-6 text-[#C9A45C]/60" aria-hidden="true" />
                </div>

                <blockquote className="mt-6 font-syne text-lg font-medium leading-relaxed text-white sm:text-xl">
                  “{activeVoice.quote}”
                </blockquote>

                <div className="mt-6 rounded-2xl border border-white/8 bg-[#09090D]/80 p-4">
                  <p className="text-sm font-semibold text-white">{activeVoice.name}</p>
                  <p className="mt-0.5 text-xs text-[#E3C17C]">{activeVoice.role}</p>
                  <p className="mt-1 font-mono-tabular text-[11px] text-white/50">
                    {activeVoice.context}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex items-center gap-2" role="tablist" aria-label="Select partner voice">
                  {TESTIMONIAL_VOICES.map((voice, idx) => {
                    const active = idx === activeVoiceIndex;
                    return (
                      <button
                        key={voice.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`Read quote from ${voice.name}`}
                        onClick={() => setActiveVoiceIndex(idx)}
                        className={`flex h-10 w-10 items-center justify-center rounded-full font-mono-tabular text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#C9A45C] text-[#09090D]'
                            : 'border border-white/15 bg-white/[0.04] text-white/70 hover:border-white/40 hover:text-white'
                        }`}
                      >
                        {voice.monogram}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('testimonials')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E3C17C] transition-colors hover:text-white cursor-pointer"
                >
                  <span>All Voices</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
