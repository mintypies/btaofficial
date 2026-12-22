import type { EventRecord } from '../utils/btaLogic';

/**
 * 100% Real BTA GlobalX Brand & Event Photography
 * All images downloaded locally from btaglobalx.com, official @BTAGlobalx YouTube channel,
 * and TNC Press coverage — zero generic AI stock images.
 */
export const ASSETS = {
  logo: '/assets/bta/BTA-Globalx-logo-transparent.png',
  // Clean editorial real 3rd Year Anniversary & Excellence Awards 2026 (Sheraton Johor Bahru)
  galaStage2026: '/assets/bta/events/gala-stage-2026-editorial.jpg',
  sheratonShowcase2026: '/assets/bta/events/anniversary-3rd-2026.jpg',
  sheratonPerformance2026: '/assets/bta/events/awards-2026-sheraton-jb.jpg',
  // Official Gold Excellence Awards Emblem
  awardsEmblemGold: '/assets/bta/events/awards-2025-senibong.jpg',
  // Clean editorial real 2nd Year Anniversary & Excellence Awards 2025 (Senibong Golf Club)
  anniversary2nd2025: '/assets/bta/events/anniversary-2nd-2025-editorial.jpg',
  julyGala2025: '/assets/bta/events/july-2025-gala-editorial.jpg',
  // Real KWC Malaysia 2025 Relaunch Press Conference (Senibong Golf Club)
  kwcPress2025: '/assets/bta/events/kwc-malaysia-relaunch-senibong-2025.jpg',
  // Clean editorial real Johor Golf Expo & Ladies International Pro-Am 2024 (Senibong Golf Club)
  proAmAwards2024: '/assets/bta/events/pro-am-awards-2024-editorial.jpg',
  proAmLounge2024: '/assets/bta/events/pro-am-golfers-lounge-2024.jpg',
  johorGolfExpo2024: '/assets/bta/events/johor-golf-expo-2024.jpg',
  // Real BTA Beauty Lounge Soft Launch (Jan 2025, Senibong Golf Club)
  beautyLoungeLaunch2025: '/assets/bta/events/jan-2025-grand-celebration.jpg',
  // Official Profile Video Thumbnail (Notable Associates)
  officialProfile: '/assets/bta/events/official-profile-video.jpg',
} as const;

export const COMPANY_INFO = {
  brandWordmark: 'BTA Global',
  brandSuperscript: 'x',
  legalName: 'BTA GLOBALX SDN. BHD.',
  registrationNumber: '1516208H / 202301022285',
  incorporatedDate: '13 June 2023',
  jurisdiction: 'Johor, Malaysia',
  hubs: 'Johor Bahru, Malaysia · Singapore',
  regions: ['Asia', 'Middle East', 'Europe'],
  ethos: 'Givers Get',
  tagline: 'Organically Forging Trust that Lasts',
  email: 'btaglobalx@gmail.com',
  phone: '+65 8206 8483',
  facebookUrl: 'https://www.facebook.com/btaglobalx/',
  youtubeUrl: 'https://www.youtube.com/@BTAGlobalx',
  founderName: 'H.E. Amb. Dr. Sangeeta Biswas, M.D.',
  founderTitle: 'Founder of BTA Globalˣ & Ayu Herba™ Pte. Ltd.',
};

export type VideoCategory = 'all' | 'awards' | 'golf-lifestyle' | 'talks-global';

export interface OfficialVideoRecord {
  id: string;
  youtubeId: string;
  title: string;
  category: Exclude<VideoCategory, 'all'>;
  categoryLabel: string;
  dateLabel: string;
  location: string;
  thumbnail: string;
  summary: string;
}

