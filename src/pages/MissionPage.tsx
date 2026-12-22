import { ArrowUpRight, Building2, Globe2, Play } from 'lucide-react';
import { useState } from 'react';
import { DieCutSticker, GoldSealSticker, RollingPillButton } from '../components/BtaStickers';
import { GlobalCorridorMap } from '../components/GlobalCorridorMap';
import {
  ASSETS,
  COMPANY_INFO,
  ECOSYSTEM_REGIONS,
  MISSION_GALLERY,
  OFFICIAL_VIDEOS,
  type OfficialVideoRecord,
} from '../data/btaData';
import type { InquiryType, RouteId } from '../utils/btaLogic';

interface MissionPageProps {
  onNavigate: (route: RouteId) => void;
  onOpenInquiry: (type: InquiryType) => void;
  onPlayVideo: (video: OfficialVideoRecord) => void;
}

export function MissionPage({ onNavigate, onOpenInquiry, onPlayVideo }: MissionPageProps) {
  const [activeRegionId, setActiveRegionId] = useState(ECOSYSTEM_REGIONS[0].id);
  const activeRegion =
    ECOSYSTEM_REGIONS.find((r) => r.id === activeRegionId) ?? ECOSYSTEM_REGIONS[0];

  return (
    <div className="bg-[#09090D] pt-28 pb-20 text-white sm:pt-32">
      {/* Page Hero */}
      <section className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111219] p-8 sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#3B6EF6]/15 blur-3xl" />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
              {COMPANY_INFO.legalName} · SSM {COMPANY_INFO.registrationNumber}
            </span>
            <DieCutSticker variant="white" rotate="-4deg">
              EST. 13 JUNE 2023
            </DieCutSticker>
          </div>
          <h1 className="mt-5 font-display text-4xl uppercase leading-[0.94] tracking-tight text-white sm:text-6xl lg:text-7xl">
            ORGANICALLY FORGING
            <br />
            <span className="text-[#E3C17C]">TRUST THAT LASTS</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            BTA Globalˣ is a purpose-driven international business ecosystem bridging entrepreneurs,
            educators, and corporate partners across Asia, the Middle East, and Europe.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <RollingPillButton
              label="Connect With Secretariat"
              variant="gold"
              onClick={() => onOpenInquiry('membership')}
              icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
            />
            <RollingPillButton
              label="Watch Official Profile Film"
              variant="glass"
              onClick={() => onPlayVideo(OFFICIAL_VIDEOS[0])}
              icon={<Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />}
            />
          </div>
        </div>
      </section>

      {/* Founder Spotlight & Corporate Registry */}
      <section className="mx-auto mt-14 max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#111219] p-7 sm:p-10 lg:col-span-7">
            <div className="absolute top-6 right-6 hidden sm:block">
              <GoldSealSticker />
            </div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#C9A45C]">
              Founder &amp; Leadership
            </p>
            <h2 className="mt-3 font-syne text-2xl font-bold text-white sm:text-3xl">
              {COMPANY_INFO.founderName}
            </h2>
            <p className="mt-1 font-mono-tabular text-xs text-[#E3C17C]">
              {COMPANY_INFO.founderTitle}
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
              With over two decades of cross-border entrepreneurship, natural wellness R&amp;D,
              and diplomatic leadership spanning Singapore, Malaysia, India, the Gulf, and the UK,
              Dr. Sangeeta Biswas founded BTA Globalˣ to champion ethical, long-horizon business
              collaboration anchored in the Givers Get philosophy.
            </p>
            <div className="mt-7 overflow-hidden rounded-[22px] border border-white/10">
              <img
                src={ASSETS.galaStage2026}
                alt="Dr. Sangeeta Biswas and laureates on stage at the BTA GlobalX Anniversary Gala"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-[#111219] p-7 sm:p-10 lg:col-span-5">
            <div>
              <div className="flex items-center gap-3 text-[#E3C17C]">
                <Building2 className="h-5 w-5" aria-hidden="true" />
                <span className="font-mono-tabular text-[11px] uppercase tracking-[0.16em]">
                  Verified Corporate Record
                </span>
              </div>

              <dl className="mt-6 space-y-4">
                {[
                  { label: 'Legal Entity', value: COMPANY_INFO.legalName },
                  { label: 'SSM Registration', value: COMPANY_INFO.registrationNumber },
                  { label: 'Date Incorporated', value: COMPANY_INFO.incorporatedDate },
                  { label: 'Jurisdiction', value: COMPANY_INFO.jurisdiction },
                  { label: 'Operating Hubs', value: COMPANY_INFO.hubs },
                  { label: 'Core Ethos', value: COMPANY_INFO.ethos },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-1 border-b border-white/8 pb-3.5"
                  >
                    <dt className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-white/45">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-semibold text-white">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#09090D] cursor-pointer"
              >
                Explore Events
              </button>
              <button
                type="button"
                onClick={() => onNavigate('co-marketing')}
                className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white hover:border-[#C9A45C] cursor-pointer"
              >
                Co-Marketing Alliances
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tri-Continental Map */}
      <section className="mx-auto mt-16 max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <div className="overflow-hidden rounded-[32px] border border-white/10 bg-[#111219]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="min-h-[360px] lg:col-span-7">
              <GlobalCorridorMap
                activeRegionId={activeRegionId}
                onSelectRegion={setActiveRegionId}
              />
            </div>
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-[#3B6EF6]">
                  <Globe2 className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono-tabular text-[11px] uppercase tracking-[0.16em]">
                    Active Corridors
                  </span>
                </div>
                <h2 className="mt-3 font-display text-3xl uppercase text-white">
                  {activeRegion.name}
                </h2>
                <p className="mt-1 font-mono-tabular text-xs text-[#E3C17C]">
                  {activeRegion.role}
                </p>
                <p className="mt-2 font-mono-tabular text-xs text-white/55">
                  {activeRegion.hubs}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/75">{activeRegion.focus}</p>
                <p className="mt-4 rounded-2xl border border-white/10 bg-[#09090D] p-4 text-xs text-[#E3C17C]">
                  {activeRegion.highlight}
                </p>
              </div>
              <div className="mt-6">
                <RollingPillButton
                  label="Watch UK Study Tour Film"
                  variant="glass"
                  onClick={() => onPlayVideo(OFFICIAL_VIDEOS[11])}
                  icon={<Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Event Photography Gallery */}
      <section className="mx-auto mt-16 max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
          Documentary Archive
        </p>
        <h2 className="mt-2 font-display text-3xl uppercase text-white sm:text-5xl">
          MOMENTS IN MOTION
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MISSION_GALLERY.map((photo) => (
            <figure
              key={photo.id}
              className="overflow-hidden rounded-[24px] border border-white/10 bg-[#111219]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-black">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <figcaption className="p-4">
                <p className="font-syne text-sm font-bold text-white">{photo.title}</p>
                <p className="mt-0.5 font-mono-tabular text-[11px] text-[#C9A45C]">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
