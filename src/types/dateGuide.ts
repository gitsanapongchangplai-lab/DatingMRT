export type PlaceKind = 'cafe' | 'stroll';

export type BadgeType = 'festive' | 'nature' | 'local' | 'date' | 'mall' | 'cinema';

export type GuideMode = 'stroll' | 'cafe' | 'both';

export type SortOption = 'walk' | 'rating' | 'price';

export type MapStyle = 'street' | 'minimal';

export type DateTimeSlot = 'morning' | 'afternoon' | 'evening' | 'unassigned';

export type StationGuideCategory = 'full' | 'major';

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
  /** Optional Major Cineplex / Cinema metadata */
  exitBadge?: string;
  cinemaFormats?: string[];
  showtimeUrl?: string;
  /** Optional Firebase community & custom photo metadata */
  isCommunity?: boolean;
  authorId?: string;
  authorName?: string;
  defaultPhoto?: string;
  photoUpdatedBy?: string;
  photoUpdatedByName?: string;
}

export interface PlacePhotoOverrideRecord {
  placeId: string;
  photoUrl: string;
  updatedBy: string;
  updatedByName: string;
}

export interface CommunityPlaceInput {
  stationCode: string;
  kind: PlaceKind;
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
  hours: string;
  priceRange: string;
  minPrice: number;
  address: string;
  photo: string;
  mapUrl: string;
  shortReview: string;
  fullReview: string;
  cozyTip: string;
  exitBadge?: string;
  showtimeUrl?: string;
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
  /** Optional transit line metadata for multi-line stations */
  lineId?: string;
  lineNameTh?: string;
  lineColor?: string;
  guideCategory?: StationGuideCategory;
}

export interface StationMapHotspot {
  code: string;
  nameTh: string;
  shortLabel: string;
  lineId: string;
  lineNameTh: string;
  lineColor: string;
  guideCategory: StationGuideCategory;
  /** Exact percentage position on the Bangkok Mass Transit map image (0 - 100) */
  xPercent: number;
  yPercent: number;
  branchName?: string;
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
