import { ArrowUpRight, Bookmark, Calendar, Check, MapPin, Play, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DieCutSticker, RollingPillButton } from '../components/BtaStickers';
import {
  ANNIVERSARY_AGENDA,
  AWARD_CATEGORIES,
  EVENTS_DATA,
  OFFICIAL_VIDEOS,
  type OfficialVideoRecord,
} from '../data/btaData';
import { filterEvents, type EventCategory, type InquiryType } from '../utils/btaLogic';

interface EventsPageProps {
  bookmarkedSlots: string[];
  onToggleBookmark: (slotId: string) => void;
  onOpenInquiry: (type: InquiryType, awardCategory?: string) => void;
  onPlayVideo: (video: OfficialVideoRecord) => void;
}

const EVENT_FILTERS: Array<{ id: EventCategory; label: string }> = [
  { id: 'all', label: 'All Editions' },
  { id: 'awards', label: 'Awards & Gala' },
  { id: 'competitions', label: 'Cultural & Golf Expo' },
  { id: 'workshops', label: 'Executive Workshops' },
];

const EVENT_VIDEO_MAP: Record<string, OfficialVideoRecord> = {
  'anniversary-awards-2026': OFFICIAL_VIDEOS[1],
  'anniversary-awards-2025': OFFICIAL_VIDEOS[4],
  'kwc-malaysia-2025': OFFICIAL_VIDEOS[10],
  'cashflow-workshop-2025': OFFICIAL_VIDEOS[8],
  'johor-golf-expo-2024': OFFICIAL_VIDEOS[6],
};