export const OFFICIAL_VIDEOS: OfficialVideoRecord[] = [
  {
    id: 'vid-profile',
    youtubeId: 'DYpXdlmiGlI',
    title: 'BTA Globalˣ Official Profile Video — Building Trust Beyond Borders',
    category: 'talks-global',
    categoryLabel: 'Corporate Profile',
    dateLabel: 'Official Film',
    location: 'Malaysia · Singapore · International',
    thumbnail: ASSETS.julyGala2025,
    summary:
      'An introduction to the BTA Globalˣ leadership network, international associates, and cross-border mission across Asia, the Middle East, and Europe.',
  },
  {
    id: 'vid-3rd-sheraton',
    youtubeId: 'jyKMj7JDfFE',
    title: '3rd Year Anniversary & Excellence Awards 2026 — Sheraton Johor Bahru',
    category: 'awards',
    categoryLabel: 'Anniversary & Awards',
    dateLabel: '2026',
    location: 'Sheraton Johor Bahru, Malaysia',
    thumbnail: ASSETS.sheratonPerformance2026,
    summary:
      'Highlights from the 3rd Anniversary celebration and Excellence Awards gala convening international delegates, partners, and honourees at Sheraton Johor Bahru.',
  },
  {
    id: 'vid-3rd-gala',
    youtubeId: 'hc80gohOCTE',
    title: 'Celebrating 3 Years of Success — BTA Globalˣ 3rd Anniversary Gala',
    category: 'awards',
    categoryLabel: 'Anniversary & Awards',
    dateLabel: '2026',
    location: 'Johor Bahru, Malaysia',
    thumbnail: ASSETS.galaStage2026,
    summary:
      'Stage honours, laureate recognitions, and reflections from Dr. Sangeeta Biswas and the BTA Globalˣ leadership community marking three years of growth.',
  },
  {
    id: 'vid-3rd-showcase',
    youtubeId: '4QHCBe8H7vM',
    title: '3rd Anniversary Partner & Brand Showcase — Sheraton Johor Bahru',
    category: 'awards',
    categoryLabel: 'Anniversary & Awards',
    dateLabel: '2026',
    location: 'Sheraton Johor Bahru, Malaysia',
    thumbnail: ASSETS.sheratonShowcase2026,
    summary:
      'Exhibitors, wellness brands, and co-marketing partners connecting directly with delegates during the 3rd Anniversary exhibition programme.',
  },
  {
    id: 'vid-2nd-awards',
    youtubeId: 'j_BIB7GudUs',
    title: 'BTA Globalˣ Excellence Awards 2025 — Official Ceremony Film',
    category: 'awards',
    categoryLabel: 'Anniversary & Awards',
    dateLabel: '26 July 2025',
    location: 'Senibong Golf Club, Johor Bahru',
    thumbnail: ASSETS.anniversary2nd2025,
    summary:
      'Full highlight reel of the 2nd Anniversary Celebration & BTA Globalˣ Excellence Awards 2025 hosted at Senibong Golf Club.',
  },
  {
    id: 'vid-proam-awards',
    youtubeId: '-jNMcxCcov0',
    title: 'Ladies International Pro-Am Award Ceremony — Johor Golf Expo',
    category: 'golf-lifestyle',
    categoryLabel: 'Golf Expo & Lifestyle',
    dateLabel: '16 September 2024',
    location: 'Senibong Golf Club, Gelang Patah',
    thumbnail: ASSETS.proAmAwards2024,
    summary:
      'Dr. Sangeeta Biswas and tournament officials presenting awards at the Ladies International Pro-Am ceremony during Johor Golf Expo.',
  },
  {
    id: 'vid-golf-expo',
    youtubeId: 'QqkixSE17ho',
    title: 'Johor Golf Expo 2024 — Exhibitors, Officials & Community Highlights',
    category: 'golf-lifestyle',
    categoryLabel: 'Golf Expo & Lifestyle',
    dateLabel: 'October 2024',
    location: 'Senibong Golf Club, Johor Bahru',
    thumbnail: ASSETS.johorGolfExpo2024,
    summary:
      'Founder Dr. Sangeeta Biswas engaging exhibitors, regional officials, and visiting guests across the multi-day Johor Golf Expo at Senibong.',
  },
  {
    id: 'vid-proam-lounge',
    youtubeId: 'Ub4oEwFWJh4',
    title: 'International Pro-Am Golfers Visit BTA Beauty Lounge',
    category: 'golf-lifestyle',
    categoryLabel: 'Golf Expo & Lifestyle',
    dateLabel: '16 October 2024',
    location: 'Senibong Golf Club, Gelang Patah',
    thumbnail: ASSETS.proAmLounge2024,
    summary:
      'Visiting international Pro-Am athletes welcomed at BTA Beauty Lounge for integrated wellness hospitality and community exchange.',
  },
  {
    id: 'vid-jan-2025',
    youtubeId: 'M5_vZco0oBE',
    title: 'BTA Beauty Lounge Soft Launch & Grand Celebration',
    category: 'golf-lifestyle',
    categoryLabel: 'Golf Expo & Lifestyle',
    dateLabel: '15 January 2025',
    location: 'Senibong Golf Club, Johor Bahru',
    thumbnail: ASSETS.beautyLoungeLaunch2025,
    summary:
      'Members, wellness partners, and guests celebrating the official soft launch of BTA Beauty Lounge at Senibong Golf Club.',
  },
  {
    id: 'vid-bta-talk',
    youtubeId: 'jUP8Z0GEsKk',
    title: 'BTA Talk: Subconscious Projection — with Associate Michelle Koh',
    category: 'talks-global',
    categoryLabel: 'Talks & Global',
    dateLabel: 'BTA Talk Series',
    location: 'BTA Globalˣ Knowledge Series',
    thumbnail: ASSETS.julyGala2025,
    summary:
      'Executive dialogue exploring mindset clarity, leadership presence, and personal growth with BTA Globalˣ associate Michelle Koh.',
  },
  {
    id: 'vid-sarawak-tv',
    youtubeId: 'emPXQruxUyU',
    title: 'Berita Pagi Sarawak — Launch of the Sustainable Longhouse',
    category: 'talks-global',
    categoryLabel: 'Talks & Global',
    dateLabel: '19 September 2023',
    location: 'Sarawak, Malaysia (Broadcast Coverage)',
    thumbnail: ASSETS.kwcPress2025,
    summary:
      'Regional broadcast news feature documenting BTA Globalˣ community sustainability initiatives in East Malaysia.',
  },
  {
    id: 'vid-uk-tour',
    youtubeId: 'OzAiinZINPs',
    title: 'BTA Globalˣ UK Study Tour & London Showcase',
    category: 'talks-global',
    categoryLabel: 'Talks & Global',
    dateLabel: '7 – 9 July 2023',
    location: 'London, United Kingdom',
    thumbnail: ASSETS.sheratonShowcase2026,
    summary:
      'Cross-continental delegation tour connecting Malaysian and Singaporean associates with UK showcases including Westfield London.',
  },
];

