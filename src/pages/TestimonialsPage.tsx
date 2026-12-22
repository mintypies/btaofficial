import { ArrowUpRight, Play, Quote } from 'lucide-react';
import { DieCutSticker, RollingPillButton } from '../components/BtaStickers';
import {
  NOTABLE_ASSOCIATES,
  OFFICIAL_VIDEOS,
  TESTIMONIAL_VOICES,
  type OfficialVideoRecord,
} from '../data/btaData';
import type { InquiryType } from '../utils/btaLogic';

interface TestimonialsPageProps {
  onOpenInquiry: (type: InquiryType) => void;
  onPlayVideo: (video: OfficialVideoRecord) => void;
}

export function TestimonialsPage({ onOpenInquiry, onPlayVideo }: TestimonialsPageProps) {
  return (
    <div className="bg-[#09090D] pt-28 pb-20 text-white sm:pt-32">
      {/* Page Hero */}
      <section className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111219] p-8 sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#C9A45C]/15 blur-3xl" />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
              BTA Globalˣ · Community Perspectives
            </span>
            <DieCutSticker variant="gold" rotate="3deg">
              GIVERS GET ETHOS
            </DieCutSticker>
          </div>
          <h1 className="mt-5 font-display text-4xl uppercase leading-[0.94] tracking-tight text-white sm:text-6xl lg:text-7xl">
            PARTNER VOICES &amp;
            <br />
            <span className="text-[#E3C17C]">ASSOCIATES</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            Reflections from co-marketing partners, Cashflow Workshop entrepreneurs, KWC Malaysia
            collaborators, and international forum delegates across three continents.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <RollingPillButton
              label="Join The Ecosystem"
              variant="gold"
              onClick={() => onOpenInquiry('membership')}
              icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
            />
            <RollingPillButton
              label="Watch Profile Film"
              variant="glass"
              onClick={() => onPlayVideo(OFFICIAL_VIDEOS[0])}
              icon={<Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />}
            />
          </div>
        </div>
      </section>

      {/* 4 Cohort Perspectives Grid */}
      <section className="mx-auto mt-14 max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {TESTIMONIAL_VOICES.map((voice) => (
            <article
              key={voice.id}
              className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-[#111219] p-7 sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C9A45C]/15 font-mono-tabular text-xs font-bold text-[#E3C17C] ring-1 ring-[#C9A45C]/40">
                    {voice.monogram}
                  </span>
                  <Quote className="h-6 w-6 text-white/20" aria-hidden="true" />
                </div>
                <blockquote className="mt-6 font-syne text-lg font-medium leading-relaxed text-white sm:text-xl">
                  “{voice.quote}”
                </blockquote>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="text-sm font-bold text-white">{voice.name}</p>
                <p className="mt-0.5 text-xs text-[#E3C17C]">{voice.role}</p>
                <p className="mt-1 font-mono-tabular text-[11px] text-white/50">{voice.context}</p>
                <p className="mt-3 rounded-xl border border-white/8 bg-[#09090D] px-3.5 py-2.5 text-xs text-white/75">
                  <span className="font-semibold text-white">Outcome: </span>
                  {voice.outcome}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Verified Notable Associates Registry */}
      <section className="mx-auto mt-16 max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <div className="rounded-[32px] border border-white/10 bg-[#111219] p-7 sm:p-10 lg:p-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
                Official Profile Video Roster
              </p>
              <h2 className="mt-2 font-display text-3xl uppercase text-white sm:text-4xl">
                NOTABLE ASSOCIATES
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onPlayVideo(OFFICIAL_VIDEOS[0])}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#09090D] transition-transform hover:scale-105 cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Play Official Profile Video</span>
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {NOTABLE_ASSOCIATES.map((name, idx) => (
              <div
                key={name}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#09090D] px-5 py-4"
              >
                <span className="font-syne text-sm font-semibold text-white">{name}</span>
                <span className="font-mono-tabular text-[10px] text-[#C9A45C]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
