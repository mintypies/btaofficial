import { ArrowUpRight, CheckCircle2, Play } from 'lucide-react';
import { DieCutSticker, RollingPillButton } from '../components/BtaStickers';
import {
  ASSETS,
  OFFICIAL_VIDEOS,
  TRAINING_JOURNEY,
  TRAINING_PROGRAMS,
  type OfficialVideoRecord,
} from '../data/btaData';
import type { InquiryType, RouteId } from '../utils/btaLogic';

interface TrainingPageProps {
  onNavigate: (route: RouteId) => void;
  onOpenInquiry: (type: InquiryType) => void;
  onPlayVideo: (video: OfficialVideoRecord) => void;
}

export function TrainingPage({ onNavigate, onOpenInquiry, onPlayVideo }: TrainingPageProps) {
  return (
    <div className="bg-[#09090D] pt-28 pb-20 text-white sm:pt-32">
      {/* Page Hero */}
      <section className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111219] p-8 sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#3B6EF6]/15 blur-3xl" />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#3B6EF6]">
              BTA Globalˣ · Practitioner Academy
            </span>
            <DieCutSticker variant="cobalt" rotate="4deg">
              CASHFLOW · AI · CERTIFICATION
            </DieCutSticker>
          </div>
          <h1 className="mt-5 font-display text-4xl uppercase leading-[0.94] tracking-tight text-white sm:text-6xl lg:text-7xl">
            EXECUTIVE
            <br />
            <span className="text-[#E3C17C]">TRAINING &amp; LABS</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            Practitioner-led workshops, certification pathways, and applied peer labs designed to
            elevate financial resilience, AI business branding, and cross-border leadership.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <RollingPillButton
              label="Reserve Executive Seat"
              variant="gold"
              onClick={() => onOpenInquiry('training')}
              icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
            />
            <RollingPillButton
              label="Watch BTA Talk Episode"
              variant="glass"
              onClick={() => onPlayVideo(OFFICIAL_VIDEOS[9])}
              icon={<Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />}
            />
          </div>
        </div>
      </section>

      {/* 3 Core Training Tracks */}
      <section className="mx-auto mt-14 max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TRAINING_PROGRAMS.map((program, idx) => (
            <article
              key={program.id}
              className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-[#111219] p-7 transition-all hover:border-[#C9A45C]/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-xs text-[#C9A45C]">0{idx + 1}</span>
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-white/70">
                    {program.format}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl uppercase tracking-tight text-white sm:text-3xl">
                  {program.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{program.summary}</p>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {program.modules.map((mod) => (
                    <li key={mod} className="flex items-start gap-2.5 text-xs text-white/80">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]"
                        aria-hidden="true"
                      />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="text-xs text-[#E3C17C]">{program.outcome}</p>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('training')}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#09090D] transition-transform hover:scale-105 cursor-pointer"
                >
                  <span>Enquire About {program.title}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Videos & Practitioner Journey */}
      <section className="mx-auto mt-16 max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: BTA Talk & Broadcast Highlights */}
          <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#111219] lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
              <img
                src={ASSETS.proAmAwards2024}
                alt="Dr. Sangeeta Biswas leading executive community sessions"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-transparent to-transparent" />
              <button
                type="button"
                onClick={() => onPlayVideo(OFFICIAL_VIDEOS[9])}
                aria-label="Play BTA Talk with Michelle Koh"
                className="absolute right-5 bottom-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#09090D] shadow-lg transition-transform hover:scale-105 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Play BTA Talk</span>
              </button>
            </div>
            <div className="p-6 sm:p-7">
              <p className="font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[#C9A45C]">
                BTA Talk Knowledge Series
              </p>
              <h3 className="mt-2 font-syne text-xl font-bold text-white">
                Subconscious Projection &amp; Executive Mindset
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                Watch official BTA Talk conversations and regional broadcast features from our
                practitioner network across Malaysia and Singapore.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onPlayVideo(OFFICIAL_VIDEOS[10])}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white hover:border-[#C9A45C] cursor-pointer"
                >
                  Watch Sarawak TV Feature
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('events')}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/75 hover:text-white cursor-pointer"
                >
                  View Workshop Dates
                </button>
              </div>
            </div>
          </div>

          {/* Right: 2009–2026 Institutional Journey */}
          <div className="rounded-[28px] border border-white/10 bg-[#111219] p-7 sm:p-9 lg:col-span-7">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#C9A45C]">
              Institutional Pedagogy
            </p>
            <h2 className="mt-2 font-display text-3xl uppercase text-white sm:text-4xl">
              TRAINING EVOLUTION
            </h2>
            <div className="mt-6 space-y-4">
              {TRAINING_JOURNEY.map((milestone) => (
                <div
                  key={milestone.period}
                  className="rounded-[22px] border border-white/10 bg-[#09090D] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-bold text-[#E3C17C]">
                      {milestone.period}
                    </span>
                    <span className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-white/45">
                      {milestone.context}
                    </span>
                  </div>
                  <h3 className="mt-2 font-syne text-base font-bold text-white sm:text-lg">
                    {milestone.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/65 sm:text-sm">
                    {milestone.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