export const NOTABLE_ASSOCIATES: string[] = [
  'Nishtha Shrivastava',
  'Nur Ashiken Zainal',
  'Razali Bin Awang',
  'Remalin Chan',
  'Rohani Mahmed',
  'Sahil Ahmed',
  'Shama Iqbal',
  'Shashni',
  'Sri Widiawati',
  'Tanshiba Naorin',
  'Tiffany Khoo Lay Luan',
  'Victoria Yang',
  'Wang Renqiang',
];

export interface PillarItem {
  index: string;
  id: 'events' | 'training' | 'co-marketing';
  title: string;
  summary: string;
  detail: string;
  metric: string;
  image: string;
  imageAlt: string;
}

export const CORE_PILLARS: PillarItem[] = [
  {
    index: '01',
    id: 'events',
    title: 'Events',
    summary: 'Flagship awards galas, regional expos, and international forums.',
    detail:
      'From the 3rd Year Anniversary & Excellence Awards at Sheraton Johor Bahru and 2nd Anniversary at Senibong Golf Club to Johor Golf Expo and KWC Malaysia national finals.',
    metric: 'Sheraton Johor Bahru · Senibong Golf Club',
    image: ASSETS.sheratonPerformance2026,
    imageAlt: 'BTA GlobalX 3rd Year Anniversary and Excellence Awards stage performance at Sheraton Johor Bahru',
  },
  {
    index: '02',
    id: 'training',
    title: 'Training',
    summary: 'Practitioner-led workshops built for measurable executive impact.',
    detail:
      'Applied masterclasses covering financial cashflow governance (Dr. Abang Abu), AI business branding, sustainable leadership, and the BTA Talk knowledge series.',
    metric: 'Cashflow · AI Branding · Executive Certification',
    image: ASSETS.proAmAwards2024,
    imageAlt: 'Dr. Sangeeta Biswas addressing participants and presenting awards at Senibong Golf Club',
  },
  {
    index: '03',
    id: 'co-marketing',
    title: 'Co-Marketing',
    summary: 'Strategic brand alliances across Asia, the Middle East, and Europe.',
    detail:
      'High-trust partner showcases, exhibition pavilions, UK & Dubai product launches, and media collaborations alongside partners such as KWC Asia Pacific and The New Channel.',
    metric: 'Malaysia · Singapore · Dubai · London',
    image: ASSETS.kwcPress2025,
    imageAlt: 'Dr. Sangeeta Biswas with KWC Asia Pacific and The New Channel partners at Senibong Golf Club',
  },
];

