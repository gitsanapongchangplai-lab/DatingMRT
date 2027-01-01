import {
  BadgeType,
  DateTimeSlot,
  EnrichedPlaceItem,
  FilterOption,
  GuideMode,
  PlaceItem,
  SavedDatePlanItem,
  StationData,
  StationMapHotspot
} from '../types/dateGuide';
import { BL20_RAMA9_DATA } from './stations/bl20Rama9';
import { BL26_SILOM_DATA } from './stations/bl26Silom';
import { MAJOR_CINEMA_STATIONS } from './stations/majorCinemaStations';

const ENRICHED_BL20: StationData = {
  ...BL20_RAMA9_DATA,
  lineId: 'mrt-blue',
  lineNameTh: 'MRT สายสีน้ำเงิน',
  lineColor: '#1E5CA8',
  guideCategory: 'full'
};

const ENRICHED_BL26: StationData = {
  ...BL26_SILOM_DATA,
  lineId: 'mrt-blue',
  lineNameTh: 'MRT สายสีน้ำเงิน',
  lineColor: '#1E5CA8',
  guideCategory: 'full'
};

/**
 * Central Bangkok rail station guide registry.
 * Combines full Cozy Date Guides (BL20, BL26) and 14 rail-connected Major Cineplex stations.
 */
export const STATION_DATA: Record<string, StationData> = {
  BL20: ENRICHED_BL20,
  BL26: ENRICHED_BL26,
  ...MAJOR_CINEMA_STATIONS
};

export const READY_STATION_CODES = Object.keys(STATION_DATA);

export const DEFAULT_STATION_CODE = 'BL20';

export interface RailLineFilterMeta {
  id: string;
  label: string;
  color: string;
}

export const RAIL_LINE_FILTERS: RailLineFilterMeta[] = [
  { id: 'bts-sukhumvit', label: 'BTS สุขุมวิท / สีลม', color: '#73B932' },
  { id: 'bts-gold', label: 'BTS สายสีทอง', color: '#C79B2E' },
  { id: 'mrt-blue', label: 'MRT สายสีน้ำเงิน', color: '#1E5CA8' },
  { id: 'mrt-purple', label: 'MRT สายสีม่วง', color: '#7B3FA0' },
  { id: 'mrt-yellow', label: 'MRT สายสีเหลือง', color: '#E5B014' },
  { id: 'mrt-pink', label: 'MRT สายสีชมพู', color: '#E05A97' }
];

/**
 * Lightweight interactive station hotspot pins overlaid directly onto
 * /assets/aistudio/IMG_0073_2ef25cce.png (1683x2381 exact percentage coordinates).
 */
