import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { ASSETS, OFFICIAL_VIDEOS, type OfficialVideoRecord } from '../data/btaData';
import { DieCutSticker } from './BtaStickers';

gsap.registerPlugin(ScrollTrigger);

interface OrbitalGlobeSectionProps {
  onPlayVideo: (video: OfficialVideoRecord) => void;
}

interface FloatingPhotoSpec {
  id: string;
  image: string;
  alt: string;
  label: string;
  video: OfficialVideoRecord;
  posClass: string;
  fromY: number;
  toY: number;
}

const FLOATING_PHOTOS: FloatingPhotoSpec[] = [
  {
    id: 'fg-1',
    image: ASSETS.julyGala2025,
    alt: 'BTA GlobalX Gala Dinner & Celebration',
    label: 'Gala Night · 2025',
    video: OFFICIAL_VIDEOS[4],
    posClass: 'top-[8%] left-[5%] w-[210px] h-[142px] xl:w-[252px] xl:h-[166px]',
    fromY: 85,
    toY: -85,
  },
  {
    id: 'fg-2',
    image: ASSETS.kwcPress2025,
    alt: 'KWC Malaysia 2025 Press Relaunch Panel',
    label: 'KWC Malaysia · 2025',
    video: OFFICIAL_VIDEOS[0],
    posClass: 'top-[8%] right-[5%] w-[215px] h-[145px] xl:w-[258px] xl:h-[170px]',
    fromY: 110,
    toY: -70,
  },
  {
    id: 'fg-3',
    image: ASSETS.proAmAwards2024,
    alt: 'Ladies International Pro-Am Award Ceremony',
    label: 'Pro-Am Awards · 2024',
    video: OFFICIAL_VIDEOS[5],
    posClass: 'top-[42%] left-[2%] w-[190px] h-[132px] xl:w-[225px] xl:h-[154px]',
    fromY: 60,
    toY: -95,
  },
  {
    id: 'fg-4',
    image: ASSETS.proAmLounge2024,
    alt: 'International Pro-Am Golfers at BTA Beauty Lounge',
    label: 'Beauty Lounge · 2024',
    video: OFFICIAL_VIDEOS[7],
    posClass: 'top-[42%] right-[2%] w-[195px] h-[134px] xl:w-[230px] xl:h-[156px]',
    fromY: 120,
    toY: -65,
  },
  {
    id: 'fg-5',
    image: ASSETS.beautyLoungeLaunch2025,
    alt: 'BTA Beauty Lounge Grand Launch at Senibong Golf Club',
    label: 'Senibong Launch · 2025',
    video: OFFICIAL_VIDEOS[8],
    posClass: 'bottom-[9%] left-[7%] w-[215px] h-[142px] xl:w-[255px] xl:h-[166px]',
    fromY: 95,
    toY: -80,
  },
  {
    id: 'fg-6',
    image: ASSETS.johorGolfExpo2024,
    alt: 'Johor Golf Expo 2024 Exhibitors & Guests',
    label: 'Johor Golf Expo · 2024',
    video: OFFICIAL_VIDEOS[6],
    posClass: 'bottom-[9%] right-[7%] w-[215px] h-[142px] xl:w-[255px] xl:h-[166px]',
    fromY: 75,
    toY: -100,
  },
];

