import { Calendar, ExternalLink, MapPin, Play, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { COMPANY_INFO, OFFICIAL_VIDEOS, type OfficialVideoRecord } from '../data/btaData';

interface VideoPlayerModalProps {
  video: OfficialVideoRecord | null;
  onClose: () => void;
}

export function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  const [currentVideo, setCurrentVideo] = useState<OfficialVideoRecord | null>(video);

  useEffect(() => {
    setCurrentVideo(video);
  }, [video]);

  useEffect(() => {
    if (!currentVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [currentVideo, onClose]);

  if (!currentVideo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Playing official video: ${currentVideo.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-[1280px] flex-col overflow-hidden rounded-[28px] border border-white/15 bg-[#0D0E14] shadow-[0_30px_90px_rgba(0,0,0,0.85)] lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Primary 16:9 YouTube Cinema Player + Details */}
        <div className="flex flex-1 flex-col bg-[#050507]">
          <div className="relative aspect-video w-full bg-black">
            <iframe
              key={currentVideo.youtubeId}
              src={`https://www.youtube-nocookie.com/embed/${currentVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
              title={currentVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>

          <div className="flex flex-wrap items-start justify-between gap-4 border-t border-white/10 bg-[#0D0E14] p-5 sm:p-6">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3 font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#C9A45C]">
                <span>{currentVideo.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 text-white/65">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {currentVideo.dateLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 text-white/65">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {currentVideo.location}
                </span>
              </div>
              <h2 className="mt-2 font-syne text-lg font-bold text-white sm:text-xl">
                {currentVideo.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                {currentVideo.summary}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={`https://www.youtube.com/watch?v=${currentVideo.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#C9A45C] hover:text-[#E3C17C] whitespace-nowrap"
              >
                <span>Open on YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white hover:text-[#09090D] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Interactive All-12 @BTAGlobalx Playlist Rail */}
        <aside className="flex max-h-[34vh] w-full flex-col border-t border-white/10 bg-[#111219] lg:max-h-[92vh] lg:w-[340px] lg:border-t-0 lg:border-l">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div>
              <p className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#C9A45C]">
                Official Channel Playlist
              </p>
              <p className="mt-0.5 text-xs font-semibold text-white">
                @BTAGlobalx · {OFFICIAL_VIDEOS.length} Official Films
              </p>
            </div>
            <a
              href={COMPANY_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-medium text-white/60 hover:text-white"
            >
              Channel ↗
            </a>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto p-3">
            {OFFICIAL_VIDEOS.map((item, idx) => {
              const isPlaying = item.id === currentVideo.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentVideo(item)}
                  className={`flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition-all cursor-pointer ${
                    isPlaying
                      ? 'bg-[#C9A45C]/15 ring-1 ring-[#C9A45C]/60'
                      : 'hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-xl bg-black">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                      <Play
                        className={`h-4 w-4 fill-current ${
                          isPlaying ? 'text-[#E3C17C]' : 'text-white/85'
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono-tabular text-[10px] uppercase tracking-[0.1em] text-white/45">
                      {String(idx + 1).padStart(2, '0')} · {item.dateLabel}
                    </p>
                    <p
                      className={`mt-0.5 line-clamp-2 text-xs font-medium leading-snug ${
                        isPlaying ? 'text-[#E3C17C]' : 'text-white/85'
                      }`}
                    >
                      {item.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