export function EventsPage({
  bookmarkedSlots,
  onToggleBookmark,
  onOpenInquiry,
  onPlayVideo,
}: EventsPageProps) {
  const [category, setCategory] = useState<EventCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = useMemo(
    () => filterEvents(EVENTS_DATA, category, searchQuery),
    [category, searchQuery],
  );

  return (
    <div className="bg-[#09090D] pt-28 pb-20 text-white sm:pt-32">
      {/* Page Hero */}
      <section className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111219] p-8 sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#C9A45C]/15 blur-3xl" />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
              BTA Globalˣ · Flagship Calendar &amp; Archive
            </span>
            <DieCutSticker variant="gold" rotate="-4deg">
              SHERATON JB · SENIBONG
            </DieCutSticker>
          </div>
          <h1 className="mt-5 font-display text-4xl uppercase leading-[0.94] tracking-tight text-white sm:text-6xl lg:text-7xl">
            EVENTS &amp;
            <br />
            <span className="text-[#E3C17C]">EXCELLENCE AWARDS</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            From the 3rd Year Anniversary at Sheraton Johor Bahru and 2nd Anniversary Gala at
            Senibong Golf Club to Johor Golf Expo, KWC Malaysia finals, and executive intensives.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <RollingPillButton
              label="Nominate For Awards"
              variant="gold"
              onClick={() => onOpenInquiry('nomination', AWARD_CATEGORIES[0].name)}
              icon={<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
            />
            <RollingPillButton
              label="Watch 3rd Anniversary Film"
              variant="glass"
              onClick={() => onPlayVideo(OFFICIAL_VIDEOS[1])}
              icon={<Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />}
            />
          </div>
        </div>
      </section>

      {/* Filterable Real Event Archive */}
      <section className="mx-auto mt-14 max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 rounded-[24px] border border-white/10 bg-[#111219] p-4 sm:flex-row sm:items-center sm:p-5">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter events">
            {EVENT_FILTERS.map((item) => {
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#C9A45C] text-[#09090D]'
                      : 'border border-white/12 bg-white/[0.04] text-white/75 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <label htmlFor="events-search-input" className="sr-only">
              Search events by title, venue, or speaker
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-white/45"
              aria-hidden="true"
            />
            <input
              id="events-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search venue, year, or speaker..."
              className="w-full rounded-full border border-white/12 bg-[#09090D] py-2.5 pr-4 pl-10 text-xs text-white placeholder:text-white/40 focus:border-[#C9A45C] focus:outline-none"
            />
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="mt-8 rounded-[28px] border border-white/10 bg-[#111219] p-12 text-center">
            <p className="font-syne text-lg font-bold text-white">No matching events found</p>
            <p className="mt-2 text-sm text-white/60">
              Try clearing your search filter or selecting All Editions.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
              }}
              className="mt-5 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#09090D] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredEvents.map((event) => {
              const linkedVideo = EVENT_VIDEO_MAP[event.id] ?? OFFICIAL_VIDEOS[0];
              return (
                <article
                  key={event.id}
                  className="group flex flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#111219] transition-all hover:border-white/25"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <img
                      src={event.image}
                      alt={event.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090D]/85 via-transparent to-black/20" />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#C9A45C] px-3 py-1 font-mono-tabular text-[10px] font-bold uppercase tracking-[0.12em] text-[#09090D]">
                        {event.status}
                      </span>
                      <span className="rounded-full border border-white/20 bg-black/65 px-3 py-1 font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-white backdrop-blur-md">
                        {event.categoryLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onPlayVideo(linkedVideo)}
                      aria-label={`Play official video for ${event.title}`}
                      className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#09090D] shadow-lg transition-transform hover:scale-105 cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Watch Film</span>
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 font-mono-tabular text-[11px] text-white/60">
                        <span className="inline-flex items-center gap-1.5 text-[#E3C17C]">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {event.dateLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {event.venue}
                        </span>
                      </div>

                      <h2 className="mt-3 font-syne text-xl font-bold text-white sm:text-2xl">
                        {event.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-white/65">{event.summary}</p>
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-4">
                      <p className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-white/45">
                        Key Leaders &amp; Partners
                      </p>
                      <p className="mt-1 text-xs text-white/80">{event.keyPeople.join(' · ')}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Excellence Awards Categories */}
      <section className="mx-auto mt-16 max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <div className="rounded-[32px] border border-white/10 bg-[#111219] p-7 sm:p-10 lg:p-12">
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
            Annual Conferral Categories
          </p>
          <h2 className="mt-2 font-display text-3xl uppercase tracking-tight text-white sm:text-5xl">
            EXCELLENCE AWARDS HONOURS
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {AWARD_CATEGORIES.map((award) => (
              <div
                key={award.id}
                className="flex flex-col justify-between rounded-[24px] border border-white/10 bg-[#09090D] p-6"
              >
                <div>
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#E3C17C]">
                    {award.subtitle}
                  </span>
                  <h3 className="mt-2 font-syne text-xl font-bold text-white">{award.name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/65">{award.criteria}</p>
                  {award.note && (
                    <p className="mt-3 font-mono-tabular text-[11px] text-white/45">{award.note}</p>
                  )}
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry('nomination', award.name)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/50 bg-[#C9A45C]/10 px-4 py-2 text-xs font-semibold text-[#E3C17C] transition-colors hover:bg-[#C9A45C] hover:text-[#09090D] cursor-pointer"
                  >
                    <span>Nominate for {award.name.split(' ')[0]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bookmarkable Full-Day Schedule */}
      <section className="mx-auto mt-16 max-w-[1340px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
              Delegate Planner
            </p>
            <h2 className="mt-2 font-display text-3xl uppercase text-white sm:text-4xl">
              FULL-DAY PROGRAMME SCHEDULE
            </h2>
          </div>
          <span className="rounded-full border border-[#C9A45C]/40 bg-[#C9A45C]/12 px-4 py-2 font-mono-tabular text-xs font-semibold text-[#E3C17C]">
            Saved Sessions: {bookmarkedSlots.length} / {ANNIVERSARY_AGENDA.length}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {ANNIVERSARY_AGENDA.map((slot) => {
            const saved = bookmarkedSlots.includes(slot.id);
            return (
              <div
                key={slot.id}
                className={`flex items-start justify-between gap-4 rounded-[22px] border p-5 ${
                  saved
                    ? 'border-[#C9A45C]/50 bg-[#C9A45C]/[0.07]'
                    : 'border-white/10 bg-[#111219]'
                }`}
              >
                <div>
                  <p className="font-mono-tabular text-[11px] text-[#E3C17C]">{slot.time}</p>
                  <h3 className="mt-1.5 font-syne text-base font-bold text-white">{slot.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/65">{slot.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(slot.id)}
                  aria-pressed={saved}
                  aria-label={saved ? `Unsave ${slot.title}` : `Save ${slot.title}`}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    saved
                      ? 'bg-[#C9A45C] text-[#09090D]'
                      : 'border border-white/15 bg-white/[0.05] text-white hover:border-[#C9A45C]'
                  }`}
                >
                  {saved ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{saved ? 'Saved' : 'Save'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