export function OrbitalGlobeSection({ onPlayVideo }: OrbitalGlobeSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Gentle orbital rotation tied to scroll
      gsap.to('.bta-orbital-ring-group', {
        rotation: 26,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Staggered vertical parallax for floating event photography cards
      FLOATING_PHOTOS.forEach((photo) => {
        gsap.fromTo(
          `[data-float-photo="${photo.id}"]`,
          { y: photo.fromY },
          {
            y: photo.toY,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Global Reach Orbital Globe"
      className="relative flex min-h-[96vh] w-full flex-col items-center justify-center overflow-hidden bg-[#09090D] py-28 text-white lg:min-h-[108vh]"
    >
      {/* Floating Real Event Photography Cards (Desktop Parallax Collage) */}
      <div className="pointer-events-none absolute inset-0 z-20 mx-auto hidden max-w-[1480px] lg:block">
        {FLOATING_PHOTOS.map((photo) => (
          <div
            key={photo.id}
            data-float-photo={photo.id}
            className={`pointer-events-auto absolute z-20 ${photo.posClass}`}
          >
            <button
              type="button"
              onClick={() => onPlayVideo(photo.video)}
              aria-label={`Play official film: ${photo.video.title}`}
              className="group relative block h-full w-full overflow-hidden rounded-[20px] border border-white/14 bg-[#12131B] shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-all duration-500 hover:scale-[1.04] hover:border-[#C9A45C]/70 cursor-pointer"
            >
              <img
                src={photo.image}
                alt={photo.alt}
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
              />
              <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2">
                <span className="truncate font-mono-tabular text-[10px] uppercase tracking-[0.1em] text-white/90">
                  {photo.label}
                </span>
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#09090D] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#E3C17C]">
                  <Play className="ml-0.5 h-3 w-3 fill-current" aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>
        ))}
      </div>

      {/* Luminous Electric Sapphire & Champagne Gold Orbital Wireframe Globe (Matches Mockup 02) */}
      <div className="relative z-10 flex w-full max-w-[920px] flex-col items-center justify-center px-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 sm:h-[520px] sm:w-[520px] lg:h-[620px] lg:w-[680px]"
        >
          <svg
            viewBox="0 0 700 600"
            className="h-full w-full overflow-visible"
            fill="none"
          >
            <defs>
              <radialGradient id="bta-globe-aura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#3B6EF6" stopOpacity="0.24" />
                <stop offset="55%" stopColor="#1D4ED8" stopOpacity="0.09" />
                <stop offset="100%" stopColor="#09090D" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="bta-saturn-ring" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C9A45C" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#F1D698" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#3B6EF6" stopOpacity="0.6" />
              </linearGradient>
            </defs>

            <circle cx="350" cy="300" r="240" fill="url(#bta-globe-aura)" />

            {/* Wireframe Globe Meridians & Parallels */}
            <g stroke="#3B6EF6" strokeOpacity="0.55" strokeWidth="1.2">
              <circle cx="350" cy="300" r="195" strokeOpacity="0.8" strokeWidth="1.5" />
              <ellipse cx="350" cy="300" rx="145" ry="195" />
              <ellipse cx="350" cy="300" rx="85" ry="195" />
              <ellipse cx="350" cy="300" rx="30" ry="195" />
              <ellipse cx="350" cy="300" rx="195" ry="135" strokeOpacity="0.4" />
              <ellipse cx="350" cy="300" rx="195" ry="72" strokeOpacity="0.45" />
              <line x1="155" y1="300" x2="545" y2="300" strokeOpacity="0.45" />
              <line x1="350" y1="105" x2="350" y2="495" strokeOpacity="0.35" />
            </g>

            {/* Tilted Saturn-like Champagne Orbital Ring */}
            <g className="bta-orbital-ring-group origin-[350px_300px]">
              <ellipse
                cx="350"
                cy="300"
                rx="325"
                ry="110"
                transform="rotate(-24 350 300)"
                stroke="url(#bta-saturn-ring)"
                strokeWidth="2.4"
              />
              <ellipse
                cx="350"
                cy="300"
                rx="292"
                ry="94"
                transform="rotate(-24 350 300)"
                stroke="#3B6EF6"
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeDasharray="6 8"
              />
            </g>
          </svg>

          {/* Die-Cut Stickers Anchored Along the Orbital Ring */}
          <div className="absolute top-[7%] right-[10%] z-20 hidden sm:block">
            <DieCutSticker variant="gold" rotate="11deg">
              3rd Anniversary
            </DieCutSticker>
          </div>
          <div className="absolute bottom-[10%] left-[8%] z-20 hidden sm:block">
            <DieCutSticker variant="white" rotate="-5deg">
              Asia · Gulf · Europe
            </DieCutSticker>
          </div>
        </div>

        {/* Monumental Centered 3-Line Manifesto Typography */}
        <h2 className="relative z-10 text-center font-display text-[clamp(2.55rem,7.2vw,5.75rem)] uppercase leading-[0.94] tracking-[-0.03em] text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.9)]">
          <span className="block">WE FORGE</span>
          <span className="block">TRUST THAT</span>
          <span className="block">LASTS FOREVER.</span>
        </h2>

        <p className="relative z-10 mt-6 max-w-lg text-center text-sm leading-relaxed text-white/75 sm:text-base">
          Every gala, executive seminar, and co-marketing alliance we convene turns brief
          introductions into multi-year cross-border partnerships.
        </p>

        {/* Mobile/Tablet Responsive 3-Photo Strip */}
        <div className="relative z-10 mt-10 grid w-full grid-cols-1 gap-4 sm:grid-cols-3 lg:hidden">
          {FLOATING_PHOTOS.slice(0, 3).map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onPlayVideo(photo.video)}
              className="group relative aspect-[16/10] overflow-hidden rounded-[18px] border border-white/15 bg-[#12131B] text-left cursor-pointer"
            >
              <img
                src={photo.image}
                alt={photo.alt}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <span className="absolute bottom-2.5 left-3 font-mono-tabular text-[10px] uppercase tracking-[0.1em] text-white">
                {photo.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
