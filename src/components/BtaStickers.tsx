import type { ReactNode } from 'react';

interface StickerProps {
  className?: string;
}

/**
 * Custom die-cut circular champagne-gold foil seal sticker ("GIVERS GET · EST. 2023")
 * Inspired by our approved Hero Orbit mockup.
 */
export function GoldSealSticker({ className = '' }: StickerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#F1D698] via-[#C9A45C] to-[#9B7732] text-[#09090D] shadow-[0_14px_34px_rgba(0,0,0,0.55)] ring-1 ring-white/40 sm:h-28 sm:w-28">
        <svg
          viewBox="0 0 120 120"
          className="bta-spin-slow absolute inset-0 h-full w-full"
        >
          <defs>
            <path
              id="bta-seal-circle"
              d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
            />
          </defs>
          <text
            fill="#09090D"
            fontSize="8.1"
            fontWeight="800"
            letterSpacing="1.85"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            <textPath href="#bta-seal-circle">
              GIVERS GET · EST. 2023 · BTA GLOBALX ·
            </textPath>
          </text>
        </svg>
        <div className="flex flex-col items-center justify-center text-center leading-none">
          <span className="font-mono-tabular text-[9px] font-bold tracking-[0.16em] uppercase opacity-80">
            EST.
          </span>
          <span className="mt-0.5 font-display text-base tracking-tight text-[#09090D]">
            2023
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Tactile tilted die-cut rounded sticker badge matching our approved mockups.
 */
export function DieCutSticker({
  children,
  variant = 'gold',
  rotate = '-6deg',
  className = '',
}: {
  children: ReactNode;
  variant?: 'gold' | 'cobalt' | 'white' | 'edition';
  rotate?: string;
  className?: string;
}) {
  const styles: Record<string, string> = {
    gold: 'bg-gradient-to-r from-[#E6C580] to-[#C9A45C] text-[#09090D] ring-2 ring-[#09090D]/20',
    cobalt: 'bg-gradient-to-r from-[#3B6EF6] to-[#1D4ED8] text-white ring-2 ring-white/25',
    white: 'bg-white text-[#09090D] ring-2 ring-[#09090D]/15',
    edition:
      'bg-white text-[#09090D] ring-2 ring-[#C9A45C] px-4 py-2.5 flex-col leading-none text-center',
  };

  return (
    <div
      aria-hidden="true"
      style={{ transform: `rotate(${rotate})` }}
      className={`pointer-events-none inline-flex select-none items-center justify-center rounded-2xl px-4 py-2 font-display text-[11px] tracking-[0.06em] uppercase shadow-[0_14px_30px_rgba(0,0,0,0.5)] ${styles[variant]} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Dual-layer rolling-text kinetic pill CTA (inspired by madetodisrupt.com).
 */
export function RollingPillButton({
  label,
  icon,
  onClick,
  variant = 'gold',
  className = '',
  type = 'button',
}: {
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  variant?: 'gold' | 'glass' | 'white';
  className?: string;
  type?: 'button' | 'submit';
}) {
  const variantClasses: Record<string, string> = {
    gold: 'bg-[#C9A45C] text-[#09090D] hover:bg-[#E2C27E]',
    glass:
      'border border-white/20 bg-white/[0.06] text-white backdrop-blur-md hover:border-white/50 hover:bg-white/[0.12]',
    white: 'bg-white text-[#09090D] hover:bg-[#EAECEF]',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`bta-roll-btn inline-flex min-h-[46px] items-center justify-center rounded-full px-6 py-2.5 text-xs font-semibold tracking-[0.06em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${variantClasses[variant]} ${className}`}
    >
      <span className="bta-roll-track">
        <span className="bta-roll-label">
          <span>{label}</span>
          {icon}
        </span>
        <span className="bta-roll-label" aria-hidden="true">
          <span>{label}</span>
          {icon}
        </span>
      </span>
    </button>
  );
}
