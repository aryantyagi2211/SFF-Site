export type FrameSide = 'left' | 'right' | 'top' | 'bottom';

export type BrickStyle =
  | 'red-brick'
  | 'dark-stone'
  | 'wood-plank'
  | 'sandstone'
  | 'ice-brick'
  | 'grey-stone'
  | 'castle-stone'
  | 'iron-grey'
  | 'gold-brick'
  | 'none'
  | 'checkered-brick'
  | 'pipe-brick'
  | 'control-tile'
  | 'gold-trim';

export type CollectibleKind = 'ring' | 'coin' | 'gear-ring' | 'star-ring';

export type ExtraPropKind =
  | 'cloud'
  | 'hill'
  | 'torch'
  | 'cactus'
  | 'house'
  | 'mountain'
  | 'snow'
  | 'gear'
  | 'tower'
  | 'star'
  | 'arcade'
  | 'shield'
  | 'sparkle'
  | 'mailbox'
  | 'flag'
  | 'confetti'
  | 'cliff'
  | 'lane'
  | 'steam'
  | 'trophy';

export interface PlatformSpec {
  id: string;
  side: 'left' | 'right';
  /** 3 to 6 bricks wide */
  bricks: 3 | 4 | 5 | 6;
  /** 0..1 position within the free side margin */
  marginRatio: number;
  /** Viewport height percentage (14..84) */
  topPct: number;
  /** Optional node style for World Map */
  isNode?: boolean;
}

export interface RingSpec {
  id: string;
  side: 'left' | 'right';
  /** 0..1 position within the free side margin */
  marginRatio: number;
  /** Viewport height percentage */
  topPct: number;
  kind: CollectibleKind;
}

export interface ExtraPropSpec {
  kind: ExtraPropKind;
  side: 'left' | 'right';
  topPct: number;
  offsetPx: number;
  mobile?: boolean;
}

export interface LevelConfig {
  id: string;
  route: string;
  worldLabel: string;
  skyBands: string[];
  frameSides: FrameSide[];
  brickStyle: BrickStyle;
  brickFill: string;
  brickMortar: string;
  brickHighlight: string;
  platforms: PlatformSpec[];
  rings: RingSpec[];
  extras: ExtraPropSpec[];
  isDarkBackdrop?: boolean;
}

export const CONTENT_MAX_WIDTH = 1152; // max-w-6xl
export const DESKTOP_FRAME_PX = 28;
export const MOBILE_FRAME_PX = 12;
export const PANEL_GAP_PX = 12;
export const BRICK_WIDTH_PX = 14;
export const PLATFORM_HEIGHT_PX = 16;
export const RING_SIZE_PX = 22;

export function getFreeMarginBounds(
  viewportWidth: number,
  side: 'left' | 'right',
  frameSides: FrameSide[],
): { start: number; end: number; width: number } {
  const halfGutter = (viewportWidth - CONTENT_MAX_WIDTH) / 2;
  const hasFrame = frameSides.includes(side);
  const frameInset = hasFrame ? DESKTOP_FRAME_PX : 0;

  if (side === 'left') {
    const start = frameInset + 4;
    const end = halfGutter - PANEL_GAP_PX;
    return { start, end, width: Math.max(0, end - start) };
  }

  const start = viewportWidth - halfGutter + PANEL_GAP_PX;
  const end = viewportWidth - frameInset - 4;
  return { start, end, width: Math.max(0, end - start) };
}

export function computePlatformRect(
  viewportWidth: number,
  viewportHeight: number,
  platform: PlatformSpec,
  frameSides: FrameSide[],
) {
  const bounds = getFreeMarginBounds(viewportWidth, platform.side, frameSides);
  const width = platform.isNode ? 28 : platform.bricks * BRICK_WIDTH_PX;
  const slack = Math.max(0, bounds.width - width);
  const x = bounds.start + slack * platform.marginRatio;
  const y = (viewportHeight * platform.topPct) / 100;
  return { x, y, width, height: platform.isNode ? 28 : PLATFORM_HEIGHT_PX, bounds };
}

export function computeRingRect(
  viewportWidth: number,
  viewportHeight: number,
  ring: RingSpec,
  frameSides: FrameSide[],
) {
  const bounds = getFreeMarginBounds(viewportWidth, ring.side, frameSides);
  const slack = Math.max(0, bounds.width - RING_SIZE_PX);
  const x = bounds.start + slack * ring.marginRatio;
  const y = (viewportHeight * ring.topPct) / 100;
  return { x, y, width: RING_SIZE_PX, height: RING_SIZE_PX, bounds };
}

export function getLayoutSignature(level: LevelConfig): string {
  const frames = [...level.frameSides].sort().join(',');
  const plats = level.platforms
    .map((p) => `${p.side}:${p.bricks}:${p.marginRatio}:${p.topPct}`)
    .join('|');
  const rings = level.rings
    .map((r) => `${r.side}:${r.marginRatio}:${r.topPct}:${r.kind}`)
    .join('|');
  return `${level.brickStyle}|${frames}|${plats}|${rings}`;
}