export const MAP_STATION_HOTSPOTS: StationMapHotspot[] = [
  // Full Cozy Date Guide stations (Rose Coral ♥)
  {
    code: 'BL20',
    nameTh: 'พระราม 9',
    shortLabel: 'พระราม 9',
    lineId: 'mrt-blue',
    lineNameTh: 'MRT สายสีน้ำเงิน',
    lineColor: '#1E5CA8',
    guideCategory: 'full',
    xPercent: 63.8,
    yPercent: 46.1
  },
  {
    code: 'BL26',
    nameTh: 'สีลม',
    shortLabel: 'สีลม',
    lineId: 'mrt-blue',
    lineNameTh: 'MRT สายสีน้ำเงิน',
    lineColor: '#1E5CA8',
    guideCategory: 'full',
    xPercent: 52.3,
    yPercent: 54.8
  },

  // Major Cineplex Rail-Connected Stations across all major Bangkok lines (Warm Gold 🎬)
  {
    code: 'CEN',
    nameTh: 'สยาม',
    shortLabel: 'สยาม',
    branchName: 'Paragon Cineplex',
    lineId: 'bts-sukhumvit',
    lineNameTh: 'BTS สุขุมวิท / สีลม',
    lineColor: '#73B932',
    guideCategory: 'major',
    xPercent: 51.3,
    yPercent: 51.8
  },
  {
    code: 'E5',
    nameTh: 'พร้อมพงษ์',
    shortLabel: 'พร้อมพงษ์',
    branchName: 'Quartier CineArt',
    lineId: 'bts-sukhumvit',
    lineNameTh: 'BTS สุขุมวิท',
    lineColor: '#73B932',
    guideCategory: 'major',
    xPercent: 66.8,
    yPercent: 51.8
  },
  {
    code: 'E7',
    nameTh: 'เอกมัย',
    shortLabel: 'เอกมัย',
    branchName: 'Major Sukhumvit',
    lineId: 'bts-sukhumvit',
    lineNameTh: 'BTS สุขุมวิท',
    lineColor: '#73B932',
    guideCategory: 'major',
    xPercent: 71.6,
    yPercent: 53.6
  },
  {
    code: 'N11',
    nameTh: 'รัชโยธิน',
    shortLabel: 'รัชโยธิน',
    branchName: 'Major Ratchayothin',
    lineId: 'bts-sukhumvit',
    lineNameTh: 'BTS สุขุมวิท',
    lineColor: '#73B932',
    guideCategory: 'major',
    xPercent: 50.6,
    yPercent: 33.8
  },
  {
    code: 'E15',
    nameTh: 'สำโรง',
    shortLabel: 'สำโรง',
    branchName: 'Major Samrong',
    lineId: 'bts-sukhumvit',
    lineNameTh: 'BTS สุขุมวิท / MRT เหลือง',
    lineColor: '#73B932',
    guideCategory: 'major',
    xPercent: 77.7,
    yPercent: 64.9
  },
  {
    code: 'G2',
    nameTh: 'เจริญนคร',
    shortLabel: 'เจริญนคร',
    branchName: 'ICON CINECONIC',
    lineId: 'bts-gold',
    lineNameTh: 'BTS สายสีทอง',
    lineColor: '#C79B2E',
    guideCategory: 'major',
    xPercent: 43.5,
    yPercent: 60.2
  },
  {
    code: 'BL19',
    nameTh: 'ศูนย์วัฒนธรรมฯ',
    shortLabel: 'ศูนย์วัฒนธรรมฯ',
    branchName: 'Esplanade Ratchada',
    lineId: 'mrt-blue',
    lineNameTh: 'MRT สายสีน้ำเงิน',
    lineColor: '#1E5CA8',
    guideCategory: 'major',
    xPercent: 63.8,
    yPercent: 44.3
  },
  {
    code: 'BL09',
    nameTh: 'บางโพ',
    shortLabel: 'บางโพ',
    branchName: 'Major Gateway Bangsue',
    lineId: 'mrt-blue',
    lineNameTh: 'MRT สายสีน้ำเงิน',
    lineColor: '#1E5CA8',
    guideCategory: 'major',
    xPercent: 34.4,
    yPercent: 42.9
  },
  {
    code: 'BL36',
    nameTh: 'ภาษีเจริญ',
    shortLabel: 'ภาษีเจริญ',
    branchName: 'Grand EGV Seacon Bangkae',
    lineId: 'mrt-blue',
    lineNameTh: 'MRT สายสีน้ำเงิน',
    lineColor: '#1E5CA8',
    guideCategory: 'major',
    xPercent: 21.1,
    yPercent: 57.3
  },
  {
    code: 'PP02',
    nameTh: 'ตลาดบางใหญ่',
    shortLabel: 'ตลาดบางใหญ่',
    branchName: 'WestGate Cineplex',
    lineId: 'mrt-purple',
    lineNameTh: 'MRT สายสีม่วง',
    lineColor: '#7B3FA0',
    guideCategory: 'major',
    xPercent: 5.5,
    yPercent: 29.0
  },
  {
    code: 'PP11',
    nameTh: 'ศูนย์ราชการนนทบุรี',
    shortLabel: 'แคราย',
    branchName: 'Esplanade Ngamwongwan',
    lineId: 'mrt-purple',
    lineNameTh: 'MRT สายสีม่วง / ชมพู',
    lineColor: '#7B3FA0',
    guideCategory: 'major',
    xPercent: 29.0,
    yPercent: 29.7
  },
  {
    code: 'YL08',
    nameTh: 'บางกะปิ',
    shortLabel: 'บางกะปิ',
    branchName: 'Bangkapi Cineplex',
    lineId: 'mrt-yellow',
    lineNameTh: 'MRT สายสีเหลือง',
    lineColor: '#E5B014',
    guideCategory: 'major',
    xPercent: 76.7,
    yPercent: 41.4
  },
  {
    code: 'YL15',
    nameTh: 'สวนหลวง ร.9',
    shortLabel: 'สวนหลวง ร.9',
    branchName: 'Seacon Cineplex',
    lineId: 'mrt-yellow',
    lineNameTh: 'MRT สายสีเหลือง',
    lineColor: '#E5B014',
    guideCategory: 'major',
    xPercent: 84.3,
    yPercent: 54.6
  },
  {
    code: 'PK25',
    nameTh: 'วงแหวนรามอินทรา',
    shortLabel: 'แฟชั่นฯ',
    branchName: 'Promenade Cineplex',
    lineId: 'mrt-pink',
    lineNameTh: 'MRT สายสีชมพู',
    lineColor: '#E05A97',
    guideCategory: 'major',
    xPercent: 82.0,
    yPercent: 25.0
  }
];

