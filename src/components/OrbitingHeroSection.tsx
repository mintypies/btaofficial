import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { ASSETS, OFFICIAL_VIDEOS, type OfficialVideoRecord } from '../data/btaData';
import type { InquiryType } from '../utils/btaLogic';
import { DieCutSticker, GoldSealSticker, RollingPillButton } from './BtaStickers';
import { ParticleFieldCanvas } from './ParticleFieldCanvas';

gsap.registerPlugin(ScrollTrigger);

interface OrbitingHeroSectionProps {
  onOpenInquiry: (type: InquiryType) => void;
  onPlayVideo: (video: OfficialVideoRecord) => void;
}

interface OrbitCardSpec {
  id: string;
  image: string;
  alt: string;
  caption: string;
  video: OfficialVideoRecord;
  posClass: string;
  rotate: string;
  driftX: number;
  driftY: number;
  depth: number;
}

const ORBIT_CARDS: OrbitCardSpec[] = [
  {
    id: 'orb-tl',
    image: ASSETS.sheratonPerformance2026,
    alt: '3rd Anniversary Excellence Awards at Sheraton Johor Bahru',
    caption: 'Sheraton JB · 2026',
    video: OFFICIAL_VIDEOS[1],
    posClass: 'top-[13%] left-[3%] w-[210px] h-[145px] xl:w-[250px] xl:h-[168px]',
    rotate: '-6deg',
    driftX: -75,
    driftY: -55,
    depth: 18,
  },
  {
    id: 'orb-tr',
    image: ASSETS.anniversary2nd2025,
    alt: '2nd Anniversary Gala Night at Senibong Golf Club',
    caption: 'Senibong Gala · 2025',
    video: OFFICIAL_VIDEOS[4],
    posClass: 'top-[14%] right-[3.5%] w-[205px] h-[155px] xl:w-[242px] xl:h-[180px]',
    rotate: '6deg',
    driftX: 80,
    driftY: -50,
    depth: 22,
  },
  {
    id: 'orb-ml',
    image: ASSETS.proAmAwards2024,
    alt: 'Ladies International Pro-Am Award Ceremony at Senibong',
    caption: 'Pro-Am Awards · 2024',
    video: OFFICIAL_VIDEOS[5],
    posClass: 'top-[47%] left-[1.5%] w-[165px] h-[132px] xl:w-[192px] xl:h-[146px]',
    rotate: '-9deg',
    driftX: -95,
    driftY: 20,
    depth: 14,
  },
  {
    id: 'orb-bl',
    image: ASSETS.galaStage2026,
    alt: 'Dr. Sangeeta Biswas and laureates on stage at BTA GlobalX 3rd Anniversary',
    caption: '3rd Anniversary Stage',
    video: OFFICIAL_VIDEOS[2],
    posClass: 'bottom-[8%] left-[4%] w-[260px] h-[158px] xl:w-[310px] xl:h-[186px]',
    rotate: '-4deg',
    driftX: -65,
    driftY: 75,
    depth: 24,
  },
  {
    id: 'orb-br',
    image: ASSETS.sheratonShowcase2026,
    alt: 'Partner and Brand Showcase at Sheraton Johor Bahru',
    caption: 'Partner Showcase · 2026',
    video: OFFICIAL_VIDEOS[3],
    posClass: 'bottom-[7%] right-[3.5%] w-[265px] h-[160px] xl:w-[316px] xl:h-[188px]',
    rotate: '4.5deg',
    driftX: 70,
    driftY: 70,
    depth: 26,
  },
  {
    id: 'orb-mr',
    image: ASSETS.kwcPress2025,
    alt: 'KWC Malaysia 2025 Press Relaunch with regional leaders',
    caption: 'KWC Malaysia · 2025',
    video: OFFICIAL_VIDEOS[0],
    posClass: 'top-[46%] right-[1.5%] w-[165px] h-[126px] xl:w-[196px] xl:h-[144px]',
    rotate: '8deg',
    driftX: 95,
    driftY: 25,
    depth: 15,
  },
];

