import {
  BadgeType,
  DateTimeSlot,
  EnrichedPlaceItem,
  FilterOption,
  GuideMode,
  PlaceItem,
  SavedDatePlanItem,
  StationData
} from '../types/dateGuide';
import { BL20_RAMA9_DATA } from './stations/bl20Rama9';
import { BL26_SILOM_DATA } from './stations/bl26Silom';

/**
 * Central MRT Blue Line station registry.
 * To add a new station in the future:
 * 1) Create a new file in src/data/stations/<stationFile>.ts exporting a StationData object
 * 2) Register its station code (e.g. BL27) inside STATION_DATA below.
 * The 38-station hub, quick switch bar, place counts, map, and filters update automatically.
 */
export const STATION_DATA: Record<string, StationData> = {
  BL20: BL20_RAMA9_DATA,
  BL26: BL26_SILOM_DATA
};

export const READY_STATION_CODES = Object.keys(STATION_DATA);

export const DEFAULT_STATION_CODE = 'BL20';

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
  if (mode === 'cafe') return CAFE_FILTER_OPTIONS;
  if (mode === 'stroll') return STROLL_FILTER_OPTIONS;

  const total = station.cafes.length + station.strolls.length;
  return [
    { id: 'all', label: `ทั้งหมด (${total} แห่ง)` },
    { id: 'stroll-only', label: `เดินเล่นต่อ (${station.strolls.length})` },
    { id: 'cafe-only', label: `คาเฟ่น่านั่ง (${station.cafes.length})` },
    { id: 'free', label: 'เข้าฟรี' },
    { id: 'local', label: 'ร้าน Local' }
  ];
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
    <text x="400" y="338" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#786964">MRT Cozy Date Guide · Bangkok</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function getBadgeStyleClasses(badgeType: BadgeType): string {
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
    'MRT Cozy Date Guide · แพลนเดทของเรา',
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
