import { ArrowUpRight, CheckCircle2, Play } from 'lucide-react';
import { DieCutSticker, RollingPillButton } from '../components/BtaStickers';
import {
  COMARKETING_HIGHLIGHTS,
  COMARKETING_SERVICES,
  OFFICIAL_VIDEOS,
  type OfficialVideoRecord,
} from '../data/btaData';
import type { InquiryType } from '../utils/btaLogic';

interface CoMarketingPageProps {
  onOpenInquiry: (type: InquiryType) => void;
  onPlayVideo: (video: OfficialVideoRecord) => void;
}

export function CoMarketingPage({ onOpenInquiry, onPlayVideo }: CoMarketingPageProps) {
  return (
    <div className="bg-[#09090D] pt-28 pb-20 text-white sm:pt-32">
      {/* Page Hero */}
      <section className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111219] p-8 sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#C9A45C]/15 blur-3xl" />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
              BTA Globalˣ · Cross-Border Brand Alliances
            </span>
            <DieCutSticker variant="gold" rotate="-4deg">
              ASIA · GULF · EUROPE
            </DieCutSticker>
          </div>
          <h1 className="mt-5 font-display text-4xl uppercase leading-[0.94] tracking-tight text-white sm:text-6xl lg:text-7xl">
            CO-MARKETING
            <br />
            <span className="text-[#E3C17C]">STRATEGIC ALLIANCES</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            Shared exhibition pavilions, flagship gala sponsorships, UK &amp; Dubai brand launches,
            and cultural media collaborations engineered on long-term trust.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <RollingPillButton
              label="Propose Brand Alliance"
              variant="gold"
              onClick={() => onOpenInquiry('partnership')}
              icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
            />
            <RollingPillButton
              label="Watch Partner Showcase Film"
              variant="glass"
              onClick={() => onPlayVideo(OFFICIAL_VIDEOS[3])}
              icon={<Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />}
            />
          </div>
        </div>
      </section>

      {/* 3 Core Co-Marketing Models */}
      <section className="mx-auto mt-14 max-w-[1340px] space-y-6 px-4 sm:px-6 lg:px-10">
        {COMARKETING_SERVICES.map((service) => (
          <article
            key={service.index}
            className="overflow-hidden rounded-[28px] border border-white/10 bg-[#111219]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative min-h-[260px] overflow-hidden bg-black lg:col-span-5">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
                <div>
                  <span className="font-mono-tabular text-xs font-bold text-[#C9A45C]">
                    {service.index} · ALLIANCE MODEL
                  </span>
                  <h2 className="mt-2 font-syne text-2xl font-bold text-white sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{service.summary}</p>
                  <ul className="mt-5 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs text-white/80 sm:text-sm">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry('partnership')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#C9A45C] hover:text-[#E3C17C] cursor-pointer"
                  >
                    <span>Discuss Sponsorship &amp; Pavilions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Asymmetric Showcase Highlights */}
      <section className="mx-auto mt-16 max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
          Real Partnership Record
        </p>
        <h2 className="mt-2 font-display text-3xl uppercase text-white sm:text-5xl">
          SHOWCASE HIGHLIGHTS
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {COMARKETING_HIGHLIGHTS.map((card) => (
            <article
              key={card.id}
              className={`overflow-hidden rounded-[28px] border border-white/10 bg-[#111219] ${
                card.span === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5'
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/70 px-3 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[#E3C17C] backdrop-blur-md">
                  {card.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-syne text-xl font-bold text-white">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{card.description}</p>
                <p className="mt-4 font-mono-tabular text-[11px] text-[#C9A45C]">{card.partners}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