export function OrbitingHeroSection({
  onOpenInquiry,
  onPlayVideo,
}: OrbitingHeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const orbitLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Crisp entrance choreography for centered typography
      gsap.from('.hero-headline-line', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power4.out',
      });

      // ScrollTrigger spatial expansion as user scrolls into the orbital globe
      ORBIT_CARDS.forEach((card) => {
        gsap.to(`[data-orbit-id="${card.id}"]`, {
          x: card.driftX,
          y: card.driftY,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Gentle pointer-reactive depth on desktop
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!orbitLayerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    const items = orbitLayerRef.current.querySelectorAll<HTMLElement>('[data-depth]');
    items.forEach((el) => {
      const depth = Number(el.dataset.depth || '16');
      gsap.to(el, {
        xPercent: nx * depth * 0.45,
        yPercent: ny * depth * 0.45,
        duration: 0.9,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Hero Orbiting Showcase"
      onPointerMove={handlePointerMove}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#09090D] pt-24 pb-28 text-white lg:pb-24"
    >
      <ParticleFieldCanvas />

      {/* Desktop Orbiting Real BTA Event Cards + Custom Die-Cut Stickers */}
      <div
        ref={orbitLayerRef}
        className="pointer-events-none absolute inset-0 z-10 mx-auto hidden max-w-[1520px] lg:block"
      >
        {ORBIT_CARDS.map((card) => (
          <div
            key={card.id}
            data-orbit-id={card.id}
            data-depth={card.depth}
            className={`hero-orbit-item pointer-events-auto absolute z-10 ${card.posClass}`}
          >
            <button
              type="button"
              onClick={() => onPlayVideo(card.video)}
              aria-label={`Play official video: ${card.video.title}`}
              className="group relative block h-full w-full overflow-hidden rounded-[22px] border border-white/15 bg-[#12131B] shadow-[0_22px_55px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:z-30 hover:scale-[1.04] hover:border-[#C9A45C]/70 cursor-pointer"
            >
              <img
                src={card.image}
                alt={card.alt}
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              />
              <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2">
                <span className="truncate font-mono-tabular text-[10px] font-medium uppercase tracking-[0.1em] text-white/90">
                  {card.caption}
                </span>
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#09090D] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#E3C17C]">
                  <Play className="ml-0.5 h-3 w-3 fill-current" aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>
        ))}

        {/* Custom Die-Cut BTA Stickers Tucked Along Orbiting Cards */}
        <div
          data-depth="26"
          className="hero-orbit-item absolute top-[11%] left-[15.5%] z-30"
        >
          <GoldSealSticker />
        </div>

        <div
          data-depth="24"
          className="hero-orbit-item absolute top-[12.5%] right-[16.5%] z-30"
        >
          <DieCutSticker variant="gold" rotate="7deg">
            3rd Anniversary · 2026
          </DieCutSticker>
        </div>

        <div
          data-depth="28"
          className="hero-orbit-item absolute right-[18%] bottom-[7.5%] z-30"
        >
          <DieCutSticker variant="cobalt" rotate="-5deg">
            JB · SG · DXB · LON
          </DieCutSticker>
        </div>
      </div>

      {/* Centered Focal Monumental Statement (Matches Approved Mockup 01) */}
      <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center px-6 text-center">
        <p className="hero-headline-line font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#E3C17C]">
          BTA Globalˣ · Asia · Middle East · Europe
        </p>

        <h1 className="mt-5 text-balance font-display text-[clamp(3.15rem,8.4vw,6.8rem)] uppercase leading-[0.9] tracking-[-0.03em] text-white">
          <span className="hero-headline-line block">TRUST BEYOND</span>
          <span className="hero-headline-line block">BORDERS</span>
        </h1>

        <p className="hero-headline-line mt-6 max-w-xl text-base leading-relaxed text-[#B2BBCB] sm:text-lg">
          Flagship Excellence Awards galas, practitioner-led executive training, and cross-border
          co-marketing alliances anchored in our{' '}
          <span className="font-semibold text-white">Givers Get</span> philosophy.
        </p>

        {/* Primary & Secondary Tactile Pill Actions */}
        <div className="hero-headline-line mt-9 flex flex-wrap items-center justify-center gap-4">
          <RollingPillButton
            label="Partner With Us"
            variant="gold"
            onClick={() => onOpenInquiry('membership')}
            className="!min-h-[52px] !px-8"
            icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
          />
          <RollingPillButton
            label="Watch Official Film"
            variant="glass"
            onClick={() => onPlayVideo(OFFICIAL_VIDEOS[0])}
            className="!min-h-[52px] !px-8"
            icon={<Play className="h-3.5 w-3.5 fill-current text-[#E3C17C]" aria-hidden="true" />}
          />
        </div>

        {/* Clean Unboxed Institutional Trust Strip */}
        <div className="hero-headline-line mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-white/45">
          <span>BTA GLOBALX SDN. BHD.</span>
          <span aria-hidden="true">·</span>
          <span>EST. 13 JUNE 2023</span>
          <span aria-hidden="true">·</span>
          <span>12 OFFICIAL FILMS</span>
        </div>

        {/* Mobile / Tablet Compact Tilted Photo Row (Below Headline) */}
        <div className="mt-10 grid w-full max-w-lg grid-cols-2 gap-4 lg:hidden">
          {ORBIT_CARDS.slice(0, 2).map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onPlayVideo(card.video)}
              className="group relative aspect-[16/10] overflow-hidden rounded-[20px] border border-white/15 bg-[#12131B] text-left cursor-pointer"
            >
              <img
                src={card.image}
                alt={card.alt}
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
              />
              <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2">
                <span className="truncate font-mono-tabular text-[10px] text-white">
                  {card.caption}
                </span>
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#09090D]">
                  <Play className="ml-0.5 h-3 w-3 fill-current" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
