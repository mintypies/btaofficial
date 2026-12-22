import { useEffect, useState } from 'react';

interface GlobalCorridorMapProps {
  activeRegionId: string;
  onSelectRegion: (id: string) => void;
}

interface HubSpec {
  id: string;
  code: string;
  city: string;
  coords: string;
  timeZone: string;
  x: number;
  y: number;
}

const HUBS: HubSpec[] = [
  {
    id: 'europe',
    code: 'LON',
    city: 'London',
    coords: '51.51° N · 0.13° W',
    timeZone: 'Europe/London',
    x: 168,
    y: 112,
  },
  {
    id: 'middle-east',
    code: 'DXB',
    city: 'Dubai',
    coords: '25.20° N · 55.27° E',
    timeZone: 'Asia/Dubai',
    x: 372,
    y: 196,
  },
  {
    id: 'asia',
    code: 'JHB / SIN',
    city: 'Johor Bahru · Singapore',
    coords: '1.46° N · 103.76° E',
    timeZone: 'Asia/Singapore',
    x: 586,
    y: 280,
  },
];

function formatHubTime(tz: string, now: Date): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: tz,
    }).format(now);
  } catch {
    return '--:--';
  }
}

export function GlobalCorridorMap({
  activeRegionId,
  onSelectRegion,
}: GlobalCorridorMapProps) {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const activeHub = HUBS.find((h) => h.id === activeRegionId) ?? HUBS[2];

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-[#090B14] text-white">
      {/* Top Interactive Hub Selector Pills with Live Local Clocks */}
      <div className="grid grid-cols-3 gap-2 p-4 sm:p-5">
        {HUBS.map((hub) => {
          const isActive = hub.id === activeRegionId;
          return (
            <button
              key={hub.id}
              type="button"
              onClick={() => onSelectRegion(hub.id)}
              aria-pressed={isActive}
              className={`rounded-2xl px-3.5 py-3 text-left transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#3B6EF6]/20 ring-1 ring-[#3B6EF6]/70'
                  : 'bg-white/[0.04] hover:bg-white/[0.08]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono-tabular text-[11px] font-semibold tracking-[0.1em] ${
                    isActive ? 'text-[#E3C17C]' : 'text-white/75'
                  }`}
                >
                  {hub.code}
                </span>
                <span className="font-mono-tabular text-[11px] text-white/55">
                  {formatHubTime(hub.timeZone, now)}
                </span>
              </div>
              <p className="mt-1 truncate text-[11px] text-white/65">{hub.city}</p>
            </button>
          );
        })}
      </div>

      {/* Glowing Orbital Geodesic Corridor SVG */}
      <div className="relative flex-1 px-4 pb-2 sm:px-6">
        <svg
          viewBox="0 0 740 360"
          role="img"
          aria-label="Interactive BTA GlobalX tri-continental corridor map connecting Johor Bahru and Singapore, Dubai, and London"
          className="h-full w-full"
        >
          <defs>
            <radialGradient id="bta-map-glow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#3B6EF6" stopOpacity="0.22" />
              <stop offset="65%" stopColor="#C9A45C" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#090B14" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bta-arc-gold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B6EF6" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#E3C17C" stopOpacity="1" />
              <stop offset="100%" stopColor="#C9A45C" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="740" height="360" fill="url(#bta-map-glow)" />

          {/* Clean orbital ellipses */}
          <ellipse
            cx="370"
            cy="190"
            rx="315"
            ry="118"
            fill="none"
            stroke="rgba(59,110,246,0.18)"
            strokeWidth="1"
            transform="rotate(-11 370 190)"
          />
          <ellipse
            cx="370"
            cy="190"
            rx="240"
            ry="88"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
            transform="rotate(9 370 190)"
          />

          {/* Geodesic Trade Corridors */}
          <path
            d="M 168 112 Q 280 58 372 196"
            fill="none"
            stroke={
              activeRegionId === 'europe' || activeRegionId === 'middle-east'
                ? 'url(#bta-arc-gold)'
                : 'rgba(148,163,184,0.28)'
            }
            strokeWidth={activeRegionId === 'europe' ? 2.4 : 1.5}
            strokeDasharray="5 5"
          />
          <path
            d="M 372 196 Q 492 152 586 280"
            fill="none"
            stroke={
              activeRegionId === 'asia' || activeRegionId === 'middle-east'
                ? 'url(#bta-arc-gold)'
                : 'rgba(148,163,184,0.28)'
            }
            strokeWidth={activeRegionId === 'asia' || activeRegionId === 'middle-east' ? 2.4 : 1.5}
            strokeDasharray="5 5"
          />
          <path
            d="M 168 112 Q 395 26 586 280"
            fill="none"
            stroke="rgba(227,193,124,0.22)"
            strokeWidth="1.1"
            strokeDasharray="3 6"
          />

          {/* Interactive Hub Nodes */}
          {HUBS.map((hub) => {
            const isActive = hub.id === activeRegionId;
            return (
              <g
                key={hub.id}
                role="button"
                tabIndex={0}
                aria-label={`Select ${hub.city}`}
                onClick={() => onSelectRegion(hub.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectRegion(hub.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                {isActive && (
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r="24"
                    fill="rgba(201,164,92,0.16)"
                    stroke="#E3C17C"
                    strokeWidth="1.2"
                  />
                )}
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r="12"
                  fill={isActive ? 'rgba(59,110,246,0.3)' : 'rgba(255,255,255,0.06)'}
                  stroke={isActive ? '#E3C17C' : 'rgba(255,255,255,0.35)'}
                  strokeWidth="1.2"
                />
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r="4.5"
                  fill={isActive ? '#E3C17C' : '#FFFFFF'}
                />
                <text
                  x={hub.x}
                  y={hub.id === 'asia' ? hub.y + 38 : hub.y - 22}
                  textAnchor="middle"
                  fill={isActive ? '#FFFFFF' : '#9AA3B2'}
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="'JetBrains Mono', monospace"
                  letterSpacing="1.4"
                >
                  {hub.code}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Active Hub Coordinates Footer */}
      <div className="flex items-center justify-between border-t border-white/10 px-5 py-3.5 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-white/60">
        <span className="text-[#E3C17C]">{activeHub.city}</span>
        <span>{activeHub.coords}</span>
      </div>
    </div>
  );
}
