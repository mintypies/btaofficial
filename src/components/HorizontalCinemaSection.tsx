import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { ASSETS, OFFICIAL_VIDEOS, type OfficialVideoRecord } from '../data/btaData';

gsap.registerPlugin(ScrollTrigger);

interface HorizontalCinemaSectionProps {
  onPlayVideo: (video: OfficialVideoRecord) => void;
}

interface CinemaCardSpec {
  id: string;
  kicker: string;
  headline: string;
  venue: string;
  image: string;
  video: OfficialVideoRecord;
}

const CINEMA_CARDS: CinemaCardSpec[] = [
  {
    id: 'cinema-sheraton',
    kicker: 'Flagship Gala · 2026',
    headline: 'SHERATON JOHOR BAHRU',
    venue: '3rd Year Anniversary & Excellence Awards',
    image: ASSETS.galaStage2026,
    video: OFFICIAL_VIDEOS[1],
  },
  {
    id: 'cinema-senibong',
    kicker: 'Official Ceremony · 26 July 2025',
    headline: 'SENIBONG GALA',
    venue: '2nd Anniversary & Excellence Awards 2025',
    image: ASSETS.anniversary2nd2025,
    video: OFFICIAL_VIDEOS[4],
  },
  {
    id: 'cinema-golf-expo',
    kicker: 'Regional Expo · Oct 2024',
    headline: 'JOHOR GOLF EXPO',
    venue: 'Exhibitors, Officials & Pro-Am Community',
    image: ASSETS.johorGolfExpo2024,
    video: OFFICIAL_VIDEOS[6],
  },
  {
    id: 'cinema-showcase',
    kicker: 'Brand Pavilions · 2026',
    headline: 'PARTNER SHOWCASE',
    venue: 'Co-Marketing Exhibition · Sheraton Johor Bahru',
    image: ASSETS.sheratonShowcase2026,
    video: OFFICIAL_VIDEOS[3],
  },
  {
    id: 'cinema-proam',
    kicker: 'International Tournament · Sept 2024',
    headline: 'LADIES PRO-AM',
    venue: 'Award Ceremony · Senibong Golf Club',
    image: ASSETS.proAmAwards2024,
    video: OFFICIAL_VIDEOS[5],
  },
  {
    id: 'cinema-uk-tour',
    kicker: 'European Delegation · July 2023',
    headline: 'LONDON SHOWCASE',
    venue: 'BTA Globalˣ UK Study Tour & Westfield London',
    image: ASSETS.sheratonPerformance2026,
    video: OFFICIAL_VIDEOS[11],
  },
];

const RIBBON_ITEMS = [
  'EXCELLENCE TOGETHER',
  'SHERATON JOHOR BAHRU',
  'SENIBONG GOLF CLUB',
  'GIVERS GET',
  'ASIA · MIDDLE EAST · EUROPE',
  'OFFICIAL @BTAGLOBALX FILMS',
];

export function HorizontalCinemaSection({
  onPlayVideo,
}: HorizontalCinemaSectionProps) {
  const pinSectionRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  // Desktop GSAP ScrollTrigger Pinned Horizontal Glide (inspired by omeduogroningen.nl)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pinSectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const container = pinSectionRef.current;
      if (!track || !container) return;

      const getScrollDistance = () =>
        Math.max(track.scrollWidth - window.innerWidth + 120, 0);

      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const scrollTrackMobile = (dir: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Flagship Horizontal Cinema"
      className="relative bg-[#09090D] text-white"
    >
      {/* Diagonal Stark White Kinetic Marquee Ribbon (Matches Mockup 03) */}
      <div
        aria-label="Flagship venues marquee"
        className="relative z-20 -mx-8 mb-6 rotate-[-2deg] overflow-hidden bg-white py-3.5 text-[#09090D] shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
      >
        <div className="bta-marquee-track items-center gap-8 font-display text-sm uppercase tracking-[0.04em] sm:text-lg">
          {[...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#09090D]">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Pinned Horizontal Cinema Showcase (Desktop pinned via GSAP; horizontal swipe on mobile) */}
      <div
        ref={pinSectionRef}
        className="relative flex min-h-[82vh] flex-col justify-center overflow-hidden py-12 lg:min-h-screen lg:py-0"
      >
        {/* Subtle top controls bar inside pinned viewport */}
        <div className="mx-auto mb-6 flex w-full max-w-[1380px] items-end justify-between gap-4 px-6 lg:px-10">
          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#E3C17C]">
              Flagship Event Films · Scroll Horizontally
            </p>
            <h2 className="mt-1.5 font-display text-2xl uppercase tracking-tight text-white sm:text-4xl">
              MOMENTS ON STAGE
            </h2>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => scrollTrackMobile(-1)}
              aria-label="Previous event film"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrackMobile(1)}
              aria-label="Next event film"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Rounded Cinema Cards Track */}
        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 lg:w-max lg:snap-none lg:gap-8 lg:overflow-visible lg:px-[10vw]"
        >
          {CINEMA_CARDS.map((card, idx) => (
            <article
              key={card.id}
              className="group relative aspect-[16/10] w-[86vw] shrink-0 snap-center overflow-hidden rounded-[28px] border border-white/12 bg-[#111219] shadow-[0_26px_70px_rgba(0,0,0,0.7)] sm:w-[76vw] lg:aspect-[16/9.4] lg:w-[68vw] lg:max-w-[960px]"
            >
              <button
                type="button"
                onClick={() => onPlayVideo(card.video)}
                aria-label={`Play official YouTube film: ${card.video.title}`}
                className="relative block h-full w-full text-left cursor-pointer"
              >
                <img
                  src={card.image}
                  alt={card.video.title}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
                {/* Measured Cinema Gradient Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/15"
                />

                {/* Top-Left Subtle Index */}
                <span className="absolute top-6 left-6 font-mono-tabular text-xs font-medium tracking-[0.14em] text-white/75">
                  0{idx + 1} / 0{CINEMA_CARDS.length}
                </span>

                {/* Bottom Overlay: Bold White Title Left + Crisp Solid White Circular Play Button Right */}
                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-6 sm:inset-x-9 sm:bottom-8">
                  <div className="min-w-0">
                    <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#E3C17C]">
                      {card.kicker}
                    </p>
                    <h3 className="mt-1.5 font-display text-[clamp(1.6rem,4.2vw,3.6rem)] uppercase leading-[0.95] tracking-[-0.02em] text-white">
                      {card.headline}
                    </h3>
                    <p className="mt-1.5 hidden text-sm text-white/70 sm:block">{card.venue}</p>
                  </div>

                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-[#09090D] shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E3C17C] sm:h-16 sm:w-16">
                    <Play className="ml-1 h-6 w-6 fill-current" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
