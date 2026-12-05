export type PropKind =
  | 'cloud'
  | 'tree'
  | 'bush'
  | 'hill'
  | 'coin'
  | 'star'
  | 'torch'
  | 'platform'
  | 'cactus'
  | 'building'
  | 'ice-peak'
  | 'ice-block'
  | 'gear'
  | 'gate'
  | 'flag'
  | 'arcade'
  | 'shield'
  | 'map-node'
  | 'house'
  | 'mailbox'
  | 'confetti'
  | 'signpost'
  | 'gauge'
  | 'conduit';

export interface LevelProp {
  kind: PropKind;
  layer: 'far' | 'near' | 'ground';
  side: 'left' | 'right';
  top: string;
  offset: string;
  scale?: number;
  drift?: boolean;
  mobile?: boolean;
}

export interface LevelConfig {
  id: string;
  route: string;
  worldLabel: string;
  skyBands: string[];
  isDarkBackdrop?: boolean;
  props: LevelProp[];
}

export const LEVELS: Record<string, LevelConfig> = {
  home: {
    id: 'home',
    route: '/',
    worldLabel: 'WORLD 1-1 SUNNY HILLS',
    skyBands: ['#2F8CFF', '#469EFF', '#5DB8FF', '#7CC9FF', '#A6DCFF'],
    props: [
      // Exactly 9 clouds (5 far, 4 near; 4 shown on mobile)
      { kind: 'cloud', layer: 'far', side: 'left', top: '6%', offset: '2%', drift: true, mobile: true },
      { kind: 'cloud', layer: 'far', side: 'right', top: '8%', offset: '3%', drift: true, mobile: true },
      { kind: 'cloud', layer: 'far', side: 'left', top: '22%', offset: '1%', drift: true },
      { kind: 'cloud', layer: 'far', side: 'right', top: '26%', offset: '2%', drift: true },
      { kind: 'cloud', layer: 'far', side: 'left', top: '42%', offset: '3%', drift: true },
      { kind: 'cloud', layer: 'near', side: 'right', top: '46%', offset: '1%', drift: true, mobile: true },
      { kind: 'cloud', layer: 'near', side: 'left', top: '62%', offset: '2%', drift: true },
      { kind: 'cloud', layer: 'near', side: 'right', top: '66%', offset: '3%', drift: true, mobile: true },
      { kind: 'cloud', layer: 'near', side: 'left', top: '78%', offset: '1%', drift: true },
      // Far hills (2)
      { kind: 'hill', layer: 'far', side: 'left', top: '84%', offset: '1%' },
      { kind: 'hill', layer: 'far', side: 'right', top: '84%', offset: '1%' },
      // Floating coin stars (2)
      { kind: 'coin', layer: 'near', side: 'left', top: '16%', offset: '4%' },
      { kind: 'star', layer: 'near', side: 'right', top: '18%', offset: '4%' },
      // Exactly 2 trees on ground
      { kind: 'tree', layer: 'ground', side: 'left', top: '86%', offset: '1%', mobile: true },
      { kind: 'tree', layer: 'ground', side: 'right', top: '86%', offset: '1%', mobile: true },
      // Exactly 3 bushes on ground
      { kind: 'bush', layer: 'ground', side: 'left', top: '92%', offset: '4%' },
      { kind: 'bush', layer: 'ground', side: 'right', top: '92%', offset: '4%' },
      { kind: 'bush', layer: 'ground', side: 'right', top: '80%', offset: '2%' },
    ],
  },
  'how-it-works': {
    id: 'how-it-works',
    route: '/how-it-works',
    worldLabel: 'WORLD 1-2 THE ARCHIVE',
    skyBands: ['#1E1726', '#2B2233', '#382D45', '#4A3B59'],
    isDarkBackdrop: true,
    props: [
      { kind: 'torch', layer: 'near', side: 'left', top: '14%', offset: '2%', mobile: true },
      { kind: 'torch', layer: 'near', side: 'right', top: '14%', offset: '2%', mobile: true },
      { kind: 'coin', layer: 'near', side: 'left', top: '38%', offset: '3%' },
      { kind: 'coin', layer: 'near', side: 'right', top: '52%', offset: '3%' },
      { kind: 'torch', layer: 'ground', side: 'left', top: '78%', offset: '2%' },
      { kind: 'torch', layer: 'ground', side: 'right', top: '78%', offset: '2%' },
    ],
  },
  features: {
    id: 'features',
    route: '/features',
    worldLabel: 'WORLD 1-3 TREETOP SKYWAY',
    skyBands: ['#FF7E5F', '#FF946B', '#FEB47B', '#FFD2A6'],
    props: [
      { kind: 'cloud', layer: 'far', side: 'left', top: '10%', offset: '2%', drift: true, mobile: true },
      { kind: 'cloud', layer: 'far', side: 'right', top: '14%', offset: '3%', drift: true, mobile: true },
      { kind: 'platform', layer: 'near', side: 'left', top: '36%', offset: '2%' },
      { kind: 'platform', layer: 'near', side: 'right', top: '52%', offset: '2%' },
      { kind: 'tree', layer: 'ground', side: 'left', top: '88%', offset: '2%' },
      { kind: 'tree', layer: 'ground', side: 'right', top: '88%', offset: '2%' },
    ],
  },
  'who-its-for': {
    id: 'who-its-for',
    route: '/who-its-for',
    worldLabel: 'WORLD 2-1 DESERT TOWN',
    skyBands: ['#FFD98E', '#FFE3A3', '#FFEDBE', '#F4C97A'],
    props: [
      { kind: 'cloud', layer: 'far', side: 'left', top: '10%', offset: '3%', drift: true, mobile: true },
      { kind: 'cactus', layer: 'near', side: 'left', top: '42%', offset: '2%', mobile: true },
      { kind: 'cactus', layer: 'near', side: 'right', top: '48%', offset: '2%' },
      { kind: 'building', layer: 'ground', side: 'left', top: '86%', offset: '2%' },
      { kind: 'building', layer: 'ground', side: 'right', top: '86%', offset: '2%' },
    ],
  },
  'why-different': {
    id: 'why-different',
    route: '/why-different',
    worldLabel: 'WORLD 2-2 ICE PEAKS',
    skyBands: ['#9AD5FF', '#B3E0FF', '#CBEBFF', '#E8F6FF'],
    props: [
      { kind: 'ice-peak', layer: 'far', side: 'left', top: '76%', offset: '1%', mobile: true },
      { kind: 'ice-peak', layer: 'far', side: 'right', top: '76%', offset: '1%', mobile: true },
      { kind: 'ice-block', layer: 'near', side: 'left', top: '28%', offset: '2%' },
      { kind: 'ice-block', layer: 'near', side: 'right', top: '44%', offset: '2%' },
    ],
  },
  devices: {
    id: 'devices',
    route: '/devices',
    worldLabel: 'WORLD 2-3 TECH FORTRESS',
    skyBands: ['#64748B', '#7B8BA1', '#94A3B8', '#CBD5E1'],
    props: [
      { kind: 'gear', layer: 'far', side: 'left', top: '14%', offset: '2%', mobile: true },
      { kind: 'gear', layer: 'far', side: 'right', top: '22%', offset: '2%', mobile: true },
      { kind: 'gate', layer: 'ground', side: 'left', top: '86%', offset: '2%' },
      { kind: 'gate', layer: 'ground', side: 'right', top: '86%', offset: '2%' },
    ],
  },
  download: {
    id: 'download',
    route: '/download',
    worldLabel: 'WORLD 3-1 CASTLE GATE',
    skyBands: ['#8AAED4', '#A1BFE0', '#B8D0EB', '#D5E3F4'],
    props: [
      { kind: 'cloud', layer: 'far', side: 'left', top: '10%', offset: '2%', drift: true, mobile: true },
      { kind: 'flag', layer: 'near', side: 'left', top: '34%', offset: '3%', mobile: true },
      { kind: 'flag', layer: 'near', side: 'right', top: '54%', offset: '3%' },
      { kind: 'gate', layer: 'ground', side: 'right', top: '86%', offset: '2%' },
    ],
  },
  'voice-guide': {
    id: 'voice-guide',
    route: '/voice-guide',
    worldLabel: 'WORLD 3-2 ARCADE NIGHT',
    skyBands: ['#0B0E24', '#101430', '#141838', '#1F2552'],
    isDarkBackdrop: true,
    props: [
      { kind: 'star', layer: 'far', side: 'left', top: '10%', offset: '3%', mobile: true },
      { kind: 'star', layer: 'far', side: 'right', top: '12%', offset: '3%', mobile: true },
      { kind: 'arcade', layer: 'ground', side: 'left', top: '84%', offset: '2%' },
      { kind: 'arcade', layer: 'ground', side: 'right', top: '84%', offset: '2%' },
    ],
  },
  privacy: {
    id: 'privacy',
    route: '/privacy',
    worldLabel: 'WORLD 3-3 VAULT',
    skyBands: ['#1E293B', '#283548', '#334155', '#475569'],
    isDarkBackdrop: true,
    props: [
      { kind: 'shield', layer: 'near', side: 'left', top: '20%', offset: '2%', mobile: true },
      { kind: 'shield', layer: 'near', side: 'right', top: '28%', offset: '2%', mobile: true },
      { kind: 'gate', layer: 'ground', side: 'left', top: '86%', offset: '2%' },
      { kind: 'gate', layer: 'ground', side: 'right', top: '86%', offset: '2%' },
    ],
  },
  faq: {
    id: 'faq',
    route: '/faq',
    worldLabel: 'BONUS ROOM',
    skyBands: ['#161033', '#1F1645', '#2B205C', '#3A2C75'],
    isDarkBackdrop: true,
    props: [
      { kind: 'star', layer: 'far', side: 'left', top: '10%', offset: '3%', mobile: true },
      { kind: 'coin', layer: 'near', side: 'left', top: '26%', offset: '2%', mobile: true },
      { kind: 'coin', layer: 'near', side: 'right', top: '26%', offset: '2%' },
      { kind: 'coin', layer: 'near', side: 'left', top: '54%', offset: '2%' },
      { kind: 'coin', layer: 'near', side: 'right', top: '54%', offset: '2%' },
    ],
  },
  roadmap: {
    id: 'roadmap',
    route: '/roadmap',
    worldLabel: 'WORLD MAP',
    skyBands: ['#4EA8DE', '#67B8E6', '#8ED081', '#A8DC9D'],
    props: [
      { kind: 'cloud', layer: 'far', side: 'left', top: '8%', offset: '3%', drift: true, mobile: true },
      { kind: 'map-node', layer: 'near', side: 'left', top: '34%', offset: '3%' },
      { kind: 'map-node', layer: 'near', side: 'right', top: '52%', offset: '3%' },
      { kind: 'tree', layer: 'ground', side: 'left', top: '88%', offset: '2%' },
    ],
  },
  about: {
    id: 'about',
    route: '/about',
    worldLabel: 'HOME HOUSE',
    skyBands: ['#5DB8FF', '#7CC9FF', '#A6DCFF', '#CBEBFF'],
    props: [
      { kind: 'cloud', layer: 'far', side: 'left', top: '10%', offset: '3%', drift: true, mobile: true },
      { kind: 'cloud', layer: 'far', side: 'right', top: '14%', offset: '3%', drift: true },
      { kind: 'house', layer: 'ground', side: 'left', top: '84%', offset: '2%', mobile: true },
      { kind: 'mailbox', layer: 'ground', side: 'right', top: '88%', offset: '3%' },
    ],
  },
  'download-started': {
    id: 'download-started',
    route: '/download-started',
    worldLabel: 'LEVEL CLEAR',
    skyBands: ['#2F8CFF', '#5DB8FF', '#7CC9FF', '#A6DCFF'],
    props: [
      { kind: 'confetti', layer: 'near', side: 'left', top: '16%', offset: '3%', mobile: true },
      { kind: 'confetti', layer: 'near', side: 'right', top: '18%', offset: '3%', mobile: true },
      { kind: 'flag', layer: 'ground', side: 'right', top: '84%', offset: '3%' },
      { kind: 'star', layer: 'far', side: 'left', top: '10%', offset: '4%' },
    ],
  },
  'quick-start': {
    id: 'quick-start',
    route: '/quick-start',
    worldLabel: 'TUTORIAL FIELD',
    skyBands: ['#2F8CFF', '#5DB8FF', '#7CC9FF', '#A6DCFF'],
    props: [
      { kind: 'cloud', layer: 'far', side: 'left', top: '10%', offset: '2%', drift: true, mobile: true },
      { kind: 'cloud', layer: 'far', side: 'right', top: '14%', offset: '3%', drift: true },
      { kind: 'signpost', layer: 'ground', side: 'left', top: '88%', offset: '2%', mobile: true },
      { kind: 'bush', layer: 'ground', side: 'right', top: '92%', offset: '3%' },
    ],
  },
  'results-and-tips': {
    id: 'results-and-tips',
    route: '/results-and-tips',
    worldLabel: 'SCOREBOARD CLIFF',
    skyBands: ['#5DB8FF', '#7CC9FF', '#A6DCFF', '#E8F6FF'],
    props: [
      { kind: 'cloud', layer: 'far', side: 'left', top: '10%', offset: '2%', drift: true, mobile: true },
      { kind: 'signpost', layer: 'near', side: 'right', top: '34%', offset: '2%' },
      { kind: 'hill', layer: 'ground', side: 'left', top: '86%', offset: '2%' },
    ],
  },
  speed: {
    id: 'speed',
    route: '/speed',
    worldLabel: 'SPEED TRACK',
    skyBands: ['#5DB8FF', '#81CAFF', '#B8E2FF', '#E2E8F0'],
    props: [
      { kind: 'cloud', layer: 'far', side: 'left', top: '8%', offset: '3%', drift: true, mobile: true },
      { kind: 'gauge', layer: 'near', side: 'left', top: '32%', offset: '2%' },
      { kind: 'flag', layer: 'ground', side: 'right', top: '86%', offset: '3%' },
    ],
  },
  'under-the-hood': {
    id: 'under-the-hood',
    route: '/under-the-hood',
    worldLabel: 'MACHINE ROOM',
    skyBands: ['#1E293B', '#334155', '#475569', '#64748B'],
    isDarkBackdrop: true,
    props: [
      { kind: 'gear', layer: 'far', side: 'left', top: '14%', offset: '2%', mobile: true },
      { kind: 'gear', layer: 'far', side: 'right', top: '26%', offset: '2%', mobile: true },
      { kind: 'conduit', layer: 'ground', side: 'left', top: '84%', offset: '2%' },
      { kind: 'conduit', layer: 'ground', side: 'right', top: '84%', offset: '2%' },
    ],
  },
  settings: {
    id: 'settings',
    route: '/settings',
    worldLabel: 'CONTROL ROOM',
    skyBands: ['#334155', '#475569', '#64748B', '#94A3B8'],
    isDarkBackdrop: true,
    props: [
      { kind: 'gauge', layer: 'near', side: 'left', top: '18%', offset: '2%', mobile: true },
      { kind: 'gear', layer: 'far', side: 'right', top: '22%', offset: '2%', mobile: true },
    ],
  },
  'test-results': {
    id: 'test-results',
    route: '/test-results',
    worldLabel: 'HALL OF FAME',
    skyBands: ['#0B0E24', '#141838', '#1F1645', '#2E2263'],
    isDarkBackdrop: true,
    props: [
      { kind: 'star', layer: 'far', side: 'left', top: '10%', offset: '3%', mobile: true },
      { kind: 'star', layer: 'far', side: 'right', top: '14%', offset: '3%', mobile: true },
      { kind: 'coin', layer: 'near', side: 'left', top: '42%', offset: '2%' },
      { kind: 'coin', layer: 'near', side: 'right', top: '42%', offset: '2%' },
    ],
  },
  'whats-new': {
    id: 'whats-new',
    route: '/whats-new',
    worldLabel: 'RELEASE BOARD',
    skyBands: ['#8C4E27', '#A66135', '#C87D4B', '#DDA172'],
    props: [
      { kind: 'flag', layer: 'near', side: 'left', top: '20%', offset: '2%', mobile: true },
      { kind: 'star', layer: 'near', side: 'right', top: '24%', offset: '3%', mobile: true },
    ],
  },
  licenses: {
    id: 'licenses',
    route: '/licenses',
    worldLabel: 'CREDITS ROLL',
    skyBands: ['#0B0E24', '#101430', '#141838', '#1E244E'],
    isDarkBackdrop: true,
    props: [
      { kind: 'star', layer: 'far', side: 'left', top: '12%', offset: '3%', mobile: true },
      { kind: 'star', layer: 'far', side: 'right', top: '22%', offset: '3%', mobile: true },
      { kind: 'star', layer: 'near', side: 'left', top: '58%', offset: '3%' },
    ],
  },
  '404': {
    id: '404',
    route: '/404',
    worldLabel: 'WARP ZONE 404',
    skyBands: ['#0B0E24', '#141838', '#1F1645', '#2B2233'],
    isDarkBackdrop: true,
    props: [
      { kind: 'star', layer: 'far', side: 'left', top: '12%', offset: '3%', mobile: true },
      { kind: 'signpost', layer: 'ground', side: 'right', top: '86%', offset: '3%', mobile: true },
    ],
  },
};

export function getBandedSkyStyle(bands: string[]): string {
  const step = 100 / bands.length;
  const stops = bands
    .map((color, idx) => {
      const start = (idx * step).toFixed(2);
      const end = ((idx + 1) * step).toFixed(2);
      return `${color} ${start}% ${end}%`;
    })
    .join(', ');
  return `background: linear-gradient(to bottom, ${stops});`;
}
