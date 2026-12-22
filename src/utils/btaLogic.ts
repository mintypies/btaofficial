export type RouteId =
  | 'home'
  | 'events'
  | 'training'
  | 'co-marketing'
  | 'testimonials'
  | 'mission';

export type EventCategory = 'all' | 'awards' | 'workshops' | 'competitions';

export type InquiryType = 'membership' | 'nomination' | 'training' | 'partnership';

export type SculpturePresetId = 'nexus' | 'trophy' | 'meridian' | 'exploded';

export type SculptureFinishId = 'cobalt' | 'midnight' | 'glacier';

export type ThemePolarity = 'light' | 'dark';

export interface NavItem {
  id: RouteId;
  label: string;
  path: string;
  title: string;
  description: string;
  defaultPreset: SculpturePresetId;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    title: 'BTA Globalˣ — Events, Executive Training & Co-Marketing',
    description:
      'BTA Globalˣ is an international purpose-driven entrepreneur ecosystem uniting high-trust events, executive training, and co-marketing across Asia, the Middle East, and Europe.',
    defaultPreset: 'nexus',
  },
  {
    id: 'events',
    label: 'Events',
    path: '/events',
    title: 'Events & Excellence Awards — BTA Globalˣ',
    description:
      'Explore BTA Globalˣ flagship summits, the 2nd Anniversary & Excellence Awards at Senibong Golf Club, KWC Malaysia 2025, and the Johor Golf Expo corridor.',
    defaultPreset: 'trophy',
  },
  {
    id: 'training',
    label: 'Training',
    path: '/training',
    title: 'Executive Training & Workshops — BTA Globalˣ',
    description:
      'Hands-on workshops, executive certification, and applied project labs including Dr. Abang Abu’s Cashflow Workshop and AI Business Branding.',
    defaultPreset: 'exploded',
  },
  {
    id: 'co-marketing',
    label: 'Co-Marketing',
    path: '/co-marketing',
    title: 'Co-Marketing & Strategic Alliances — BTA Globalˣ',
    description:
      'Collaborative branding, flagship stage sponsorships, and cross-border co-marketing across Asia, the Middle East, and Europe.',
    defaultPreset: 'meridian',
  },
  {
    id: 'testimonials',
    label: 'Testimonials',
    path: '/testimonials',
    title: 'Testimonials & Voices — BTA Globalˣ',
    description:
      'Hear from founders, workshop cohorts, cultural partners, and delegates across the BTA Globalˣ community.',
    defaultPreset: 'nexus',
  },
  {
    id: 'mission',
    label: 'Mission',
    path: '/mission',
    title: 'Our Mission & Corporate Profile — BTA Globalˣ',
    description:
      'Organically forging trust that lasts — the founder message, tri-continental purpose, and corporate record of BTA Globalˣ.',
    defaultPreset: 'meridian',
  },
];

export function resolveRouteFromPath(pathname: string): RouteId {
  const clean = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  const match = NAV_ITEMS.find((item) => item.path === clean);
  return match ? match.id : 'home';
}

export function getNavItem(route: RouteId): NavItem {
  return NAV_ITEMS.find((item) => item.id === route) ?? NAV_ITEMS[0];
}

export interface EventRecord {
  id: string;
  title: string;
  category: Exclude<EventCategory, 'all'>;
  categoryLabel: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  status: 'Archive' | 'Flagship Edition' | 'Preview';
  summary: string;
  keyPeople: string[];
  image: string;
  imageAlt: string;
  provenanceNote?: string;
}

