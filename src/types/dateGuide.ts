export type PlaceKind = 'cafe' | 'stroll';

export type BadgeType = 'festive' | 'nature' | 'local' | 'date' | 'mall';

export type GuideMode = 'stroll' | 'cafe' | 'both';

export type SortOption = 'walk' | 'rating' | 'price';

export type MapStyle = 'street' | 'minimal';

export type DateTimeSlot = 'morning' | 'afternoon' | 'evening' | 'unassigned';

export interface StationOrigin {
  name: string;
  shortName: string;
  subtitle: string;
  lat: number;
  lng: number;
  mapUrl: string;
}

export interface SignatureMenu {
  name: string;
  price: string;
}

export interface PlaceItem {
  id: string;
  kind: PlaceKind;
  pinNumber: number | string;
  name: string;
  thaiSubtitle: string;
  badge: string;
  badgeType: BadgeType;
  tags: string[];
  lat: number;
  lng: number;
  walkMins: number;
  walkMeters: number;
  walkNote: string;
  rating: number;
  reviewCount: string;
  hours: string;
  priceRange: string;
  minPrice: number;
  address: string;
  phone: string;
  photo: string;
  mapUrl: string;
  shortReview: string;
  fullReview: string;
  cozyTip: string;
  signatureMenus: SignatureMenu[];
  amenities: string[];
}

export interface EnrichedPlaceItem extends PlaceItem {
  stationCode: string;
  stationName: string;
  stationOrigin: StationOrigin;
}

export interface StationData {
  code: string;
  nameTh: string;
  shortTitle: string;
  headerSubtitle: string;
  heroDescription: string;
  origin: StationOrigin;
  cafes: PlaceItem[];
  strolls: PlaceItem[];
}

export interface MRTStationMeta {
  code: string;
  nameTh: string;
  nameEn: string;
}

export interface FilterOption {
  id: string;
  label: string;
}

export interface SavedDatePlanItem {
  placeId: string;
  timeSlot: DateTimeSlot;
  order: number;
  note: string;
}
