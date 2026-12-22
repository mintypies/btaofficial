import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  ASSETS,
  AWARD_CATEGORIES,
  ECOSYSTEM_REGIONS,
  OFFICIAL_VIDEOS,
  type OfficialVideoRecord,
} from '../data/btaData';
import type { InquiryType, RouteId } from '../utils/btaLogic';
import { DieCutSticker, RollingPillButton } from './BtaStickers';
import { GlobalCorridorMap } from './GlobalCorridorMap';

gsap.registerPlugin(ScrollTrigger);

interface StackingCapabilitiesSectionProps {
  onNavigate: (route: RouteId) => void;
  onOpenInquiry: (type: InquiryType, awardCategory?: string) => void;
  onPlayVideo: (video: OfficialVideoRecord) => void;
}

const MANIFESTO_WORDS =
  'Beyond ordinary. Built for enduring cross-border trust — uniting visionary leaders, executive training, and global alliances.'.split(
    ' ',
  );

export function StackingCapabilitiesSection({
  onNavigate,
  onOpenInquiry,
  onPlayVideo,
}: StackingCapabilitiesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedAwardId, setSelectedAwardId] = useState(AWARD_CATEGORIES[0].id);
  const [activeRegionId, setActiveRegionId] = useState(ECOSYSTEM_REGIONS[0].id);

  const activeAward =
    AWARD_CATEGORIES.find((a) => a.id === selectedAwardId) ?? AWARD_CATEGORIES[0];
  const activeRegion =
    ECOSYSTEM_REGIONS.find((r) => r.id === activeRegionId) ?? ECOSYSTEM_REGIONS[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Scrubbed word-by-word manifesto highlight (inspired by madetodisrupt.com)
      const words = el.querySelectorAll('.bta-manifesto-word');
      if (words.length > 0) {
        gsap.fromTo(
          words,
          { opacity: 0.16, color: '#6E7485' },
          {
            opacity: 1,
            color: '#FFFFFF',
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: '.bta-manifesto-wrap',
              start: 'top 80%',
              end: 'bottom 45%',
              scrub: 0.8,
            },
          },
        );
      }

      // Subtle Apple-style recede scale on stacking cards as the next card rises over
      const cards = gsap.utils.toArray<HTMLElement>('.bta-stack-card');
      cards.forEach((card, idx) => {
        if (idx === cards.length - 1) return;
        const nextCard = cards[idx + 1];
        gsap.to(card, {
          scale: 0.95,
          opacity: 0.65,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 80%',
            end: 'top 22%',
            scrub: true,
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Core Ecosystem Capabilities"
      className="relative bg-[#09090D] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
        {/* Scrubbed Word-by-Word Manifesto Statement */}
        <div className="bta-manifesto-wrap mx-auto max-w-5xl pb-16 sm:pb-24">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#C9A45C]" aria-hidden="true" />
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
              The BTA Globalˣ Architecture
            </span>
          </div>
          <h2 className="font-syne text-3xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[54px]">
            {MANIFESTO_WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="bta-manifesto-word mr-[0.26em] inline-block text-white/20"
              >
                {word}
              </span>
            ))}
          </h2>
        </div>

        {/* 4 Apple-Smooth Sticky Stacking 50/50 Rounded Cards */}
        <div className="relative space-y-10 lg:space-y-14">
          {/* CARD 01 — EXCELLENCE AWARDS */}
          <article className="bta-stack-card sticky top-[88px] z-10 overflow-hidden rounded-[28px] border border-white/12 bg-[#050507] shadow-[0_30px_80px_rgba(0,0,0,0.7)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Visual Media */}
              <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-black p-8 lg:col-span-6 lg:min-h-[540px]">
                <img
                  src={ASSETS.awardsEmblemGold}
                  alt="Official BTA GlobalX Excellence Awards Gold Emblem"
                  className="max-h-[420px] w-full object-contain transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-black/75 px-3.5 py-1.5 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#E3C17C] backdrop-blur-md">
                    Sheraton JB · Senibong Golf Club
                  </span>
                  <button
                    type="button"
                    onClick={() => onPlayVideo(OFFICIAL_VIDEOS[4])}
                    aria-label="Play Excellence Awards 2025 Official Ceremony Film"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-semibold text-[#09090D] shadow-lg transition-transform hover:scale-105 cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Awards Film</span>
                  </button>
                </div>
              </div>

              {/* Right Content Panel */}
              <div className="relative flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12">
                <div className="absolute top-6 right-6 hidden sm:block">
                  <DieCutSticker variant="edition" rotate="7deg">
                    <span className="font-mono-tabular text-[9px] tracking-[0.16em] text-[#9B7732]">
                      HONOURS
                    </span>
                    <span className="mt-0.5 text-sm font-black text-[#09090D]">2026 EDITION</span>
                  </DieCutSticker>
                </div>

                <div>
                  <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
                    01 / 04 · Flagship Honours
                  </p>
                  <h3 className="mt-3 font-display text-3xl uppercase leading-[0.98] tracking-tight text-white sm:text-5xl">
                    EXCELLENCE
                    <br />
                    AWARDS
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
                    Formal international recognition celebrating enduring visionaries, resilient
                    founders, and community leaders embodying the Givers Get ethos.
                  </p>

                  {/* Interactive 4-Category Selector */}
                  <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Award categories">
                    {AWARD_CATEGORIES.map((cat) => {
                      const active = cat.id === activeAward.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedAwardId(cat.id)}
                          className={`rounded-full px-3.5 py-2 text-[11px] font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#C9A45C] text-[#09090D]'
                              : 'border border-white/12 bg-white/[0.04] text-white/75 hover:border-white/30 hover:text-white'
                          }`}
                        >
                          {cat.name.replace(' Award', '').replace(' Distinction', '')}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <p className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#E3C17C]">
                      {activeAward.subtitle}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-white">{activeAward.name}</p>
                    <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">
                      {activeAward.criteria}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <RollingPillButton
                    label="Submit Nomination"
                    variant="gold"
                    onClick={() => onOpenInquiry('nomination', activeAward.name)}
                    icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  />
                  <RollingPillButton
                    label="Explore Events"
                    variant="glass"
                    onClick={() => onNavigate('events')}
                  />
                </div>
              </div>
            </div>
          </article>

          {/* CARD 02 — EXECUTIVE TRAINING */}
          <article className="bta-stack-card sticky top-[102px] z-20 overflow-hidden rounded-[28px] border border-white/12 bg-[#08090F] shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative min-h-[300px] overflow-hidden bg-black lg:col-span-6 lg:min-h-[540px]">
                <img
                  src={ASSETS.proAmAwards2024}
                  alt="Dr. Sangeeta Biswas addressing participants and presenting awards at Senibong Golf Club"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-black/75 px-3.5 py-1.5 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-white/85 backdrop-blur-md">
                    Cashflow · AI Branding · BTA Talk
                  </span>
                  <button
                    type="button"
                    onClick={() => onPlayVideo(OFFICIAL_VIDEOS[9])}
                    aria-label="Play BTA Talk with Associate Michelle Koh"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-semibold text-[#09090D] shadow-lg transition-transform hover:scale-105 cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Watch BTA Talk</span>
                  </button>
                </div>
              </div>

              <div className="relative flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12">
                <div className="absolute top-6 right-6 hidden sm:block">
                  <DieCutSticker variant="cobalt" rotate="-6deg">
                    DR. ABANG ABU · AI LABS
                  </DieCutSticker>
                </div>

                <div>
                  <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#3B6EF6]">
                    02 / 04 · Practitioner Mastery
                  </p>
                  <h3 className="mt-3 font-display text-3xl uppercase leading-[0.98] tracking-tight text-white sm:text-5xl">
                    EXECUTIVE
                    <br />
                    TRAINING
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
                    Hands-on executive workshops and applied studios engineered for measurable
                    commercial resilience — never passive lecture halls.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {[
                      {
                        label: 'Cashflow Clinic',
                        detail: 'Keynote framework with Dr. Abang Abu at Senibong Golf Club.',
                      },
                      {
                        label: 'AI Branding',
                        detail: 'Modern commercial positioning and profit acceleration seminars.',
                      },
                      {
                        label: 'Certification',
                        detail: 'Recognised BTA Globalˣ practitioner credentials & peer labs.',
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                      >
                        <p className="font-syne text-sm font-bold text-[#E3C17C]">{item.label}</p>
                        <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <RollingPillButton
                    label="Reserve Training Seat"
                    variant="gold"
                    onClick={() => onOpenInquiry('training')}
                    icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  />
                  <RollingPillButton
                    label="View All Curricula"
                    variant="glass"
                    onClick={() => onNavigate('training')}
                  />
                </div>
              </div>
            </div>
          </article>

          {/* CARD 03 — CO-MARKETING ALLIANCES */}
          <article className="bta-stack-card sticky top-[116px] z-30 overflow-hidden rounded-[28px] border border-white/12 bg-[#090B12] shadow-[0_30px_80px_rgba(0,0,0,0.8)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative min-h-[300px] overflow-hidden bg-black lg:col-span-6 lg:min-h-[540px]">
                <img
                  src={ASSETS.sheratonShowcase2026}
                  alt="Partner exhibition and brand showcase at BTA GlobalX 3rd Anniversary at Sheraton Johor Bahru"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-black/75 px-3.5 py-1.5 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#E3C17C] backdrop-blur-md">
                    KWC Asia Pacific · TNC · Pavilions
                  </span>
                  <button
                    type="button"
                    onClick={() => onPlayVideo(OFFICIAL_VIDEOS[3])}
                    aria-label="Play 3rd Anniversary Partner & Brand Showcase film"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-semibold text-[#09090D] shadow-lg transition-transform hover:scale-105 cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Showcase Film</span>
                  </button>
                </div>
              </div>

              <div className="relative flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12">
                <div className="absolute top-6 right-6 hidden sm:block">
                  <DieCutSticker variant="gold" rotate="5deg">
                    GIVERS GET ALLIANCE
                  </DieCutSticker>
                </div>

                <div>
                  <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
                    03 / 04 · Strategic Growth
                  </p>
                  <h3 className="mt-3 font-display text-3xl uppercase leading-[0.98] tracking-tight text-white sm:text-5xl">
                    CO-MARKETING
                    <br />
                    ALLIANCES
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
                    High-trust joint brand campaigns, Sheraton exhibition pavilions, stage
                    sponsorships, and cross-border launches uniting ASEAN, Gulf, and UK brands.
                  </p>

                  <ul className="mt-6 space-y-3">
                    {[
                      'Direct exhibitor pavilions at Sheraton Johor Bahru & Senibong Golf Club',
                      'Cultural & broadcast collaborations with KWC Asia Pacific & The New Channel (TNC)',
                      'Cross-border product launches across Malaysia, Singapore, Dubai, and London',
                    ].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-white/80 sm:text-sm"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A45C]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <RollingPillButton
                    label="Propose Alliance"
                    variant="gold"
                    onClick={() => onOpenInquiry('partnership')}
                    icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  />
                  <RollingPillButton
                    label="Co-Marketing Portfolio"
                    variant="glass"
                    onClick={() => onNavigate('co-marketing')}
                  />
                </div>
              </div>
            </div>
          </article>

          {/* CARD 04 — TRI-CONTINENTAL CORRIDORS */}
          <article className="bta-stack-card sticky top-[130px] z-40 overflow-hidden rounded-[28px] border border-white/12 bg-[#07080E] shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="min-h-[360px] lg:col-span-6 lg:min-h-[540px]">
                <GlobalCorridorMap
                  activeRegionId={activeRegionId}
                  onSelectRegion={setActiveRegionId}
                />
              </div>

              <div className="relative flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12">
                <div className="absolute top-6 right-6 hidden sm:block">
                  <DieCutSticker variant="white" rotate="-5deg">
                    3 CONTINENTS
                  </DieCutSticker>
                </div>

                <div>
                  <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#3B6EF6]">
                    04 / 04 · Live Global Network
                  </p>
                  <h3 className="mt-3 font-display text-3xl uppercase leading-[0.98] tracking-tight text-white sm:text-5xl">
                    GLOBAL
                    <br />
                    CORRIDORS
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
                    Select any hub on the live orbital corridor map to inspect our active presence
                    across Southeast Asia, the Middle East, and Europe.
                  </p>

                  {/* Interactive Region Detail Card */}
                  <div className="mt-6 rounded-2xl border border-[#3B6EF6]/30 bg-[#3B6EF6]/[0.07] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-syne text-lg font-bold text-white">
                        {activeRegion.name}
                      </span>
                      <span className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#E3C17C]">
                        {activeRegion.role}
                      </span>
                    </div>
                    <p className="mt-1 font-mono-tabular text-xs text-white/60">
                      {activeRegion.hubs}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-white/80 sm:text-sm">
                      {activeRegion.focus}
                    </p>
                    <p className="mt-3 border-t border-white/10 pt-3 text-[11px] text-[#E3C17C]">
                      {activeRegion.highlight}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <RollingPillButton
                    label="Our Mission & Profile"
                    variant="gold"
                    onClick={() => onNavigate('mission')}
                    icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  />
                  <RollingPillButton
                    label="Watch UK Tour Film"
                    variant="glass"
                    onClick={() => onPlayVideo(OFFICIAL_VIDEOS[11])}
                    icon={<Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />}
                  />
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