export const EVENTS_DATA: EventRecord[] = [
  {
    id: 'anniversary-awards-2026',
    title: '3rd Year Anniversary Celebration & BTA Globalˣ Excellence Awards 2026',
    category: 'awards',
    categoryLabel: 'Awards & Gala',
    dateLabel: '2026 Edition',
    timeLabel: 'Exhibition, Forum & Evening Gala',
    venue: 'Sheraton Johor Bahru, Malaysia',
    status: 'Flagship Edition',
    summary:
      'Marking three years since incorporation, the 2026 flagship edition at Sheraton Johor Bahru united brand exhibitions, cultural performances, partner showcases, and the formal BTA Globalˣ Excellence Awards ceremony.',
    keyPeople: ['H.E. Amb. Dr. Sangeeta Biswas, M.D.', 'BTA Globalˣ International Associates'],
    image: ASSETS.galaStage2026,
    imageAlt: 'Dr. Sangeeta Biswas and laureates on stage at the BTA GlobalX Anniversary Gala Night',
  },
  {
    id: 'anniversary-awards-2025',
    title: '2nd Anniversary Celebration & BTA Globalˣ Excellence Awards 2025',
    category: 'awards',
    categoryLabel: 'Awards & Gala',
    dateLabel: '26 July 2025',
    timeLabel: '10:00 AM – 10:30 PM',
    venue: 'Senibong Golf Club, Johor Bahru, Malaysia',
    status: 'Archive',
    summary:
      'A 12-hour flagship programme combining a Bazaar & Wellness Fair, Sustainable Leadership workshops, AI Business Branding seminars, the KWC 2025 Malaysia Final, local-cuisine dining, and the evening Excellence Awards Gala.',
    keyPeople: ['H.E. Amb. Dr. Sangeeta Biswas, M.D.', 'BTA Globalˣ Singapore & Malaysia'],
    image: ASSETS.anniversary2nd2025,
    imageAlt: 'Stage presentation at the BTA GlobalX 2nd Anniversary Gala at Senibong Golf Club',
  },
  {
    id: 'kwc-malaysia-2025',
    title: 'Karaoke World Championships (KWC) Malaysia 2025 Relaunch',
    category: 'competitions',
    categoryLabel: 'Cultural Alliance',
    dateLabel: '2 June 2025',
    timeLabel: 'Press Relaunch & Audition Roadshow',
    venue: 'Senibong Golf Club, Johor Bahru, Malaysia',
    status: 'Archive',
    summary:
      'KWC Asia Pacific relaunched the global vocal competition in Malaysia with Dr. Sangeeta Biswas serving as Country Partner, supported by The New Channel (TNC) and regional partners ahead of the Bangkok finals.',
    keyPeople: [
      'Dr. Sangeeta Biswas (Country Partner, Malaysia)',
      'Elle Quan (Director, KWC Asia Pacific)',
      'Apple Esplana-Manansala (KWC Philippines)',
      'Erwin Manansala (PuzzleBox BPO)',
    ],
    image: ASSETS.kwcPress2025,
    imageAlt: 'Official press photo of Dr. Sangeeta Biswas and KWC Asia Pacific leadership at Senibong Golf Club',
  },
  {
    id: 'cashflow-workshop-2025',
    title: 'Cashflow Workshop — Empowering Financial Mindsets',
    category: 'workshops',
    categoryLabel: 'Executive Workshop',
    dateLabel: '12 February 2025',
    timeLabel: 'Interactive Full-Day Session',
    venue: 'Senibong Golf Club, Johor Bahru, Malaysia',
    status: 'Archive',
    summary:
      'An interactive executive workshop convening BTA members, founders, fresh graduates, and corporate professionals to strengthen cashflow discipline and entrepreneurial financial resilience.',
    keyPeople: ['Dr. Abang Abu (Keynote Trainer)', 'H.E. Amb. Dr. Sangeeta Biswas, M.D.'],
    image: ASSETS.beautyLoungeLaunch2025,
    imageAlt: 'BTA GlobalX community gathering at Senibong Golf Club in Johor Bahru',
  },
  {
    id: 'johor-golf-expo-2024',
    title: 'Johor Golf Expo & Ladies International Pro-Am Awards',
    category: 'competitions',
    categoryLabel: 'Regional Expo & Lifestyle',
    dateLabel: 'September – October 2024',
    timeLabel: 'Multi-Day Trade & Hospitality Showcase',
    venue: 'Senibong Golf Club, Gelang Patah, Johor',
    status: 'Archive',
    summary:
      'Multi-day sports hospitality, exhibitor showcase, Ladies International Pro-Am award presentations, and international athlete visits hosted alongside BTA Beauty Lounge at Senibong Golf Club.',
    keyPeople: ['H.E. Amb. Dr. Sangeeta Biswas, M.D.', 'Senibong Golf Club & Pro-Am Officials'],
    image: ASSETS.proAmAwards2024,
    imageAlt: 'Dr. Sangeeta Biswas presenting awards at the Ladies International Pro-Am ceremony at Senibong Golf Club',
  },
];