export function filterEvents(
  events: EventRecord[],
  category: EventCategory,
  query = '',
): EventRecord[] {
  const normalizedQuery = query.trim().toLowerCase();
  return events.filter((event) => {
    const matchesCategory = category === 'all' || event.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      event.title,
      event.venue,
      event.summary,
      event.categoryLabel,
      ...event.keyPeople,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function toggleBookmarkId(currentIds: string[], id: string): string[] {
  if (currentIds.includes(id)) {
    return currentIds.filter((item) => item !== id);
  }
  return [...currentIds, id];
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateNewsletterEmail(email: string): ValidationResult {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, errors: { email: 'Please enter your email address.' } };
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return { valid: false, errors: { email: 'Please enter a valid email address.' } };
  }
  return { valid: true, errors: {} };
}

export interface InquiryPayload {
  type: InquiryType;
  fullName: string;
  email: string;
  organization: string;
  region: string;
  awardCategory?: string;
  message: string;
}

export function validateInquiryForm(payload: InquiryPayload): ValidationResult {
  const errors: Record<string, string> = {};
  if (!payload.fullName.trim() || payload.fullName.trim().length < 2) {
    errors.fullName = 'Please provide your full name.';
  }
  if (!payload.email.trim() || !EMAIL_PATTERN.test(payload.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }
  if (!payload.organization.trim()) {
    errors.organization = 'Please provide your company or organization.';
  }
  if (payload.type === 'nomination' && !payload.awardCategory?.trim()) {
    errors.awardCategory = 'Please select an Excellence Awards category.';
  }
  if (!payload.message.trim() || payload.message.trim().length < 10) {
    errors.message = 'Please share a brief note (at least 10 characters).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface SculpturePresetTarget {
  cameraPos: [number, number, number];
  lookTarget: [number, number, number];
  ringSpread: number;
  xTilt: number;
  coreScale: number;
  orbitSpeed: number;
}

export const SCULPTURE_PRESETS: Record<SculpturePresetId, SculpturePresetTarget> = {
  nexus: {
    cameraPos: [0.35, 0.95, 8.9],
    lookTarget: [0, -0.1, 0],
    ringSpread: 0.0,
    xTilt: 0.14,
    coreScale: 1.0,
    orbitSpeed: 0.24,
  },
  trophy: {
    cameraPos: [2.4, 1.75, 6.7],
    lookTarget: [0, 0.15, 0],
    ringSpread: 0.28,
    xTilt: 0.06,
    coreScale: 1.16,
    orbitSpeed: 0.18,
  },
  meridian: {
    cameraPos: [-2.8, 2.15, 7.4],
    lookTarget: [0, 0.05, 0],
    ringSpread: 0.55,
    xTilt: 0.34,
    coreScale: 0.96,
    orbitSpeed: 0.34,
  },
  exploded: {
    cameraPos: [2.1, 1.45, 9.0],
    lookTarget: [0, 0.08, 0],
    ringSpread: 1.0,
    xTilt: 0.26,
    coreScale: 1.1,
    orbitSpeed: 0.14,
  },
};

export interface SculptureFinishSpec {
  id: SculptureFinishId;
  label: string;
  metalColor: number;
  accentColor: number;
  plinthColor: number;
  roughness: number;
  metalness: number;
  swatchHex: string;
}

export const SCULPTURE_FINISHES: Record<SculptureFinishId, SculptureFinishSpec> = {
  cobalt: {
    id: 'cobalt',
    label: 'BTA Cobalt',
    metalColor: 0x3574d1,
    accentColor: 0x6ec1e4,
    plinthColor: 0x101c33,
    roughness: 0.2,
    metalness: 0.88,
    swatchHex: '#3574D1',
  },
  midnight: {
    id: 'midnight',
    label: 'Midnight Navy',
    metalColor: 0x1a2d52,
    accentColor: 0x4e8de8,
    plinthColor: 0x09111f,
    roughness: 0.24,
    metalness: 0.9,
    swatchHex: '#14213D',
  },
  glacier: {
    id: 'glacier',
    label: 'Glacier Chrome',
    metalColor: 0xdbe9f8,
    accentColor: 0x3574d1,
    plinthColor: 0x14213d,
    roughness: 0.16,
    metalness: 0.92,
    swatchHex: '#DCEBF9',
  },
};

export function getSculpturePreset(id: SculpturePresetId): SculpturePresetTarget {
  return SCULPTURE_PRESETS[id] ?? SCULPTURE_PRESETS.nexus;
}

export function resolveScrollChapterPreset(progress: number): SculpturePresetId {
  const clamped = Math.min(Math.max(progress, 0), 1);
  if (clamped < 0.25) return 'nexus';
  if (clamped < 0.55) return 'trophy';
  if (clamped < 0.8) return 'meridian';
  return 'exploded';
}

/* ============================================================================
   9-CHAPTER CONTINUOUS SCROLL MOVIE CHOREOGRAPHY ENGINE (PURE, UNIT-TESTED)
============================================================================ */

export interface MovieChapterSpec {
  index: number;
  numeral: string;
  id: string;
  shortLabel: string;
  start: number;
  end: number;
  polarity: ThemePolarity;
  bgRgb: [number, number, number];
  accentHex: string;
}

export const MOVIE_CHAPTERS: MovieChapterSpec[] = [
  {
    index: 0,
    numeral: '01',
    id: 'act-overture',
    shortLabel: 'Overture',
    start: 0.0,
    end: 0.11,
    polarity: 'light',
    bgRgb: [236, 242, 250], // #ECF2FA Glacial Mist
    accentHex: '#2460B8',
  },
  {
    index: 1,
    numeral: '02',
    id: 'act-portal',
    shortLabel: 'The Portal',
    start: 0.11,
    end: 0.21,
    polarity: 'dark',
    bgRgb: [13, 25, 48], // #0D1930 Architectural Sapphire Dusk
    accentHex: '#6EC1E4',
  },
  {
    index: 2,
    numeral: '03',
    id: 'act-globe',
    shortLabel: 'Global Network',
    start: 0.21,
    end: 0.34,
    polarity: 'dark',
    bgRgb: [11, 22, 44], // #0B162C Deep Sapphire
    accentHex: '#6EC1E4',
  },
  {
    index: 3,
    numeral: '04',
    id: 'act-awards',
    shortLabel: 'Excellence Awards',
    start: 0.34,
    end: 0.47,
    polarity: 'dark',
    bgRgb: [7, 11, 20], // #070B14 Black-Tie Gala Obsidian
    accentHex: '#D8B878',
  },
  {
    index: 4,
    numeral: '05',
    id: 'act-chronometer',
    shortLabel: '12 Hours at Senibong',
    start: 0.47,
    end: 0.59,
    polarity: 'light',
    bgRgb: [246, 249, 253], // #F6F9FD Crisp Daylight Paper
    accentHex: '#2460B8',
  },
  {
    index: 5,
    numeral: '06',
    id: 'act-training',
    shortLabel: 'Applied Mastery',
    start: 0.59,
    end: 0.71,
    polarity: 'light',
    bgRgb: [223, 232, 245], // #DFE8F5 Cool Slate Mist
    accentHex: '#1D4ED8',
  },
  {
    index: 6,
    numeral: '07',
    id: 'act-archive',
    shortLabel: '2023–2026 Reel',
    start: 0.71,
    end: 0.83,
    polarity: 'dark',
    bgRgb: [10, 18, 34], // #0A1222 Deep Gallery Navy
    accentHex: '#6EC1E4',
  },
  {
    index: 7,
    numeral: '08',
    id: 'act-manifesto',
    shortLabel: 'Givers Get',
    start: 0.83,
    end: 0.92,
    polarity: 'light',
    bgRgb: [248, 251, 255], // #F8FBFF Luminous Pearl
    accentHex: '#2460B8',
  },
  {
    index: 8,
    numeral: '09',
    id: 'act-convergence',
    shortLabel: 'Convergence',
    start: 0.92,
    end: 1.0,
    polarity: 'dark',
    bgRgb: [11, 22, 44], // #0B162C Royal Cobalt Twilight
    accentHex: '#6EC1E4',
  },
];

export function resolveChapterIndex(progress: number): number {
  const p = Math.min(Math.max(progress, 0), 1);
  for (let i = MOVIE_CHAPTERS.length - 1; i >= 0; i--) {
    if (p >= MOVIE_CHAPTERS[i].start) {
      return i;
    }
  }
  return 0;
}

export interface AtmosphereState {
  chapterIndex: number;
  polarity: ThemePolarity;
  bgRgb: [number, number, number];
  bgCss: string;
  accentHex: string;
  luminance: number;
}

function clamp01(v: number): number {
  return Math.min(Math.max(v, 0), 1);
}

function smoothstep01(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

export function resolveAtmosphereAtProgress(progress: number): AtmosphereState {
  const p = clamp01(progress);
  const idx = resolveChapterIndex(p);
  const cur = MOVIE_CHAPTERS[idx];
  const next = MOVIE_CHAPTERS[Math.min(idx + 1, MOVIE_CHAPTERS.length - 1)];

  // Smooth cross-fade across the final 35% of each chapter band
  const span = Math.max(cur.end - cur.start, 0.001);
  const localT = clamp01((p - cur.start) / span);
  const blend = idx < MOVIE_CHAPTERS.length - 1 ? smoothstep01((localT - 0.65) / 0.35) : 0;

  const r = Math.round(cur.bgRgb[0] + (next.bgRgb[0] - cur.bgRgb[0]) * blend);
  const g = Math.round(cur.bgRgb[1] + (next.bgRgb[1] - cur.bgRgb[1]) * blend);
  const b = Math.round(cur.bgRgb[2] + (next.bgRgb[2] - cur.bgRgb[2]) * blend);
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

  return {
    chapterIndex: idx,
    polarity: luminance > 0.52 ? 'light' : 'dark',
    bgRgb: [r, g, b],
    bgCss: `rgb(${r}, ${g}, ${b})`,
    accentHex: blend > 0.5 ? next.accentHex : cur.accentHex,
    luminance,
  };
}

export interface SceneMorphWeights {
  crest: number;
  particles: number;
  globe: number;
  trophy: number;
  orrery: number;
  prisms: number;
  convergence: number;
}

function bell(p: number, fadeInStart: number, peakStart: number, peakEnd: number, fadeOutEnd: number): number {
  if (p <= fadeInStart || p >= fadeOutEnd) return 0;
  if (p >= peakStart && p <= peakEnd) return 1;
  if (p < peakStart) return smoothstep01((p - fadeInStart) / Math.max(peakStart - fadeInStart, 0.0001));
  return 1 - smoothstep01((p - peakEnd) / Math.max(fadeOutEnd - peakEnd, 0.0001));
}

export function resolveMorphWeights(progress: number): SceneMorphWeights {
  const p = clamp01(progress);
  return {
    // Act 1: Authentic BTA Ribbed Crest (0.00 -> 0.13)
    crest: p <= 0.08 ? 1 : 1 - smoothstep01((p - 0.08) / 0.05),
    // Act 2: Flowing 240-Particle Portal Bridge (0.09 -> 0.22)
    particles: bell(p, 0.09, 0.13, 0.19, 0.22),
    // Act 3: Tri-Continental Glass & Titanium Globe (0.20 -> 0.34)
    globe: bell(p, 0.20, 0.23, 0.31, 0.34),
    // Act 4: Black-Tie Excellence Awards Trophy & Beams (0.335 -> 0.475)
    trophy: bell(p, 0.335, 0.365, 0.45, 0.475),
    // Act 6: Precision 3-Ring Training Orrery (0.58 -> 0.715)
    orrery: bell(p, 0.58, 0.61, 0.685, 0.715),
    // Act 7 & 8: Ambient Depth Dust & Ethereal Prisms (0.71 -> 0.925)
    prisms: bell(p, 0.71, 0.76, 0.89, 0.925),
    // Act 9: Grand Re-Convergence BTA Crest (0.91 -> 1.00)
    convergence: p >= 0.94 ? 1 : smoothstep01((p - 0.905) / 0.035),
  };
}

/**
 * Computes normalized 0..1 movie progress locked directly to the live DOM positions
 * of the 9 chapter sections, ensuring 100% alignment even with GSAP pin-spacers.
 */
export function computeChapterAlignedProgress(
  sectionRects: Array<{ top: number; height: number }>,
  viewportAnchorY: number,
): number {
  if (sectionRects.length === 0) return 0;
  const count = Math.min(sectionRects.length, MOVIE_CHAPTERS.length);

  // Before the first section anchor
  if (viewportAnchorY <= sectionRects[0].top) {
    return MOVIE_CHAPTERS[0].start;
  }

  for (let i = 0; i < count; i++) {
    const rect = sectionRects[i];
    const nextTop =
      i + 1 < count ? sectionRects[i + 1].top : rect.top + Math.max(rect.height, 1);
    const span = Math.max(nextTop - rect.top, 1);

    if (viewportAnchorY >= rect.top && viewportAnchorY < nextTop) {
      const localT = clamp01((viewportAnchorY - rect.top) / span);
      const chapter = MOVIE_CHAPTERS[i];
      return chapter.start + localT * (chapter.end - chapter.start);
    }
  }

  return 1;
}

