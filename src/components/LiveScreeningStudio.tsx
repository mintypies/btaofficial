import { Calendar, ExternalLink, Maximize2, MapPin, Play } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  COMPANY_INFO,
  OFFICIAL_VIDEOS,
  type OfficialVideoRecord,
  type VideoCategory,
} from '../data/btaData';
import { DieCutSticker } from './BtaStickers';

interface LiveScreeningStudioProps {
  onOpenFullTheater: (video: OfficialVideoRecord) => void;
}

const VIDEO_FILTERS: Array<{ id: VideoCategory; label: string }> = [
  { id: 'all', label: 'All 12 Films' },
  { id: 'awards', label: 'Anniversary & Awards' },
  { id: 'golf-lifestyle', label: 'Golf Expo & Lifestyle' },
  { id: 'talks-global', label: 'Talks & Global' },
];

export function LiveScreeningStudio({ onOpenFullTheater }: LiveScreeningStudioProps) {
  const [selectedCategory, setSelectedCategory] = useState<VideoCategory>('all');
  const [activeVideo, setActiveVideo] = useState<OfficialVideoRecord>(OFFICIAL_VIDEOS[0]);
  const [isPlayingInline, setIsPlayingInline] = useState(false);

  const filteredVideos = useMemo(() => {
    if (selectedCategory === 'all') return OFFICIAL_VIDEOS;
    return OFFICIAL_VIDEOS.filter((v) => v.category === selectedCategory);
  }, [selectedCategory]);

  const handleSelectFilm = (film: OfficialVideoRecord) => {
    setActiveVideo(film);
    setIsPlayingInline(true);
  };

  return (
    <section
      id="official-screening-studio"
      aria-label="Official BTA GlobalX YouTube Screening Studio"
      className="relative overflow-hidden bg-[#09090D] py-24 sm:py-32"
    >
      {/* Subtle angled obsidian & gold kinetic ribbon */}
      <div className="relative -mx-4 mb-16 rotate-[1.4deg] overflow-hidden border-y border-[#C9A45C]/30 bg-[#111219] py-3.5 text-[#E3C17C] shadow-[0_14px_40px_rgba(0,0,0,0.5)]">
        <div className="bta-marquee-track bta-marquee-track-reverse items-center gap-8 font-display text-xs uppercase tracking-[0.14em] sm:text-sm">
          {Array.from({ length: 8 }).map((_, idx) => (
            <span key={idx} className="inline-flex shrink-0 items-center gap-8 whitespace-nowrap">
              <span>OFFICIAL @BTAGLOBALX CHANNEL</span>
              <span className="text-white/40">✦</span>
              <span>12 VERIFIED EVENT &amp; GALA FILMS</span>
              <span className="text-white/40">✦</span>
              <span>STREAM DIRECTLY ON PAGE</span>
              <span className="text-white/40">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
                Official YouTube Channel · @BTAGlobalx
              </span>
              <DieCutSticker variant="gold" rotate="-3deg" className="!px-3 !py-1 !text-[10px]">
                12 VERIFIED FILMS
              </DieCutSticker>
            </div>
            <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
              OFFICIAL SCREENING
              <br />
              <span className="text-white/45">STUDIO</span>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter official films">
            {VIDEO_FILTERS.map((filter) => {
              const active = selectedCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(filter.id);
                    const nextList =
                      filter.id === 'all'
                        ? OFFICIAL_VIDEOS
                        : OFFICIAL_VIDEOS.filter((v) => v.category === filter.id);
                    if (nextList.length > 0 && !nextList.some((v) => v.id === activeVideo.id)) {
                      setActiveVideo(nextList[0]);
                      setIsPlayingInline(false);
                    }
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#C9A45C] text-[#09090D]'
                      : 'border border-white/12 bg-white/[0.04] text-white/75 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Studio Grid: Left Embedded Live Player + Right Interactive Playlist Rail */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 8 cols: Live Cinema Frame */}
          <div className="flex flex-col overflow-hidden rounded-[28px] border border-white/12 bg-[#111219] shadow-[0_28px_70px_rgba(0,0,0,0.65)] lg:col-span-8">
            <div className="relative aspect-video w-full bg-black" data-testid="screening-studio-stage">
              {isPlayingInline ? (
                <iframe
                  key={activeVideo.youtubeId}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlayingInline(true)}
                  aria-label={`Play ${activeVideo.title} inline`}
                  className="group relative h-full w-full cursor-pointer text-left"
                >
                  <img
                    src={activeVideo.thumbnail}
                    alt={activeVideo.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090D]/90 via-[#09090D]/30 to-black/25" />

                  {/* Centered Large Play Trigger */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#09090D] shadow-[0_18px_45px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-1 h-8 w-8 fill-current" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-white/25 bg-black/65 px-4 py-1.5 font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-white backdrop-blur-md">
                      Play Official YouTube Film Inline
                    </span>
                  </div>

                  {/* Top-left badge */}
                  <div className="absolute top-5 left-5">
                    <span className="rounded-full border border-[#C9A45C]/40 bg-black/75 px-3.5 py-1.5 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#E3C17C] backdrop-blur-md">
                      {activeVideo.categoryLabel} · {activeVideo.dateLabel}
                    </span>
                  </div>
                </button>
              )}
            </div>

            {/* Active Video Metadata & Action Controls */}
            <div className="flex flex-wrap items-start justify-between gap-4 p-6 sm:p-7">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3 font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#C9A45C]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {activeVideo.dateLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5 text-white/65">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {activeVideo.location}
                  </span>
                </div>
                <h3 className="mt-2 font-syne text-xl font-bold text-white sm:text-2xl">
                  {activeVideo.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {activeVideo.summary}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenFullTheater(activeVideo)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#09090D] transition-transform hover:scale-105 cursor-pointer whitespace-nowrap"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Full Theater</span>
                </button>
                <a
                  href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#C9A45C] hover:text-[#E3C17C] whitespace-nowrap"
                >
                  <span>YouTube</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right 4 cols: Interactive Clickable Playlist Rail */}
          <aside className="flex max-h-[590px] flex-col overflow-hidden rounded-[28px] border border-white/12 bg-[#111219] lg:col-span-4">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#C9A45C]">
                  Interactive Playlist
                </p>
                <p className="mt-0.5 text-xs font-semibold text-white">
                  Showing {filteredVideos.length} of {OFFICIAL_VIDEOS.length} Official Films
                </p>
              </div>
              <a
                href={COMPANY_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/12 px-3 py-1 text-[11px] font-medium text-white/75 transition-colors hover:border-[#C9A45C] hover:text-[#E3C17C]"
              >
                @BTAGlobalx ↗
              </a>
            </div>

            <div className="flex-1 space-y-2 overflow-y-auto p-3">
              {filteredVideos.map((film, idx) => {
                const isSelected = film.id === activeVideo.id;
                return (
                  <button
                    key={film.id}
                    type="button"
                    onClick={() => handleSelectFilm(film)}
                    aria-label={`Play ${film.title}`}
                    className={`flex w-full items-center gap-3.5 rounded-2xl p-2.5 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#C9A45C]/15 ring-1 ring-[#C9A45C]/60'
                        : 'hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-xl bg-black">
                      <img
                        src={film.thumbnail}
                        alt={film.title}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full ${
                            isSelected ? 'bg-[#C9A45C] text-[#09090D]' : 'bg-white/90 text-[#09090D]'
                          }`}
                        >
                          <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        </span>
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono-tabular text-[10px] uppercase tracking-[0.1em] text-white/45">
                        {String(idx + 1).padStart(2, '0')} · {film.dateLabel}
                      </p>
                      <p
                        className={`mt-1 line-clamp-2 text-xs font-semibold leading-snug ${
                          isSelected ? 'text-[#E3C17C]' : 'text-white/85'
                        }`}
                      >
                        {film.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