export interface AgendaSlot {
  id: string;
  time: string;
  title: string;
  track: 'Leadership' | 'AI & Strategy' | 'Culture & Stage' | 'Gala & Dining';
  description: string;
}

export const ANNIVERSARY_AGENDA: AgendaSlot[] = [
  {
    id: 'slot-01',
    time: '10:00 AM – 12:00 PM',
    title: 'Opening Ceremony, Bazaar & Wellness Fair, and Sustainable Leadership',
    track: 'Leadership',
    description:
      'Official welcome, wellness fair showcase, workshop on Sustainable Leadership Empowering Entrepreneurs, and Next-Gen Entrepreneurs panel.',
  },
  {
    id: 'slot-02',
    time: '12:00 PM – 1:30 PM',
    title: 'Curated Local-Cuisine Buffet Lunch',
    track: 'Gala & Dining',
    description: 'Hosted culinary hospitality and cross-border founder networking.',
  },
  {
    id: 'slot-03',
    time: '2:00 PM – 4:00 PM',
    title: 'Executive Seminars: Branding Your Business with AI & Accelerating Profits',
    track: 'AI & Strategy',
    description:
      'Applied masterclasses on modern AI brand positioning and commercial growth frameworks.',
  },
  {
    id: 'slot-04',
    time: '5:00 PM – 6:30 PM',
    title: 'KWC 2025 Malaysia Final Competition',
    track: 'Culture & Stage',
    description:
      'Live national finals crowning Malaysia’s vocal ambassadors ahead of the international stage in Bangkok.',
  },
  {
    id: 'slot-05',
    time: '6:30 PM – 7:00 PM',
    title: 'Anniversary Cake Cutting Ceremony',
    track: 'Gala & Dining',
    description: 'Marking the June 2023 founding milestone of BTA Globalˣ.',
  },
  {
    id: 'slot-06',
    time: '7:00 PM – 8:00 PM',
    title: 'Evening Gala Buffet Dinner',
    track: 'Gala & Dining',
    description: 'Formal dinner seating with visiting delegates, award nominees, and regional partners.',
  },
  {
    id: 'slot-07',
    time: '8:00 PM – 10:00 PM',
    title: 'Anniversary Celebration, Excellence Awards Ceremony & Lucky Draw',
    track: 'Gala & Dining',
    description:
      'Conferral of the Lifetime Visionary, Entrepreneur Achiever, and Inspiring Social Transformation honours.',
  },
  {
    id: 'slot-08',
    time: '10:00 PM – 10:30 PM',
    title: 'Official Laureate Photoshoot & Closing',
    track: 'Culture & Stage',
    description: 'Commemorative portraits with laureates, country partners, and founding leaders.',
  },
];

export interface AwardCategory {
  id: string;
  name: string;
  subtitle: string;
  criteria: string;
  note?: string;
}

export const AWARD_CATEGORIES: AwardCategory[] = [
  {
    id: 'lifetime-visionary',
    name: 'Lifetime Visionary Excellence Award',
    subtitle: 'Enduring Leadership & Legacy',
    criteria:
      'Honours individuals whose lifelong dedication and visionary leadership have left a measurable mark across industry and society — including luminaries who continue contributing beyond conventional retirement.',
  },
  {
    id: 'entrepreneur-achiever',
    name: 'Entrepreneur Achiever Award',
    subtitle: 'Innovation & Resilient Growth',
    criteria:
      'Recognises founders and business leaders who have achieved standout commercial success through bold innovation, strategic discipline, and resilient leadership.',
  },
  {
    id: 'social-transformation',
    name: 'Inspiring Social Transformation Award',
    subtitle: 'Community Progress & Givers Get',
    criteria:
      'Highlights changemakers driving meaningful community elevation, education, and human-centered impact aligned with the Givers Get ethos.',
  },
  {
    id: 'honorary-doctorate',
    name: 'Honorary Doctorate Distinction',
    subtitle: 'Extraordinary Real-Life Contribution',
    criteria:
      'Special commendation recognising exceptional lifetime contributions to a professional field or broader society in association with partner international forums.',
    note: 'Conferred selectively via partner academic and forum review.',
  },
];