export const CAFE_FILTER_OPTIONS: FilterOption[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'local', label: 'ร้าน Local / ลับในซอย' },
  { id: 'mall', label: 'ในห้าง / คอมมูนิตี้มอลล์' },
  { id: 'cozy-date', label: 'เดทชิลล์ / ถ่ายรูปสวย' },
  { id: 'budget', label: 'ราคาน่ารัก (< 100฿)' },
  { id: 'weekend', label: 'เปิดเสาร์-อาทิตย์' }
];

export const STROLL_FILTER_OPTIONS: FilterOption[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'local', label: 'ร้านอร่อย & ชุมชน Local' },
  { id: 'cinema', label: 'โรงภาพยนตร์' },
  { id: 'free', label: 'เข้าฟรี ไม่มีค่าใช้จ่าย' },
  { id: 'lights', label: 'ไฟประดับปีใหม่ / วิวกลางคืน' },
  { id: 'nature', label: 'สวนสีเขียว / รับลมเย็น' },
  { id: 'hangout', label: 'เดินชิลล์ + ของกิน / โฟโต้บูธ' }
];

export const TIME_SLOT_META: Record<
  DateTimeSlot,
  { label: string; shortLabel: string; range: string; badgeClass: string }
> = {
  morning: {
    label: 'ช่วงเช้า',
    shortLabel: 'เช้า',
    range: '08:00 - 12:00 น.',
    badgeClass: 'bg-[#FFF8E8] text-[#A46B16] border-[#F1DCB0]'
  },
  afternoon: {
    label: 'ช่วงบ่าย',
    shortLabel: 'บ่าย',
    range: '12:00 - 17:00 น.',
    badgeClass: 'bg-[#FFF0ED] text-[#B85D59] border-[#F4D3CE]'
  },
  evening: {
    label: 'ช่วงเย็น - ค่ำ',
    shortLabel: 'เย็น / ค่ำ',
    range: '17:00 น. เป็นต้นไป',
    badgeClass: 'bg-[#EDF2FA] text-[#2D4F7C] border-[#D0DEEE]'
  },
  unassigned: {
    label: 'ยังไม่ระบุช่วงเวลา',
    shortLabel: 'ยังไม่ระบุ',
    range: 'เลือกเวลาภายหลัง',
    badgeClass: 'bg-[#F5F1EB] text-[#6B5A52] border-[#E6DDD2]'
  }
};

export const TIME_SLOT_ORDER: DateTimeSlot[] = ['morning', 'afternoon', 'evening', 'unassigned'];

export function getStationData(stationCode: string): StationData {
  return STATION_DATA[stationCode] || STATION_DATA[DEFAULT_STATION_CODE];
}

function enrichPlace(place: PlaceItem, station: StationData): EnrichedPlaceItem {
  return {
    ...place,
    stationCode: station.code,
    stationName: station.shortTitle,
    stationOrigin: station.origin
  };
}

export function getPlacesForStation(stationCode: string, mode: GuideMode): EnrichedPlaceItem[] {
  const station = getStationData(stationCode);
  const cafes = station.cafes.map((item) => enrichPlace(item, station));
  const strolls = station.strolls.map((item) => enrichPlace(item, station));

  if (mode === 'cafe') return cafes;
  if (mode === 'stroll') return strolls;
  return [...cafes, ...strolls];
}

