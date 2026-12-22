import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MOVIE_CHAPTERS,
  computeChapterAlignedProgress,
  filterEvents,
  getSculpturePreset,
  resolveAtmosphereAtProgress,
  resolveChapterIndex,
  resolveMorphWeights,
  resolveRouteFromPath,
  resolveScrollChapterPreset,
  toggleBookmarkId,
  validateInquiryForm,
  validateNewsletterEmail,
  type EventRecord,
} from './btaLogic.ts';

const SAMPLE_EVENTS: EventRecord[] = [
  {
    id: 'anniversary-awards-2025',
    title: '2nd Anniversary & BTA GlobalX Excellence Awards',
    category: 'awards',
    categoryLabel: 'Awards & Gala',
    dateLabel: '26 July 2025',
    timeLabel: '10:00 AM – 10:30 PM',
    venue: 'Senibong Golf Club, Johor Bahru',
    status: 'Flagship Edition',
    summary: 'Flagship gala and awards ceremony.',
    keyPeople: ['Dr. Sangeeta Biswas'],
    image: '/gala.jpg',
    imageAlt: 'Gala',
  },
  {
    id: 'cashflow-2025',
    title: 'Cashflow Workshop',
    category: 'workshops',
    categoryLabel: 'Workshop',
    dateLabel: '12 February 2025',
    timeLabel: 'Full Day',
    venue: 'Senibong Golf Club',
    status: 'Archive',
    summary: 'Financial mindset training with Dr. Abang Abu.',
    keyPeople: ['Dr. Abang Abu'],
    image: '/workshop.jpg',
    imageAlt: 'Workshop',
  },
];

test('resolveRouteFromPath maps canonical and trailing-slash URLs accurately', () => {
  assert.equal(resolveRouteFromPath('/'), 'home');
  assert.equal(resolveRouteFromPath('/events/'), 'events');
  assert.equal(resolveRouteFromPath('/co-marketing'), 'co-marketing');
  assert.equal(resolveRouteFromPath('/mission/'), 'mission');
  assert.equal(resolveRouteFromPath('/unknown-route'), 'home');
});

test('filterEvents filters by category and search query', () => {
  assert.equal(filterEvents(SAMPLE_EVENTS, 'all', '').length, 2);
  assert.equal(filterEvents(SAMPLE_EVENTS, 'awards', '').length, 1);
  assert.equal(filterEvents(SAMPLE_EVENTS, 'all', 'abang abu').length, 1);
  assert.equal(filterEvents(SAMPLE_EVENTS, 'competitions', '').length, 0);
});

test('toggleBookmarkId adds and removes IDs idempotently', () => {
  const added = toggleBookmarkId([], 'awards-ceremony');
  assert.deepEqual(added, ['awards-ceremony']);
  const removed = toggleBookmarkId(added, 'awards-ceremony');
  assert.deepEqual(removed, []);
});

test('validateNewsletterEmail enforces non-empty valid emails', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('founder@btaglobalx.com').valid, true);
});

test('validateInquiryForm rejects incomplete inputs and requires award category for nominations', () => {
  const missingCategory = validateInquiryForm({
    type: 'nomination',
    fullName: 'Dr. Sangeeta Biswas',
    email: 'founder@btaglobalx.com',
    organization: 'BTA GlobalX',
    region: 'Asia',
    awardCategory: '',
    message: 'Nominating an outstanding cross-border leader.',
  });
  assert.equal(missingCategory.valid, false);
  assert.ok(missingCategory.errors.awardCategory);

  const validSubmission = validateInquiryForm({
    type: 'nomination',
    fullName: 'Dr. Sangeeta Biswas',
    email: 'founder@btaglobalx.com',
    organization: 'BTA GlobalX',
    region: 'Asia',
    awardCategory: 'Visionary Business Leadership Award',
    message: 'Nominating an outstanding cross-border leader.',
  });
  assert.equal(validSubmission.valid, true);
});

test('getSculpturePreset returns distinct exploded spread for exploded preset', () => {
  const nexus = getSculpturePreset('nexus');
  const exploded = getSculpturePreset('exploded');
  assert.equal(nexus.ringSpread, 0);
  assert.equal(exploded.ringSpread, 1);
});

test('resolveScrollChapterPreset maps normalized scroll progress across 4 choreography chapters', () => {
  assert.equal(resolveScrollChapterPreset(0), 'nexus');
  assert.equal(resolveScrollChapterPreset(0.35), 'trophy');
  assert.equal(resolveScrollChapterPreset(0.65), 'meridian');
  assert.equal(resolveScrollChapterPreset(0.95), 'exploded');
});

test('resolveChapterIndex maps normalized scroll progress cleanly across all 9 movie chapters', () => {
  assert.equal(MOVIE_CHAPTERS.length, 9);
  assert.equal(resolveChapterIndex(0), 0);
  assert.equal(resolveChapterIndex(0.15), 1);
  assert.equal(resolveChapterIndex(0.28), 2);
  assert.equal(resolveChapterIndex(0.41), 3);
  assert.equal(resolveChapterIndex(0.52), 4);
  assert.equal(resolveChapterIndex(0.64), 5);
  assert.equal(resolveChapterIndex(0.77), 6);
  assert.equal(resolveChapterIndex(0.87), 7);
  assert.equal(resolveChapterIndex(0.99), 8);
});

test('resolveAtmosphereAtProgress shifts dynamically between light and dark polarities', () => {
  const act1 = resolveAtmosphereAtProgress(0.02);
  assert.equal(act1.polarity, 'light');
  assert.ok(act1.luminance > 0.85);

  const act4 = resolveAtmosphereAtProgress(0.4);
  assert.equal(act4.polarity, 'dark');
  assert.ok(act4.luminance < 0.15);

  const act5 = resolveAtmosphereAtProgress(0.52);
  assert.equal(act5.polarity, 'light');

  const act9 = resolveAtmosphereAtProgress(0.98);
  assert.equal(act9.polarity, 'dark');
});

test('resolveMorphWeights activates the dedicated 3D scene for each chapter without negative values', () => {
  const wHero = resolveMorphWeights(0.02);
  assert.equal(wHero.crest, 1);
  assert.equal(wHero.globe, 0);

  const wGlobe = resolveMorphWeights(0.28);
  assert.equal(wGlobe.globe, 1);
  assert.equal(wGlobe.crest, 0);

  const wTrophy = resolveMorphWeights(0.42);
  assert.equal(wTrophy.trophy, 1);

  const wOrrery = resolveMorphWeights(0.65);
  assert.equal(wOrrery.orrery, 1);

  const wFinale = resolveMorphWeights(0.98);
  assert.equal(wFinale.convergence, 1);
});

test('computeChapterAlignedProgress stays 100% locked to DOM chapters even with tall GSAP pin spacers', () => {
  const rects = [
    { top: -3200, height: 900 },
    { top: -2300, height: 950 },
    { top: -1350, height: 1000 },
    { top: -350, height: 1000 },
    { top: 650, height: 1000 },
    { top: 1650, height: 1000 },
    { top: 2650, height: 4500 },
    { top: 7150, height: 950 },
    { top: 8100, height: 900 },
  ];
  const progress = computeChapterAlignedProgress(rects, 400);
  assert.equal(resolveChapterIndex(progress), 3);
  assert.equal(resolveAtmosphereAtProgress(progress).polarity, 'dark');
});