export interface JourneyMilestone {
  period: string;
  title: string;
  context: string;
  description: string;
}

export const TRAINING_JOURNEY: JourneyMilestone[] = [
  {
    period: '2009 – 2022',
    title: 'Foundational R&D, Wellness Education & Cross-Border Mentorship',
    context: 'Singapore · Malaysia · India · Europe',
    description:
      'Built on over two decades of hands-on practitioner education, herbal product R&D, women’s entrepreneurship mentorship, and international forum leadership through Ayu Herba Pte. Ltd.',
  },
  {
    period: 'June – Oct 2023',
    title: 'Incorporation of BTA Globalˣ Sdn. Bhd. & UK / Dubai Delegations',
    context: 'Johor · London · Sarawak · Dubai UAE',
    description:
      'Formalised BTA Globalˣ Sdn. Bhd. (13 June 2023), launched the UK Study Tour in London (July 2023), featured on Berita Pagi Sarawak (Sept 2023), and hosted Entrepreneur Awards & Product Launch in Dubai (Oct 2023).',
  },
  {
    period: '2024 – 2026',
    title: 'Executive Cashflow Workshops, AI Branding & Annual Excellence Awards',
    context: 'Senibong Golf Club · Sheraton Johor Bahru',
    description:
      'Expanded into full-scale practitioner programmes — including Dr. Abang Abu’s Cashflow Workshop, AI Branding masterclasses, BTA Talk sessions, Johor Golf Expo, and the 2nd & 3rd Anniversary Excellence Awards.',
  },
];

export interface TrainingProgram {
  id: string;
  title: string;
  format: string;
  summary: string;
  modules: string[];
  outcome: string;
}

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'online-courses',
    title: 'Online Courses',
    format: 'Flexible Executive Modules',
    summary:
      'Self-paced and cohort-guided curricula on brand positioning, cross-border co-marketing, and event architecture for founders operating across time zones.',
    modules: [
      'Cross-Border Brand Narrative & Positioning',
      'Event Architecture: From Concept to Gala Execution',
      'AI-Assisted Content & Commercial Acceleration',
    ],
    outcome: 'Structured playbooks ready for immediate deployment in your venture.',
  },
  {
    id: 'certification',
    title: 'Certification',
    format: 'Recognised Practitioner Pathways',
    summary:
      'Competency-based credentials validating strategic proficiency in event orchestration, financial mindset leadership, and collaborative brand management.',
    modules: [
      'Applied Capstone Assessment with Senior Mentors',
      'Sustainable Leadership & Ethical Governance Standards',
      'BTA Globalˣ Alumni Registry & Recognition',
    ],
    outcome: 'Verified BTA Globalˣ credential presented at annual convocations.',
  },
  {
    id: 'project-labs',
    title: 'Project Labs',
    format: 'Live Peer & Mentor Studios',
    summary:
      'Hands-on workshops inspired by our live Senibong Golf Club intensives — working directly on real cashflow structures, AI profit workflows, and live partner launches.',
    modules: [
      'Cashflow Strategy Clinic (Dr. Abang Abu Keynote Framework)',
      'Branding Your Business with AI — Live Studio Build',
      'BTA Talk Executive Communication & Pitch Review',
    ],
    outcome: 'Tangible campaign blueprints and financial models stress-tested by peers.',
  },
];