export function getAllPlacesAcrossStations(): EnrichedPlaceItem[] {
  return Object.values(STATION_DATA).flatMap((station) => [
    ...station.cafes.map((item) => enrichPlace(item, station)),
    ...station.strolls.map((item) => enrichPlace(item, station))
  ]);
}

export function getFilterOptionsForMode(mode: GuideMode, station: StationData): FilterOption[] {
  const cinemaLabel = station.guideCategory === 'major' ? 'โรงหนัง Major' : 'โรงภาพยนตร์';
  if (mode === 'cafe') return CAFE_FILTER_OPTIONS;
  if (mode === 'stroll') {
    const hasCinema = station.strolls.some((s) => s.tags.includes('cinema'));
    if (hasCinema && station.strolls.length === 1) {
      return [
        { id: 'all', label: 'ทั้งหมด' },
        { id: 'cinema', label: cinemaLabel }
      ];
    }
    return STROLL_FILTER_OPTIONS.filter(
      (opt) => opt.id === 'all' || station.strolls.some((s) => s.tags.includes(opt.id))
    ).map((opt) => (opt.id === 'cinema' ? { ...opt, label: cinemaLabel } : opt));
  }

  const options: FilterOption[] = [{ id: 'all', label: 'ทั้งหมด' }];
  if (station.strolls.length > 0) {
    options.push({ id: 'stroll-only', label: 'เดินเล่นต่อ' });
  }
  if (station.cafes.length > 0) {
    options.push({ id: 'cafe-only', label: 'คาเฟ่น่านั่ง' });
  }
  if (station.strolls.some((s) => s.tags.includes('cinema'))) {
    options.push({ id: 'cinema', label: cinemaLabel });
  }
  if (station.strolls.some((s) => s.tags.includes('free'))) {
    options.push({ id: 'free', label: 'เข้าฟรี' });
  }
  if (
    station.cafes.some((c) => c.tags.includes('local')) ||
    station.strolls.some((s) => s.tags.includes('local'))
  ) {
    options.push({ id: 'local', label: 'เน้น Local / ร้านในซอย' });
  }
  return options;
}

export function getShowtimeButtonLabel(showtimeUrl: string, detailed = false): string {
  const lower = showtimeUrl.toLowerCase();
  if (lower.includes('majorcineplex.com')) {
    return detailed ? 'เช็กรอบฉาย & จองตั๋วที่ Major Cineplex' : 'เช็กรอบฉาย Major Cineplex';
  }
  if (lower.includes('sfcinemacity.com')) {
    return detailed ? 'เช็กรอบฉาย & จองตั๋วที่ SF Cinema' : 'เช็กรอบฉาย SF Cinema';
  }
  return detailed ? 'เช็กรอบฉาย & จองตั๋วภาพยนตร์' : 'เช็กรอบฉายภาพยนตร์';
}

export function buildWalkingDirectionsUrl(place: EnrichedPlaceItem): string {
  const { lat, lng } = place.stationOrigin;
  return `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=${place.lat},${place.lng}&travelmode=walking`;
}