export const LEVELS: Record<string, LevelConfig> = {
  home: {
    id: 'home',
    route: '/',
    worldLabel: 'WORLD 1-1 SUNNY HILLS',
    skyBands: ['#2F8CFF', '#469EFF', '#5DB8FF', '#7CC9FF', '#A6DCFF'],
    frameSides: ['left', 'top'],
    brickStyle: 'red-brick',
    brickFill: '#D9742B',
    brickMortar: '#9E4B14',
    brickHighlight: '#F39C52',
    platforms: [
      { id: 'h-p1', side: 'left', bricks: 4, marginRatio: 0.2, topPct: 24 },
      { id: 'h-p2', side: 'right', bricks: 5, marginRatio: 0.5, topPct: 38 },
      { id: 'h-p3', side: 'left', bricks: 3, marginRatio: 0.65, topPct: 58 },
      { id: 'h-p4', side: 'right', bricks: 4, marginRatio: 0.25, topPct: 74 },
    ],
    rings: [
      { id: 'h-r1', side: 'left', marginRatio: 0.35, topPct: 18, kind: 'ring' },
      { id: 'h-r2', side: 'right', marginRatio: 0.5, topPct: 32, kind: 'ring' },
      { id: 'h-r3', side: 'left', marginRatio: 0.65, topPct: 52, kind: 'ring' },
    ],
    extras: [
      { kind: 'cloud', side: 'left', topPct: 11, offsetPx: 36, mobile: true },
      { kind: 'cloud', side: 'right', topPct: 13, offsetPx: 18, mobile: true },
      { kind: 'cloud', side: 'left', topPct: 44, offsetPx: 32, mobile: true },
      { kind: 'cloud', side: 'right', topPct: 54, offsetPx: 22 },
      { kind: 'cloud', side: 'left', topPct: 72, offsetPx: 34 },
      { kind: 'hill', side: 'left', topPct: 88, offsetPx: 28 },
      { kind: 'hill', side: 'right', topPct: 88, offsetPx: 8 },
    ],
  },
  'how-it-works': {
    id: 'how-it-works',
    route: '/how-it-works',
    worldLabel: 'WORLD 1-2 THE ARCHIVE',
    skyBands: ['#261C2E', '#2B2233', '#3A2C47', '#4A3B59'],
    isDarkBackdrop: true,
    frameSides: ['left', 'right', 'top'],
    brickStyle: 'dark-stone',
    brickFill: '#4A3B59',
    brickMortar: '#2B2233',
    brickHighlight: '#6E5B82',
    platforms: [
      { id: 'hiw-p1', side: 'left', bricks: 4, marginRatio: 0.4, topPct: 28 },
      { id: 'hiw-p2', side: 'right', bricks: 4, marginRatio: 0.3, topPct: 42 },
      { id: 'hiw-p3', side: 'left', bricks: 5, marginRatio: 0.2, topPct: 62 },
      { id: 'hiw-p4', side: 'right', bricks: 3, marginRatio: 0.7, topPct: 76 },
    ],
    rings: [
      { id: 'hiw-c1', side: 'left', marginRatio: 0.45, topPct: 22, kind: 'coin' },
      { id: 'hiw-c2', side: 'right', marginRatio: 0.35, topPct: 36, kind: 'coin' },
      { id: 'hiw-c3', side: 'left', marginRatio: 0.3, topPct: 56, kind: 'coin' },
      { id: 'hiw-c4', side: 'right', marginRatio: 0.65, topPct: 70, kind: 'coin' },
    ],
    extras: [
      { kind: 'torch', side: 'left', topPct: 16, offsetPx: 32, mobile: true },
      { kind: 'torch', side: 'right', topPct: 16, offsetPx: 32, mobile: true },
    ],
  },
  features: {
    id: 'features',
    route: '/features',
    worldLabel: 'WORLD 1-3 TREETOP SKYWAY',
    skyBands: ['#FF7E5F', '#FF9482', '#FEB47B', '#B86B9E'],
    frameSides: ['right', 'top'],
    brickStyle: 'wood-plank',
    brickFill: '#C87D4B',
    brickMortar: '#8C4E27',
    brickHighlight: '#E3A474',
    platforms: [
      { id: 'f-p1', side: 'left', bricks: 5, marginRatio: 0.2, topPct: 22 },
      { id: 'f-p2', side: 'right', bricks: 4, marginRatio: 0.4, topPct: 34 },
      { id: 'f-p3', side: 'left', bricks: 3, marginRatio: 0.6, topPct: 50 },
      { id: 'f-p4', side: 'right', bricks: 5, marginRatio: 0.2, topPct: 64 },
      { id: 'f-p5', side: 'left', bricks: 4, marginRatio: 0.35, topPct: 78 },
    ],
    rings: [
      { id: 'f-r1', side: 'left', marginRatio: 0.35, topPct: 16, kind: 'ring' },
      { id: 'f-r2', side: 'right', marginRatio: 0.45, topPct: 28, kind: 'ring' },
      { id: 'f-r3', side: 'right', marginRatio: 0.35, topPct: 58, kind: 'ring' },
    ],
    extras: [
      { kind: 'cloud', side: 'left', topPct: 12, offsetPx: 14, mobile: true },
      { kind: 'cloud', side: 'right', topPct: 16, offsetPx: 34, mobile: true },
      { kind: 'cloud', side: 'left', topPct: 64, offsetPx: 18 },
    ],
  },
  'who-its-for': {
    id: 'who-its-for',
    route: '/who-its-for',
    worldLabel: 'WORLD 2-1 DESERT TOWN',
    skyBands: ['#FFD194', '#FFE3A3', '#FFEDBE', '#F4C97A'],
    frameSides: ['left'],
    brickStyle: 'sandstone',
    brickFill: '#E0AC69',
    brickMortar: '#A67238',
    brickHighlight: '#F4CE98',
    platforms: [
      { id: 'w-p1', side: 'left', bricks: 4, marginRatio: 0.3, topPct: 26 },
      { id: 'w-p2', side: 'right', bricks: 4, marginRatio: 0.4, topPct: 44 },
      { id: 'w-p3', side: 'left', bricks: 5, marginRatio: 0.2, topPct: 62 },
      { id: 'w-p4', side: 'right', bricks: 3, marginRatio: 0.6, topPct: 74 },
    ],
    rings: [
      { id: 'w-r1', side: 'left', marginRatio: 0.4, topPct: 20, kind: 'ring' },
      { id: 'w-r2', side: 'right', marginRatio: 0.45, topPct: 38, kind: 'ring' },
      { id: 'w-r3', side: 'left', marginRatio: 0.35, topPct: 56, kind: 'ring' },
    ],
    extras: [
      { kind: 'cactus', side: 'left', topPct: 84, offsetPx: 34, mobile: true },
      { kind: 'cactus', side: 'right', topPct: 84, offsetPx: 14 },
      { kind: 'house', side: 'right', topPct: 86, offsetPx: 48 },
    ],
  },
  'why-different': {
    id: 'why-different',
    route: '/why-different',
    worldLabel: 'WORLD 2-2 ICE PEAKS',
    skyBands: ['#9AD5FF', '#CBEBFF', '#E8F6FF', '#F5FBFF'],
    frameSides: ['left', 'top'],
    brickStyle: 'ice-brick',
    brickFill: '#CBEBFF',
    brickMortar: '#6BB6E8',
    brickHighlight: '#FFFFFF',
    platforms: [
      { id: 'wd-p1', side: 'left', bricks: 3, marginRatio: 0.5, topPct: 24 },
      { id: 'wd-p2', side: 'right', bricks: 4, marginRatio: 0.3, topPct: 40 },
      { id: 'wd-p3', side: 'left', bricks: 5, marginRatio: 0.15, topPct: 58 },
      { id: 'wd-p4', side: 'right', bricks: 4, marginRatio: 0.55, topPct: 72 },
    ],
    rings: [
      { id: 'wd-r1', side: 'left', marginRatio: 0.5, topPct: 18, kind: 'ring' },
      { id: 'wd-r2', side: 'right', marginRatio: 0.35, topPct: 34, kind: 'ring' },
      { id: 'wd-r3', side: 'right', marginRatio: 0.55, topPct: 66, kind: 'ring' },
    ],
    extras: [
      { kind: 'mountain', side: 'left', topPct: 86, offsetPx: 30, mobile: true },
      { kind: 'mountain', side: 'right', topPct: 86, offsetPx: 8, mobile: true },
      { kind: 'snow', side: 'left', topPct: 16, offsetPx: 42 },
      { kind: 'snow', side: 'right', topPct: 22, offsetPx: 24 },
      { kind: 'snow', side: 'left', topPct: 46, offsetPx: 50 },
      { kind: 'snow', side: 'right', topPct: 52, offsetPx: 36 },
      { kind: 'snow', side: 'left', topPct: 76, offsetPx: 40 },
      { kind: 'snow', side: 'right', topPct: 80, offsetPx: 22 },
    ],
  },
  devices: {
    id: 'devices',
    route: '/devices',
    worldLabel: 'WORLD 2-3 TECH FORTRESS',
    skyBands: ['#64748B', '#7B8BA1', '#94A3B8', '#B8C5D6'],
    frameSides: ['left', 'right', 'top'],
    brickStyle: 'grey-stone',
    brickFill: '#64748B',
    brickMortar: '#334155',
    brickHighlight: '#94A3B8',
    platforms: [
      { id: 'd-p1', side: 'left', bricks: 4, marginRatio: 0.25, topPct: 30 },
      { id: 'd-p2', side: 'right', bricks: 5, marginRatio: 0.4, topPct: 46 },
      { id: 'd-p3', side: 'left', bricks: 4, marginRatio: 0.6, topPct: 64 },
      { id: 'd-p4', side: 'right', bricks: 3, marginRatio: 0.2, topPct: 78 },
    ],
    rings: [
      { id: 'd-r1', side: 'left', marginRatio: 0.35, topPct: 24, kind: 'gear-ring' },
      { id: 'd-r2', side: 'right', marginRatio: 0.45, topPct: 40, kind: 'gear-ring' },
      { id: 'd-r3', side: 'left', marginRatio: 0.6, topPct: 58, kind: 'gear-ring' },
    ],
    extras: [
      { kind: 'gear', side: 'left', topPct: 12, offsetPx: 34, mobile: true },
      { kind: 'gear', side: 'right', topPct: 12, offsetPx: 34, mobile: true },
    ],
  },
  download: {
    id: 'download',
    route: '/download',
    worldLabel: 'WORLD 3-1 CASTLE GATE',
    skyBands: ['#789AC4', '#94B2D8', '#B8D0EB', '#D5E3F4'],
    frameSides: ['left', 'right'],
    brickStyle: 'castle-stone',
    brickFill: '#475569',
    brickMortar: '#1E293B',
    brickHighlight: '#64748B',
    platforms: [
      { id: 'dl-p1', side: 'left', bricks: 4, marginRatio: 0.4, topPct: 34 },
      { id: 'dl-p2', side: 'right', bricks: 5, marginRatio: 0.3, topPct: 52 },
      { id: 'dl-p3', side: 'left', bricks: 4, marginRatio: 0.2, topPct: 70 },
    ],
    rings: [
      { id: 'dl-r1', side: 'left', marginRatio: 0.45, topPct: 28, kind: 'ring' },
      { id: 'dl-r2', side: 'right', marginRatio: 0.35, topPct: 46, kind: 'ring' },
      { id: 'dl-r3', side: 'left', marginRatio: 0.3, topPct: 64, kind: 'ring' },
    ],
    extras: [
      { kind: 'tower', side: 'left', topPct: 14, offsetPx: 30, mobile: true },
      { kind: 'tower', side: 'right', topPct: 14, offsetPx: 30, mobile: true },
    ],
  },
  'voice-guide': {
    id: 'voice-guide',
    route: '/voice-guide',
    worldLabel: 'WORLD 3-2 ARCADE NIGHT',
    skyBands: ['#0B0E24', '#101430', '#141838', '#1F2552'],
    isDarkBackdrop: true,
    frameSides: ['left', 'top'],
    brickStyle: 'red-brick',
    brickFill: '#C2512B',
    brickMortar: '#7D2C14',
    brickHighlight: '#E67C52',
    platforms: [
      { id: 'vg-p1', side: 'left', bricks: 4, marginRatio: 0.3, topPct: 26 },
      { id: 'vg-p2', side: 'right', bricks: 4, marginRatio: 0.5, topPct: 42 },
      { id: 'vg-p3', side: 'left', bricks: 5, marginRatio: 0.2, topPct: 60 },
      { id: 'vg-p4', side: 'right', bricks: 3, marginRatio: 0.65, topPct: 74 },
    ],
    rings: [
      { id: 'vg-r1', side: 'left', marginRatio: 0.35, topPct: 20, kind: 'ring' },
      { id: 'vg-r2', side: 'right', marginRatio: 0.5, topPct: 36, kind: 'ring' },
      { id: 'vg-r3', side: 'left', marginRatio: 0.3, topPct: 54, kind: 'ring' },
    ],
    extras: [
      { kind: 'star', side: 'left', topPct: 12, offsetPx: 36, mobile: true },
      { kind: 'star', side: 'right', topPct: 10, offsetPx: 22, mobile: true },
      { kind: 'star', side: 'left', topPct: 34, offsetPx: 50 },
      { kind: 'star', side: 'right', topPct: 24, offsetPx: 40 },
      { kind: 'star', side: 'left', topPct: 52, offsetPx: 44 },
      { kind: 'star', side: 'right', topPct: 56, offsetPx: 28 },
      { kind: 'star', side: 'left', topPct: 74, offsetPx: 36 },
      { kind: 'star', side: 'right', topPct: 66, offsetPx: 18 },
      { kind: 'arcade', side: 'left', topPct: 84, offsetPx: 32 },
      { kind: 'arcade', side: 'right', topPct: 84, offsetPx: 12 },
    ],
  },
  privacy: {
    id: 'privacy',
    route: '/privacy',
    worldLabel: 'WORLD 3-3 VAULT',
    skyBands: ['#1E293B', '#283548', '#334155', '#475569'],
    isDarkBackdrop: true,
    frameSides: ['left', 'right', 'top'],
    brickStyle: 'iron-grey',
    brickFill: '#334155',
    brickMortar: '#0F172A',
    brickHighlight: '#64748B',
    platforms: [
      { id: 'pr-p1', side: 'left', bricks: 4, marginRatio: 0.4, topPct: 32 },
      { id: 'pr-p2', side: 'right', bricks: 4, marginRatio: 0.4, topPct: 52 },
      { id: 'pr-p3', side: 'left', bricks: 3, marginRatio: 0.6, topPct: 72 },
    ],
    rings: [
      { id: 'pr-r1', side: 'left', marginRatio: 0.4, topPct: 26, kind: 'ring' },
      { id: 'pr-r2', side: 'right', marginRatio: 0.4, topPct: 46, kind: 'ring' },
    ],
    extras: [
      { kind: 'shield', side: 'left', topPct: 16, offsetPx: 34, mobile: true },
      { kind: 'shield', side: 'right', topPct: 16, offsetPx: 34, mobile: true },
    ],
  },
  faq: {
    id: 'faq',
    route: '/faq',
    worldLabel: 'BONUS ROOM',
    skyBands: ['#161033', '#1F1645', '#2B205C', '#3A2C75'],
    isDarkBackdrop: true,
    frameSides: ['left', 'right', 'top'],
    brickStyle: 'gold-brick',
    brickFill: '#E0A81B',
    brickMortar: '#8F6306',
    brickHighlight: '#FFE066',
    platforms: [
      { id: 'fq-p1', side: 'left', bricks: 4, marginRatio: 0.3, topPct: 28 },
      { id: 'fq-p2', side: 'right', bricks: 4, marginRatio: 0.3, topPct: 48 },
      { id: 'fq-p3', side: 'left', bricks: 5, marginRatio: 0.5, topPct: 68 },
    ],
    rings: [
      { id: 'fq-r1', side: 'left', marginRatio: 0.3, topPct: 22, kind: 'ring' },
      { id: 'fq-r2', side: 'right', marginRatio: 0.3, topPct: 42, kind: 'ring' },
      { id: 'fq-r3', side: 'left', marginRatio: 0.5, topPct: 62, kind: 'ring' },
      { id: 'fq-r4', side: 'right', marginRatio: 0.6, topPct: 26, kind: 'ring' },
      { id: 'fq-r5', side: 'right', marginRatio: 0.5, topPct: 70, kind: 'ring' },
    ],
    extras: [
      { kind: 'sparkle', side: 'left', topPct: 14, offsetPx: 36, mobile: true },
      { kind: 'sparkle', side: 'right', topPct: 14, offsetPx: 36, mobile: true },
      { kind: 'sparkle', side: 'left', topPct: 46, offsetPx: 44 },
      { kind: 'sparkle', side: 'right', topPct: 58, offsetPx: 40 },
    ],
  },
  roadmap: {
    id: 'roadmap',
    route: '/roadmap',
    worldLabel: 'WORLD MAP',
    skyBands: ['#4EA8DE', '#67B8E6', '#8ED081', '#A8DC9D'],
    frameSides: [],
    brickStyle: 'none',
    brickFill: '#8ED081',
    brickMortar: '#3BB44A',
    brickHighlight: '#C7F2BF',
    platforms: [
      { id: 'rm-n1', side: 'left', bricks: 3, marginRatio: 0.4, topPct: 24, isNode: true },
      { id: 'rm-n2', side: 'left', bricks: 3, marginRatio: 0.6, topPct: 48, isNode: true },
      { id: 'rm-n3', side: 'left', bricks: 3, marginRatio: 0.3, topPct: 72, isNode: true },
      { id: 'rm-n4', side: 'right', bricks: 3, marginRatio: 0.5, topPct: 32, isNode: true },
      { id: 'rm-n5', side: 'right', bricks: 3, marginRatio: 0.35, topPct: 64, isNode: true },
    ],
    rings: [
      { id: 'rm-r1', side: 'left', marginRatio: 0.4, topPct: 18, kind: 'ring' },
      { id: 'rm-r2', side: 'right', marginRatio: 0.5, topPct: 26, kind: 'ring' },
      { id: 'rm-r3', side: 'right', marginRatio: 0.35, topPct: 58, kind: 'ring' },
    ],
    extras: [
      { kind: 'cloud', side: 'left', topPct: 10, offsetPx: 20, mobile: true },
      { kind: 'cloud', side: 'right', topPct: 12, offsetPx: 20, mobile: true },
    ],
  },
  about: {
    id: 'about',
    route: '/about',
    worldLabel: 'HOME HOUSE',
    skyBands: ['#5DB8FF', '#7CC9FF', '#A6DCFF', '#CBEBFF'],
    frameSides: ['left', 'top'],
    brickStyle: 'red-brick',
    brickFill: '#D9742B',
    brickMortar: '#9E4B14',
    brickHighlight: '#F39C52',
    platforms: [
      { id: 'ab-p1', side: 'left', bricks: 3, marginRatio: 0.35, topPct: 28 },
      { id: 'ab-p2', side: 'right', bricks: 5, marginRatio: 0.4, topPct: 46 },
      { id: 'ab-p3', side: 'right', bricks: 4, marginRatio: 0.25, topPct: 68 },
    ],
    rings: [
      { id: 'ab-r1', side: 'left', marginRatio: 0.4, topPct: 22, kind: 'ring' },
      { id: 'ab-r2', side: 'right', marginRatio: 0.45, topPct: 40, kind: 'ring' },
    ],
    extras: [
      { kind: 'cloud', side: 'right', topPct: 14, offsetPx: 24, mobile: true },
      { kind: 'house', side: 'left', topPct: 84, offsetPx: 32, mobile: true },
      { kind: 'mailbox', side: 'left', topPct: 86, offsetPx: 96 },
    ],
  },
  'download-started': {
    id: 'download-started',
    route: '/download-started',
    worldLabel: 'LEVEL CLEAR',
    skyBands: ['#2F8CFF', '#5DB8FF', '#7CC9FF', '#A6DCFF'],
    frameSides: ['left', 'top'],
    brickStyle: 'red-brick',
    brickFill: '#D9742B',
    brickMortar: '#9E4B14',
    brickHighlight: '#F39C52',
    platforms: [
      { id: 'ds-p1', side: 'left', bricks: 4, marginRatio: 0.4, topPct: 30 },
      { id: 'ds-p2', side: 'right', bricks: 4, marginRatio: 0.4, topPct: 48 },
      { id: 'ds-p3', side: 'left', bricks: 3, marginRatio: 0.6, topPct: 68 },
    ],
    rings: [
      { id: 'ds-r1', side: 'left', marginRatio: 0.4, topPct: 24, kind: 'ring' },
      { id: 'ds-r2', side: 'right', marginRatio: 0.4, topPct: 42, kind: 'ring' },
      { id: 'ds-r3', side: 'left', marginRatio: 0.6, topPct: 62, kind: 'ring' },
      { id: 'ds-r4', side: 'right', marginRatio: 0.55, topPct: 68, kind: 'ring' },
    ],
    extras: [
      { kind: 'flag', side: 'right', topPct: 4, offsetPx: 12, mobile: true },
      { kind: 'confetti', side: 'left', topPct: 16, offsetPx: 36 },
      { kind: 'confetti', side: 'right', topPct: 18, offsetPx: 22 },
      { kind: 'confetti', side: 'left', topPct: 38, offsetPx: 44 },
      { kind: 'confetti', side: 'right', topPct: 32, offsetPx: 36 },
      { kind: 'confetti', side: 'left', topPct: 54, offsetPx: 32 },
      { kind: 'confetti', side: 'right', topPct: 56, offsetPx: 18 },
      { kind: 'confetti', side: 'left', topPct: 76, offsetPx: 48 },
      { kind: 'confetti', side: 'right', topPct: 76, offsetPx: 28 },
      { kind: 'confetti', side: 'left', topPct: 84, offsetPx: 38 },
      { kind: 'confetti', side: 'right', topPct: 84, offsetPx: 42 },
    ],
  },
  'quick-start': {
    id: 'quick-start',
    route: '/quick-start',
    worldLabel: 'TUTORIAL FIELD',
    skyBands: ['#2F8CFF', '#469EFF', '#5DB8FF', '#7CC9FF', '#A6DCFF'],
    frameSides: ['right', 'top'],
    brickStyle: 'red-brick',
    brickFill: '#D9742B',
    brickMortar: '#9E4B14',
    brickHighlight: '#F39C52',
    platforms: [
      { id: 'qs-p1', side: 'right', bricks: 4, marginRatio: 0.35, topPct: 26 },
      { id: 'qs-p2', side: 'left', bricks: 5, marginRatio: 0.3, topPct: 48 },
      { id: 'qs-p3', side: 'right', bricks: 3, marginRatio: 0.6, topPct: 70 },
    ],
    rings: [
      { id: 'qs-r1', side: 'right', marginRatio: 0.4, topPct: 20, kind: 'ring' },
      { id: 'qs-r2', side: 'left', marginRatio: 0.35, topPct: 42, kind: 'ring' },
      { id: 'qs-r3', side: 'right', marginRatio: 0.6, topPct: 64, kind: 'ring' },
    ],
    extras: [
      { kind: 'cloud', side: 'left', topPct: 12, offsetPx: 16, mobile: true },
      { kind: 'cloud', side: 'right', topPct: 14, offsetPx: 34, mobile: true },
      { kind: 'cloud', side: 'left', topPct: 62, offsetPx: 20 },
      { kind: 'cloud', side: 'right', topPct: 80, offsetPx: 34 },
    ],
  },
  'results-and-tips': {
    id: 'results-and-tips',
    route: '/results-and-tips',
    worldLabel: 'SCOREBOARD CLIFF',
    skyBands: ['#5B7299', '#7790B8', '#9CB6D9', '#CBEBFF'],
    frameSides: ['left', 'right'],
    brickStyle: 'castle-stone',
    brickFill: '#64748B',
    brickMortar: '#334155',
    brickHighlight: '#94A3B8',
    platforms: [
      { id: 'rt-p1', side: 'left', bricks: 4, marginRatio: 0.25, topPct: 28 },
      { id: 'rt-p2', side: 'right', bricks: 4, marginRatio: 0.55, topPct: 46 },
      { id: 'rt-p3', side: 'left', bricks: 5, marginRatio: 0.4, topPct: 68 },
    ],
    rings: [
      { id: 'rt-r1', side: 'left', marginRatio: 0.3, topPct: 22, kind: 'ring' },
      { id: 'rt-r2', side: 'right', marginRatio: 0.55, topPct: 40, kind: 'ring' },
      { id: 'rt-r3', side: 'left', marginRatio: 0.4, topPct: 62, kind: 'ring' },
    ],
    extras: [
      { kind: 'cliff', side: 'left', topPct: 80, offsetPx: 28, mobile: true },
      { kind: 'cliff', side: 'right', topPct: 80, offsetPx: 28, mobile: true },
    ],
  },
  speed: {
    id: 'speed',
    route: '/speed',
    worldLabel: 'SPEED TRACK',
    skyBands: ['#2F8CFF', '#5DB8FF', '#8ED0FF', '#CBEBFF'],
    frameSides: ['left', 'top'],
    brickStyle: 'checkered-brick',
    brickFill: '#1B1F3B',
    brickMortar: '#FFFFFF',
    brickHighlight: '#FFC928',
    platforms: [
      { id: 'sp-p1', side: 'left', bricks: 5, marginRatio: 0.25, topPct: 30 },
      { id: 'sp-p2', side: 'right', bricks: 4, marginRatio: 0.5, topPct: 50 },
      { id: 'sp-p3', side: 'left', bricks: 3, marginRatio: 0.6, topPct: 72 },
    ],
    rings: [
      { id: 'sp-r1', side: 'left', marginRatio: 0.35, topPct: 24, kind: 'ring' },
      { id: 'sp-r2', side: 'right', marginRatio: 0.5, topPct: 44, kind: 'ring' },
      { id: 'sp-r3', side: 'left', marginRatio: 0.6, topPct: 66, kind: 'ring' },
    ],
    extras: [
      { kind: 'cloud', side: 'right', topPct: 14, offsetPx: 18, mobile: true },
      { kind: 'lane', side: 'left', topPct: 90, offsetPx: 28 },
      { kind: 'lane', side: 'right', topPct: 90, offsetPx: 8 },
    ],
  },
  'under-the-hood': {
    id: 'under-the-hood',
    route: '/under-the-hood',
    worldLabel: 'MACHINE ROOM',
    skyBands: ['#112A33', '#163844', '#1D4959', '#265B6E'],
    isDarkBackdrop: true,
    frameSides: ['left', 'right'],
    brickStyle: 'pipe-brick',
    brickFill: '#475569',
    brickMortar: '#1E293B',
    brickHighlight: '#94A3B8',
    platforms: [
      { id: 'uh-p1', side: 'left', bricks: 4, marginRatio: 0.3, topPct: 26 },
      { id: 'uh-p2', side: 'right', bricks: 5, marginRatio: 0.35, topPct: 48 },
      { id: 'uh-p3', side: 'left', bricks: 4, marginRatio: 0.55, topPct: 68 },
    ],
    rings: [
      { id: 'uh-r1', side: 'left', marginRatio: 0.35, topPct: 20, kind: 'gear-ring' },
      { id: 'uh-r2', side: 'right', marginRatio: 0.4, topPct: 42, kind: 'gear-ring' },
      { id: 'uh-r3', side: 'left', marginRatio: 0.55, topPct: 62, kind: 'gear-ring' },
    ],
    extras: [
      { kind: 'steam', side: 'left', topPct: 14, offsetPx: 34, mobile: true },
      { kind: 'steam', side: 'right', topPct: 28, offsetPx: 34, mobile: true },
      { kind: 'steam', side: 'left', topPct: 54, offsetPx: 34 },
    ],
  },
  settings: {
    id: 'settings',
    route: '/settings',
    worldLabel: 'CONTROL ROOM',
    skyBands: ['#172554', '#1E3A8A', '#1D4ED8', '#2563EB'],
    isDarkBackdrop: true,
    frameSides: ['left', 'top'],
    brickStyle: 'control-tile',
    brickFill: '#334155',
    brickMortar: '#0F172A',
    brickHighlight: '#22B14C',
    platforms: [
      { id: 'st-p1', side: 'left', bricks: 4, marginRatio: 0.4, topPct: 32 },
      { id: 'st-p2', side: 'right', bricks: 4, marginRatio: 0.35, topPct: 54 },
      { id: 'st-p3', side: 'left', bricks: 3, marginRatio: 0.55, topPct: 74 },
    ],
    rings: [
      { id: 'st-r1', side: 'left', marginRatio: 0.4, topPct: 26, kind: 'ring' },
      { id: 'st-r2', side: 'right', marginRatio: 0.35, topPct: 48, kind: 'ring' },
    ],
    extras: [
      { kind: 'star', side: 'right', topPct: 16, offsetPx: 22, mobile: true },
    ],
  },
  'test-results': {
    id: 'test-results',
    route: '/test-results',
    worldLabel: 'HALL OF FAME',
    skyBands: ['#0B0E24', '#141838', '#1F1645', '#2E2263'],
    isDarkBackdrop: true,
    frameSides: ['left', 'right', 'top', 'bottom'],
    brickStyle: 'gold-trim',
    brickFill: '#1E293B',
    brickMortar: '#0B0E24',
    brickHighlight: '#FFC928',
    platforms: [
      { id: 'tr-p1', side: 'left', bricks: 4, marginRatio: 0.35, topPct: 32 },
      { id: 'tr-p2', side: 'right', bricks: 4, marginRatio: 0.35, topPct: 48 },
      { id: 'tr-p3', side: 'left', bricks: 5, marginRatio: 0.25, topPct: 68 },
    ],
    rings: [
      { id: 'tr-r1', side: 'left', marginRatio: 0.35, topPct: 26, kind: 'star-ring' },
      { id: 'tr-r2', side: 'right', marginRatio: 0.35, topPct: 42, kind: 'star-ring' },
      { id: 'tr-r3', side: 'left', marginRatio: 0.3, topPct: 62, kind: 'star-ring' },
      { id: 'tr-r4', side: 'right', marginRatio: 0.55, topPct: 72, kind: 'star-ring' },
    ],
    extras: [
      { kind: 'trophy', side: 'left', topPct: 27, offsetPx: 42, mobile: true },
      { kind: 'trophy', side: 'right', topPct: 43, offsetPx: 42, mobile: true },
      { kind: 'trophy', side: 'left', topPct: 63, offsetPx: 42 },
    ],
  },
  'whats-new': {
    id: 'whats-new',
    route: '/whats-new',
    worldLabel: 'RELEASE BOARD',
    skyBands: ['#8C4E27', '#A66135', '#C87D4B', '#DDA172'],
    frameSides: ['left', 'right', 'top'],
    brickStyle: 'wood-plank',
    brickFill: '#C87D4B',
    brickMortar: '#703A19',
    brickHighlight: '#E6B18A',
    platforms: [
      { id: 'wn-p1', side: 'left', bricks: 4, marginRatio: 0.3, topPct: 34 },
      { id: 'wn-p2', side: 'right', bricks: 4, marginRatio: 0.45, topPct: 54 },
      { id: 'wn-p3', side: 'left', bricks: 3, marginRatio: 0.55, topPct: 74 },
    ],
    rings: [
      { id: 'wn-r1', side: 'left', marginRatio: 0.35, topPct: 28, kind: 'ring' },
      { id: 'wn-r2', side: 'right', marginRatio: 0.45, topPct: 48, kind: 'ring' },
    ],
    extras: [],
  },
  licenses: {
    id: 'licenses',
    route: '/licenses',
    worldLabel: 'CREDITS ROLL',
    skyBands: ['#0B0E24', '#101430', '#141838', '#1E244E'],
    isDarkBackdrop: true,
    frameSides: ['left', 'top'],
    brickStyle: 'red-brick',
    brickFill: '#C2512B',
    brickMortar: '#7D2C14',
    brickHighlight: '#E67C52',
    platforms: [
      { id: 'lc-p1', side: 'right', bricks: 5, marginRatio: 0.25, topPct: 24 },
      { id: 'lc-p2', side: 'left', bricks: 4, marginRatio: 0.45, topPct: 48 },
      { id: 'lc-p3', side: 'right', bricks: 3, marginRatio: 0.6, topPct: 70 },
    ],
    rings: [
      { id: 'lc-r1', side: 'right', marginRatio: 0.35, topPct: 18, kind: 'ring' },
      { id: 'lc-r2', side: 'left', marginRatio: 0.45, topPct: 42, kind: 'ring' },
      { id: 'lc-r3', side: 'right', marginRatio: 0.6, topPct: 64, kind: 'ring' },
    ],
    extras: [
      { kind: 'star', side: 'left', topPct: 14, offsetPx: 36, mobile: true },
      { kind: 'star', side: 'right', topPct: 12, offsetPx: 20, mobile: true },
      { kind: 'star', side: 'left', topPct: 32, offsetPx: 48 },
      { kind: 'star', side: 'right', topPct: 38, offsetPx: 34 },
      { kind: 'star', side: 'left', topPct: 66, offsetPx: 38 },
      { kind: 'star', side: 'right', topPct: 82, offsetPx: 24 },
    ],
  },
  '404': {
    id: '404',
    route: '/404',
    worldLabel: 'WARP ZONE 404',
    skyBands: ['#0B0E24', '#141838', '#1F1645', '#2B2233'],
    isDarkBackdrop: true,
    frameSides: ['left', 'top'],
    brickStyle: 'iron-grey',
    brickFill: '#334155',
    brickMortar: '#0F172A',
    brickHighlight: '#64748B',
    platforms: [
      { id: 'nf-p1', side: 'left', bricks: 4, marginRatio: 0.4, topPct: 34 },
      { id: 'nf-p2', side: 'right', bricks: 4, marginRatio: 0.4, topPct: 58 },
    ],
    rings: [
      { id: 'nf-r1', side: 'left', marginRatio: 0.4, topPct: 28, kind: 'ring' },
    ],
    extras: [
      { kind: 'star', side: 'left', topPct: 14, offsetPx: 36, mobile: true },
      { kind: 'star', side: 'right', topPct: 18, offsetPx: 20, mobile: true },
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