export interface CoMarketingService {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export const COMARKETING_SERVICES: CoMarketingService[] = [
  {
    index: '01',
    title: 'Joint Brand Campaigns & Product Launches',
    summary:
      'Co-marketing campaigns pairing complementary brands for cross-border credibility — from wellness product collaborations (such as UK-formulated AASION Nano+ Serum) to regional trade launches.',
    deliverables: [
      'Shared regional positioning & official video storytelling',
      'Exhibition booths at Sheraton Johor Bahru & Senibong Golf Club',
      'Curated partner introductions rooted in Givers Get',
    ],
    image: ASSETS.sheratonShowcase2026,
    imageAlt: 'Exhibitors and partner brand showcase at BTA GlobalX 3rd Anniversary at Sheraton Johor Bahru',
  },
  {
    index: '02',
    title: 'Stage, Gala & Expo Sponsorships',
    summary:
      'High-visibility brand integration across BTA Globalˣ annual Excellence Awards galas, Johor Golf Expo hospitality lounges, and Bazaar & Wellness Fair showcases.',
    deliverables: [
      'Step-and-repeat stage wall & keynote panel presence',
      'Direct delegation access across Malaysia & Singapore',
      'Official video & photography press inclusion',
    ],
    image: ASSETS.galaStage2026,
    imageAlt: 'BTA GlobalX Excellence Awards main stage with official sponsor wall',
  },
  {
    index: '03',
    title: 'Cultural & International Forum Alliances',
    summary:
      'Multi-country collaborations uniting media networks, vocal championships, and international business forums such as KWC Asia Pacific, The New Channel, and UK/Dubai delegations.',
    deliverables: [
      'Country-partner representation & press relaunches',
      'Regional media co-production & broadcast features',
      'Cross-border delegate hospitality & ambassador programmes',
    ],
    image: ASSETS.kwcPress2025,
    imageAlt: 'KWC Malaysia 2025 official press relaunch at Senibong Golf Club',
  },
];

export interface HighlightCard {
  id: string;
  title: string;
  category: string;
  span: 'narrow' | 'wide';
  description: string;
  partners: string;
  image: string;
  imageAlt: string;
}

export const COMARKETING_HIGHLIGHTS: HighlightCard[] = [
  {
    id: 'sheraton-2026',
    title: '3rd Anniversary Partner Pavilions — Sheraton Johor Bahru',
    category: 'Exhibition Showcase',
    span: 'narrow',
    description:
      'Wellness, lifestyle, and enterprise partners presenting directly to international delegates during the 2026 3rd Anniversary celebration in Johor Bahru.',
    partners: 'Sheraton Johor Bahru · BTA Globalˣ Associates',
    image: ASSETS.sheratonShowcase2026,
    imageAlt: 'Partners and guests at the BTA GlobalX 3rd Anniversary brand exhibition at Sheraton Johor Bahru',
  },
  {
    id: 'kwc-spotlight',
    title: 'KWC Malaysia & Asia Pacific Relaunch',
    category: 'Partner Spotlight',
    span: 'wide',
    description:
      'Relaunched the Karaoke World Championships in Malaysia (June 2025) alongside KWC Asia Pacific, PuzzleBox BPO, The New Channel (TNC), Arts & Media for Good, and Mana Cafe.',
    partners: 'KWC Asia Pacific · The New Channel · PuzzleBox BPO',
    image: ASSETS.kwcPress2025,
    imageAlt: 'Dr. Sangeeta Biswas with KWC Asia Pacific and TNC leaders at Senibong Golf Club',
  },
  {
    id: 'golf-expo-proam',
    title: 'Johor Golf Expo & Ladies International Pro-Am',
    category: 'Regional Sports Hospitality',
    span: 'wide',
    description:
      'Award ceremony participation and BTA Beauty Lounge hospitality welcoming international Pro-Am golfers and exhibitors at Senibong Golf Club.',
    partners: 'Senibong Golf Club · International Pro-Am Delegations',
    image: ASSETS.proAmLounge2024,
    imageAlt: 'International Pro-Am golfers visiting BTA Beauty Lounge with Dr. Sangeeta Biswas',
  },
  {
    id: 'senibong-gala',
    title: '2nd Anniversary Gala & Runway Showcase',
    category: 'Flagship Stage',
    span: 'narrow',
    description:
      'Official step-and-repeat sponsor integration, cultural showcases, and evening honours held at Senibong Golf Club in July 2025.',
    partners: 'BTA Globalˣ Malaysia & Singapore',
    image: ASSETS.julyGala2025,
    imageAlt: 'Evening showcase in front of the BTA GlobalX sponsor wall at Senibong Golf Club',
  },
];

export interface TestimonialVoice {
  id: string;
  quote: string;
  name: string;
  role: string;
  context: string;
  outcome: string;
  monogram: string;
  statusNote: string;
}

export const TESTIMONIAL_VOICES: TestimonialVoice[] = [
  {
    id: 'voice-1',
    quote:
      'Working alongside BTA Globalˣ reframed how we approach cross-border brand trust. Instead of transactional outreach, every introduction came anchored in shared purpose and real commercial follow-through.',
    name: 'Partner Perspective — Co-Marketing Cohort',
    role: 'Regional Brand & Exhibition Partner',
    context: 'Johor Bahru – Singapore Corridor · 2025–2026',
    outcome: 'Joint showcase visibility at Sheraton Johor Bahru & regional media channels',
    monogram: 'CM',
    statusNote: 'Archival cohort summary — client may replace with named attribution on request',
  },
  {
    id: 'voice-2',
    quote:
      'The Cashflow Workshop cut straight through theory. Sitting in the same room with seasoned founders, corporate leaders, and emerging graduates created an honest dialogue about financial discipline that stayed with our team.',
    name: 'Cohort Reflection — Cashflow Workshop',
    role: 'Participating Entrepreneur',
    context: 'Senibong Golf Club · 12 February 2025',
    outcome: 'Actionable cashflow governance model applied immediately post-session',
    monogram: 'CW',
    statusNote: 'Archival cohort summary — client may replace with named attribution on request',
  },
  {
    id: 'voice-3',
    quote:
      'Bringing KWC back to Malaysia inside the BTA anniversary calendar showed what happens when culture, entrepreneurship, and media alliances work in unison. The stage standards and hospitality elevated every participant.',
    name: 'Regional Cultural Alliance Voice',
    role: 'Competition & Media Collaborator',
    context: 'KWC Malaysia Relaunch · June–July 2025',
    outcome: 'Successful national finals uniting Malaysia with Asia-Pacific partners',
    monogram: 'KW',
    statusNote: 'Archival cohort summary — client may replace with named attribution on request',
  },
  {
    id: 'voice-4',
    quote:
      'What distinguishes BTA Globalˣ is patience. In a market obsessed with instant transactions, their Givers Get ethos builds relationships that actually compound year after year.',
    name: 'Delegate Perspective — Excellence Awards',
    role: 'International Forum Honouree',
    context: 'Asia · Middle East · Europe Network',
    outcome: 'Enduring tri-continental peer advisory relationships',
    monogram: 'EA',
    statusNote: 'Archival cohort summary — client may replace with named attribution on request',
  },
];

export const MISSION_GALLERY = [
  {
    id: 'm1',
    title: '3rd Anniversary & Excellence Awards Stage',
    caption: 'Johor Bahru · 2026',
    image: ASSETS.galaStage2026,
  },
  {
    id: 'm2',
    title: 'Sheraton Johor Bahru Brand Showcase',
    caption: '3rd Anniversary Exhibition · 2026',
    image: ASSETS.sheratonShowcase2026,
  },
  {
    id: 'm3',
    title: 'KWC Malaysia 2025 Press Relaunch',
    caption: 'Senibong Golf Club · June 2025',
    image: ASSETS.kwcPress2025,
  },
  {
    id: 'm4',
    title: 'Ladies International Pro-Am Awards',
    caption: 'Senibong Golf Club · Sept 2024',
    image: ASSETS.proAmAwards2024,
  },
  {
    id: 'm5',
    title: 'Pro-Am International Golfers Reception',
    caption: 'BTA Beauty Lounge · Oct 2024',
    image: ASSETS.proAmLounge2024,
  },
  {
    id: 'm6',
    title: '2nd Anniversary Gala Stage',
    caption: 'Senibong Golf Club · July 2025',
    image: ASSETS.anniversary2nd2025,
  },
];

export interface EcosystemRegion {
  id: string;
  name: string;
  role: string;
  hubs: string;
  focus: string;
  highlight: string;
}

export const ECOSYSTEM_REGIONS: EcosystemRegion[] = [
  {
    id: 'asia',
    name: 'Asia',
    role: 'Headquarters & Flagship Hub',
    hubs: 'Johor Bahru, Malaysia · Singapore · Sarawak',
    focus:
      'Annual Anniversary & Excellence Awards galas at Sheraton Johor Bahru and Senibong Golf Club, KWC Malaysia national finals, Johor Golf Expo, and executive Cashflow & AI workshops.',
    highlight: 'Incorporated 13 June 2023 (BTA GLOBALX SDN. BHD. · Reg. 1516208H).',
  },
  {
    id: 'middle-east',
    name: 'Middle East',
    role: 'Gulf Trade & Awards Corridor',
    hubs: 'Dubai, United Arab Emirates',
    focus:
      'Entrepreneur Awards & regional product launches (Dubai UAE, October 2023), executive delegations, and cross-border co-marketing alliances between ASEAN and Gulf founders.',
    highlight: 'Bridging Malaysian and Singaporean enterprises with Gulf commercial partners.',
  },
  {
    id: 'europe',
    name: 'Europe',
    role: 'International Delegations & R&D',
    hubs: 'London, United Kingdom · European Partners',
    focus:
      'BTA Globalˣ UK Study Tours (July 2023), London cultural and fashion showcases (Westfield Mall UK), and UK-formulated wellness product collaborations.',
    highlight: 'Supported by Dr. Sangeeta Biswas’s 20+ years of international diplomatic and venture bridges.',
  },
];