export function createFallbackSvgDataUri(placeName: string, kind: 'cafe' | 'stroll' = 'cafe'): string {
  const safeLabel = placeName.replace(/[&<>"]/g, '');
  const bgStart = kind === 'stroll' ? '#FFF9EE' : '#FFF4F1';
  const bgEnd = kind === 'stroll' ? '#F4EBD7' : '#F3EAE0';
  const accent = kind === 'stroll' ? '#D9A043' : '#D97A76';
  const symbol = kind === 'stroll' ? '★' : '☕';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bgStart}"/>
        <stop offset="100%" stop-color="${bgEnd}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="520" fill="url(#g)"/>
    <circle cx="400" cy="215" r="48" fill="#FFFFFF" stroke="#E8D8CC" stroke-width="3"/>
    <text x="400" y="229" text-anchor="middle" font-size="34" fill="${accent}">${symbol}</text>
    <text x="400" y="305" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="600" fill="#3A2E2B">${safeLabel}</text>
    <text x="400" y="338" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#786964">BKK Rail Cozy Date · Bangkok</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function getBadgeStyleClasses(badgeType: BadgeType): string {
  if (badgeType === 'cinema') {
    return 'bg-[#FFF6E0] text-[#9A6211] border border-[#ECCD8B]';
  }
  if (badgeType === 'festive') {
    return 'bg-[#FFF8E8] text-[#A46B16] border border-[#F1DCB0]';
  }
  if (badgeType === 'nature' || badgeType === 'local') {
    return 'bg-[#EEF5EF] text-[#4A6B4F] border border-[#D4E6D7]';
  }
  if (badgeType === 'date') {
    return 'bg-[#FFF0ED] text-[#B85D59] border border-[#F4D3CE]';
  }
  return 'bg-[#F5F1EB] text-[#6B5A52] border border-[#E6DDD2]';
}

export function calculateDatePlanBudget(places: EnrichedPlaceItem[]): {
  totalMinPerPerson: number;
  totalMinForTwo: number;
  freeCount: number;
  paidCount: number;
  totalWalkMins: number;
} {
  let totalMinPerPerson = 0;
  let freeCount = 0;
  let paidCount = 0;
  let totalWalkMins = 0;

  places.forEach((place) => {
    totalWalkMins += place.walkMins;
    if (place.minPrice > 0) {
      paidCount += 1;
      totalMinPerPerson += place.minPrice;
    } else {
      freeCount += 1;
    }
  });

  return {
    totalMinPerPerson,
    totalMinForTwo: totalMinPerPerson * 2,
    freeCount,
    paidCount,
    totalWalkMins
  };
}

export function buildDatePlanShareText(
  entries: SavedDatePlanItem[],
  placeLookup: Map<string, EnrichedPlaceItem>
): string {
  const validEntries = entries
    .map((entry) => ({ entry, place: placeLookup.get(entry.placeId) }))
    .filter((pair): pair is { entry: SavedDatePlanItem; place: EnrichedPlaceItem } => Boolean(pair.place));

  if (validEntries.length === 0) return '';

  const budget = calculateDatePlanBudget(validEntries.map((v) => v.place));
  const stationSet = new Set(validEntries.map((v) => `${v.place.stationName} (${v.place.stationCode})`));

  const lines: string[] = [
    'BKK Rail Cozy Date · แพลนเดทของเรา',
    `สถานีที่ไป: ${Array.from(stationSet).join(', ')}`,
    `ทั้งหมด ${validEntries.length} แห่ง (เข้าฟรี ${budget.freeCount} แห่ง)`
  ];

  if (budget.totalMinPerPerson > 0) {
    lines.push(
      `งบประมาณเริ่มต้นรวม: ~${budget.totalMinPerPerson.toLocaleString()}฿ / คน (~${budget.totalMinForTwo.toLocaleString()}฿ สำหรับ 2 คน)`
    );
  } else {
    lines.push('งบประมาณค่าเข้า: เข้าฟรีทุกจุดที่เลือก!');
  }

  lines.push('');

  let stepCounter = 1;
  TIME_SLOT_ORDER.forEach((slot) => {
    const slotItems = validEntries
      .filter((item) => item.entry.timeSlot === slot)
      .sort((a, b) => a.entry.order - b.entry.order);

    if (slotItems.length === 0) return;

    const meta = TIME_SLOT_META[slot];
    lines.push(`[${meta.label} · ${meta.range}]`);

    slotItems.forEach(({ entry, place }) => {
      lines.push(
        `${stepCounter}. [${place.stationName} ${place.stationCode}] ${place.name} (★ ${place.rating.toFixed(1)})`
      );
      lines.push(`   เดินจาก ${place.stationName} ~${place.walkMins} นาที | ราคา ${place.priceRange}`);
      lines.push(`   เวลาเปิด: ${place.hours}`);
      if (place.showtimeUrl) {
        lines.push(`   เช็กรอบฉาย: ${place.showtimeUrl}`);
      }
      if (entry.note.trim()) {
        lines.push(`   โน้ตคู่เรา: ${entry.note.trim()}`);
      }
      lines.push(`   Google Maps: ${place.mapUrl}`);
      lines.push('');
      stepCounter += 1;
    });
  });

  return lines.join('\n').trim();
}
