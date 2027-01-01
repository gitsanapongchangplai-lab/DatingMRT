import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Footprints, Search, X } from 'lucide-react';
import {
  createFallbackSvgDataUri,
  MAP_STATION_HOTSPOTS,
  RAIL_LINE_FILTERS
} from '../data/stationRegistry';
import { EnrichedPlaceItem, StationData, StationMapHotspot } from '../types/dateGuide';

interface RailStationDirectoryProps {
  activeStation: string;
  stationsByCode: Record<string, StationData>;
  allPlaces: EnrichedPlaceItem[];
  isExpanded: boolean;
  onToggleExpanded: () => void;
  onSetExpanded: (expanded: boolean) => void;
  onSelectStation: (stationCode: string) => void;
  onSelectPlace: (place: EnrichedPlaceItem) => void;
}

const MAJOR_VISIBILITY_KEY = 'bkk_rail_show_major_v1';

function readInitialMajorVisibility(): boolean {
  try {
    const saved = window.localStorage.getItem(MAJOR_VISIBILITY_KEY);
    if (saved === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

function SearchPlaceThumb({ place }: { place: EnrichedPlaceItem }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [place.photo]);

  const src = failed ? createFallbackSvgDataUri(place.name, place.kind) : place.photo;

  return (
    <img
      src={src}
      alt={place.name}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-14 h-14 rounded-xl object-cover bg-[#F5EFE6] shrink-0 border border-[#EFE7DD]"
    />
  );
}

export function RailStationDirectory({
  activeStation,
  stationsByCode,
  allPlaces,
  isExpanded,
  onToggleExpanded,
  onSetExpanded,
  onSelectStation,
  onSelectPlace
}: RailStationDirectoryProps) {
  const [lineFilter, setLineFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showMajor, setShowMajor] = useState<boolean>(readInitialMajorVisibility);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(MAJOR_VISIBILITY_KEY, String(showMajor));
    } catch {
      // Ignore storage errors in private browsing modes
    }
  }, [showMajor]);

  // Allow Escape to clear active search or collapse the open station drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (searchQuery.trim()) {
        setSearchQuery('');
      } else if (isExpanded) {
        onSetExpanded(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchQuery, isExpanded, onSetExpanded]);

  const fullSpots = useMemo(
    () => MAP_STATION_HOTSPOTS.filter((spot) => spot.guideCategory === 'full'),
    []
  );

  const majorSpots = useMemo(
    () => MAP_STATION_HOTSPOTS.filter((spot) => spot.guideCategory === 'major'),
    []
  );

  const activeSpot = useMemo(
    () => MAP_STATION_HOTSPOTS.find((s) => s.code === activeStation) || MAP_STATION_HOTSPOTS[0],
    [activeStation]
  );

  const activeStationData = stationsByCode[activeStation];
  const activeStationPlaceCount = activeStationData
    ? activeStationData.cafes.length + activeStationData.strolls.length
    : 0;

  const trimmedQuery = searchQuery.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();
  const isSearching = trimmedQuery.length > 0;

  // Unified search across station names, codes/numbers, rail lines, and branches
  const searchMatchedStations = useMemo(() => {
    if (!isSearching) return [];
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

    return MAP_STATION_HOTSPOTS.filter((spot) => {
      const stData = stationsByCode[spot.code];
      const numericCode = spot.code.replace(/\D+/g, '');
      const formats = stData?.strolls[0]?.cinemaFormats?.join(' ') || '';
      const haystack = [
        spot.code,
        numericCode,
        spot.nameTh,
        spot.shortLabel,
        spot.lineNameTh,
        spot.branchName || '',
        stData?.shortTitle || '',
        stData?.headerSubtitle || '',
        formats
      ]
        .join(' ')
        .toLowerCase();

      return tokens.every((token) => haystack.includes(token));
    });
  }, [isSearching, normalizedQuery, stationsByCode]);

  // Unified search across ALL places (cafes, strolls, cinemas, menus, tags, community places)
  const searchMatchedPlaces = useMemo(() => {
    if (!isSearching) return [];
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

    const matched = allPlaces.filter((place) => {
      const numericCode = place.stationCode.replace(/\D+/g, '');
      const haystack = [
        place.name,
        place.thaiSubtitle,
        place.badge,
        place.stationCode,
        numericCode,
        place.stationName,
        place.address,
        place.shortReview,
        place.fullReview,
        place.exitBadge || '',
        ...(place.cinemaFormats || []),
        ...place.signatureMenus.map((m) => m.name),
        ...place.amenities,
        ...place.tags
      ]
        .join(' ')
        .toLowerCase();

      return tokens.every((token) => haystack.includes(token));
    });

    // Prioritize exact name/code matches first, then rating & walk distance
    return matched.sort((a, b) => {
      const aNameHit = a.name.toLowerCase().includes(normalizedQuery) ? 1 : 0;
      const bNameHit = b.name.toLowerCase().includes(normalizedQuery) ? 1 : 0;
      if (aNameHit !== bNameHit) return bNameHit - aNameHit;
      return b.rating - a.rating || a.walkMins - b.walkMins;
    });
  }, [isSearching, normalizedQuery, allPlaces]);

  // Filtered station lists for the expanded directory view
  const filteredFullSpots = useMemo(
    () =>
      fullSpots.filter((spot) => (lineFilter === 'all' ? true : spot.lineId === lineFilter)),
    [fullSpots, lineFilter]
  );

  const filteredMajorSpots = useMemo(
    () =>
      majorSpots.filter((spot) => (lineFilter === 'all' ? true : spot.lineId === lineFilter)),
    [majorSpots, lineFilter]
  );

  const groupedMajorByLine = useMemo(() => {
    const groups: { lineId: string; label: string; color: string; spots: StationMapHotspot[] }[] =
      [];
    RAIL_LINE_FILTERS.forEach((line) => {
      const spotsInLine = filteredMajorSpots.filter((s) => s.lineId === line.id);
      if (spotsInLine.length > 0) {
        groups.push({
          lineId: line.id,
          label: line.label,
          color: line.color,
          spots: spotsInLine
        });
      }
    });
    return groups;
  }, [filteredMajorSpots]);

  const activeMajorSpot = useMemo(
    () => majorSpots.find((s) => s.code === activeStation) || null,
    [majorSpots, activeStation]
  );

  const hasOnlyMajorInLine = filteredFullSpots.length === 0 && filteredMajorSpots.length > 0;
  const isMajorExpanded = showMajor || hasOnlyMajorInLine;

  const handleSelectLine = (nextLineId: string) => {
    setLineFilter(nextLineId);
    if (nextLineId !== 'all') {
      const hasFullInLine = fullSpots.some((s) => s.lineId === nextLineId);
      if (!hasFullInLine) {
        setShowMajor(true);
      }
    }
  };

  const handlePickStation = (stationCode: string) => {
    onSelectStation(stationCode);
    setSearchQuery('');
    onSetExpanded(false);
  };

  const handlePickPlace = (place: EnrichedPlaceItem) => {
    onSelectPlace(place);
    setSearchQuery('');
    onSetExpanded(false);
  };

  return (
    <section
      id="station-hub"
      aria-label="แถบค้นหาและเลือกสายสถานีรถไฟฟ้ากรุงเทพฯ"
      className="w-full bg-white border-b border-[#EFE7DD] scroll-mt-16"
    >
      {/* Always-Visible Full-Width Command Bar (Collapsed Default State) */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-3">
        <div className="flex flex-col md:flex-row md:items-center gap-2.5 md:gap-4">
          {/* Active Station Quick Switcher Readout */}
          <button
            type="button"
            onClick={onToggleExpanded}
            aria-expanded={isExpanded}
            aria-controls="rail-directory-panel"
            className="min-h-[44px] inline-flex items-center justify-between md:justify-start gap-2.5 px-3.5 py-2 rounded-xl bg-[#FAF7F2] hover:bg-[#FFF5F2] border border-[#EFE7DD] hover:border-[#D97A76]/60 transition-colors cursor-pointer shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="px-2 py-0.5 rounded-md text-xs font-bold text-white tabular-nums shrink-0"
                style={{ backgroundColor: activeSpot.lineColor }}
              >
                {activeSpot.code}
              </span>
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#3A2E2B] truncate leading-tight">
                  {activeSpot.nameTh}
                </div>
                <div className="text-[11px] text-[#786964] truncate tabular-nums">
                  {activeSpot.lineNameTh} · {activeStationPlaceCount} แห่ง
                </div>
              </div>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-[#786964] shrink-0 md:hidden transition-transform duration-150 ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Unified Full-Width Omni-Search (Stations + Codes/Numbers + Places) */}
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[#8C7D77] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อสถานี, รหัสเลข เช่น BL20 / 26 / E5, หรือชื่อร้าน คาเฟ่ โรงหนัง..."
              aria-label="ค้นหาชื่อสถานี รหัสเลขสถานี หรือชื่อสถานที่"
              className="min-h-[44px] w-full pl-10 pr-10 py-2 rounded-xl bg-[#FAF7F2] border border-[#EFE7DD] text-sm text-[#3A2E2B] placeholder-[#9E8F89] focus:outline-none focus:bg-white focus:border-[#D97A76] focus:ring-2 focus:ring-[#D97A76]/15 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  searchInputRef.current?.focus();
                }}
                aria-label="ล้างคำค้นหา"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#786964] hover:bg-[#EFE7DD] hover:text-[#3A2E2B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Primary Expand / Collapse Toggle Button (Desktop & Tablet) */}
          <button
            type="button"
            onClick={onToggleExpanded}
            aria-expanded={isExpanded}
            aria-controls="rail-directory-panel"
            className={`hidden md:inline-flex min-h-[44px] items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76] ${
              isExpanded
                ? 'bg-[#3A2E2B] text-white border-[#3A2E2B] hover:bg-[#52423E]'
                : 'bg-white text-[#3A2E2B] border-[#DFD2C3] hover:border-[#D97A76] hover:bg-[#FFF8F6]'
            }`}
          >
            <span>
              {isExpanded ? 'พับเก็บ' : `เปลี่ยนสถานี (${MAP_STATION_HOTSPOTS.length})`}
            </span>
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 shrink-0" />
            )}
          </button>
        </div>
      </div>

      {/* PANEL A: Unified Instant Search Results (Stations + Places across all stations) */}
      {isSearching && (
        <div
          role="region"
          aria-label="ผลการค้นหาสถานีและสถานที่"
          className="w-full border-t border-[#F2EAE0] bg-[#FDFBF7] px-4 sm:px-6 lg:px-8 xl:px-10 py-5 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs sm:text-sm text-[#5C4E49] tabular-nums">
              ผลการค้นหา <strong className="text-[#3A2E2B]">"{trimmedQuery}"</strong> · พบ{' '}
              <strong className="text-[#3A2E2B]">{searchMatchedStations.length}</strong> สถานี และ{' '}
              <strong className="text-[#3A2E2B]">{searchMatchedPlaces.length}</strong> สถานที่
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold text-[#B85D59] hover:bg-[#FFF0ED] transition-colors cursor-pointer"
            >
              ล้างคำค้นหา
            </button>
          </div>

          {searchMatchedStations.length === 0 && searchMatchedPlaces.length === 0 ? (
            <div className="py-8 px-4 text-center rounded-2xl bg-white border border-[#EFE7DD]">
              <p className="text-sm font-semibold text-[#3A2E2B]">
                ไม่พบสถานีหรือสถานที่ที่ตรงกับ "{trimmedQuery}"
              </p>
              <p className="text-xs text-[#786964] mt-1">
                ลองพิมพ์ชื่อสถานี (พระราม 9, สีลม, สยาม), เลขรหัส (BL20, 26, E5) หรือชื่อร้านและเมนู
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Matched Stations */}
              {searchMatchedStations.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-[#786964] mb-2.5 tabular-nums">
                    สถานีรถไฟฟ้าที่ตรงกัน ({searchMatchedStations.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2.5">
                    {searchMatchedStations.map((spot) => {
                      const isActive = activeStation === spot.code;
                      const stData = stationsByCode[spot.code];
                      const placeTotal = stData ? stData.cafes.length + stData.strolls.length : 0;

                      return (
                        <button
                          key={spot.code}
                          type="button"
                          onClick={() => handlePickStation(spot.code)}
                          className={`min-h-[64px] w-full text-left px-3.5 py-3 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76] ${
                            isActive
                              ? 'bg-[#FFF5F2] border-[#D97A76]'
                              : 'bg-white border-[#EFE7DD] hover:border-[#D97A76]/70'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span
                                className="px-1.5 py-0.5 rounded-md text-[11px] font-bold text-white tabular-nums shrink-0"
                                style={{ backgroundColor: spot.lineColor }}
                              >
                                {spot.code}
                              </span>
                              <span className="text-sm font-bold text-[#3A2E2B] truncate">
                                {spot.nameTh}
                              </span>
                            </div>
                            <div className="text-xs text-[#786964] truncate mt-1 tabular-nums">
                              {spot.branchName
                                ? `${spot.branchName} · ${spot.lineNameTh}`
                                : `${spot.lineNameTh} · ${placeTotal} แห่ง`}
                            </div>
                          </div>
                          <span className="text-xs font-semibold text-[#B85D59] shrink-0">
                            {isActive ? 'กำลังดู' : 'ไปที่สถานี'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Matched Places across all stations */}
              {searchMatchedPlaces.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-[#786964] mb-2.5 tabular-nums">
                    สถานที่ คาเฟ่ และโรงหนังที่ตรงกัน ({searchMatchedPlaces.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
                    {searchMatchedPlaces.slice(0, 24).map((place) => {
                      const stationMeta = MAP_STATION_HOTSPOTS.find(
                        (s) => s.code === place.stationCode
                      );
                      return (
                        <button
                          key={place.id}
                          type="button"
                          onClick={() => handlePickPlace(place)}
                          className="min-h-[76px] w-full text-left p-2.5 rounded-xl bg-white border border-[#EFE7DD] hover:border-[#D97A76] transition-colors cursor-pointer flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
                        >
                          <SearchPlaceThumb place={place} />
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-bold text-[#3A2E2B] truncate">
                              {place.name}
                            </div>
                            <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[#786964] truncate">
                              <span
                                className="px-1.5 py-0.2 rounded text-[10px] font-bold text-white tabular-nums shrink-0"
                                style={{
                                  backgroundColor: stationMeta?.lineColor || '#2D4F7C'
                                }}
                              >
                                {place.stationCode}
                              </span>
                              <span className="truncate">{place.stationName}</span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-0.5 shrink-0 tabular-nums">
                                <Footprints className="w-3 h-3 text-[#5E8063]" />
                                {place.walkMins} นาที
                              </span>
                            </div>
                            <div className="mt-0.5 text-[11px] text-[#786964] truncate tabular-nums">
                              ★ {place.rating.toFixed(1)} · {place.priceRange} · {place.badge}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* PANEL B: Full-Width Expanded Rail Station Directory (When Expanded & Not Searching) */}
      {isExpanded && !isSearching && (
        <div
          id="rail-directory-panel"
          className="w-full border-t border-[#F2EAE0] bg-[#FDFBF7] px-4 sm:px-6 lg:px-8 xl:px-10 py-5 space-y-5"
        >
          {/* Full-Width Rail Line Filter Bar + Major Cineplex Toggle */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
            <div
              className="flex items-center sm:flex-wrap gap-1.5 overflow-x-auto sm:overflow-visible no-scrollbar pb-1 sm:pb-0"
              role="group"
              aria-label="กรองตามสายรถไฟฟ้า"
            >
              <button
                type="button"
                onClick={() => handleSelectLine('all')}
                aria-pressed={lineFilter === 'all'}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76] ${
                  lineFilter === 'all'
                    ? 'bg-[#3A2E2B] text-white border-[#3A2E2B]'
                    : 'bg-white text-[#5C4E49] border-[#EFE7DD] hover:border-[#D9C7B6] hover:text-[#3A2E2B]'
                }`}
              >
                ทุกสาย ({MAP_STATION_HOTSPOTS.length})
              </button>

              {RAIL_LINE_FILTERS.map((line) => {
                const isSelected = lineFilter === line.id;
                const lineCount = MAP_STATION_HOTSPOTS.filter((s) => s.lineId === line.id).length;

                return (
                  <button
                    key={line.id}
                    type="button"
                    onClick={() => handleSelectLine(line.id)}
                    aria-pressed={isSelected}
                    className={`min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76] ${
                      isSelected
                        ? 'bg-[#3A2E2B] text-white border-[#3A2E2B]'
                        : 'bg-white text-[#5C4E49] border-[#EFE7DD] hover:border-[#D9C7B6] hover:text-[#3A2E2B]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-1 rounded-xs shrink-0"
                      style={{ backgroundColor: line.color }}
                      aria-hidden="true"
                    />
                    <span>{line.label}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        isSelected ? 'text-white/75' : 'text-[#9E8F89]'
                      }`}
                    >
                      {lineCount}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 self-start xl:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setShowMajor((prev) => !prev)}
                aria-expanded={isMajorExpanded}
                aria-controls="major-stations-panel"
                className={`min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A043] ${
                  isMajorExpanded
                    ? 'bg-[#FFF8E8] text-[#8C5B12] border-[#ECD6A2] hover:bg-[#FFF2D4]'
                    : 'bg-white text-[#5C4E49] border-[#EFE7DD] hover:border-[#D9A043] hover:text-[#8C5B12]'
                }`}
              >
                <span>
                  {isMajorExpanded
                    ? 'ซ่อนโรงหนัง Major'
                    : `แสดงโรงหนัง Major (${filteredMajorSpots.length})`}
                </span>
                {isMajorExpanded ? (
                  <ChevronUp className="w-4 h-4 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 shrink-0" />
                )}
              </button>

              <button
                type="button"
                onClick={() => onSetExpanded(false)}
                className="md:hidden min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#3A2E2B] text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>พับเก็บ</span>
                <ChevronUp className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Tier 1: Full Date Guide Stations */}
          {filteredFullSpots.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-[#786964] mb-2.5 tabular-nums">
                สถานีรีวิวครบ · คาเฟ่และจุดเดินเล่น ({filteredFullSpots.length})
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredFullSpots.map((spot) => {
                  const isActive = activeStation === spot.code;
                  const stData = stationsByCode[spot.code];
                  const cafeCount = stData?.cafes.length ?? 0;
                  const strollCount = stData?.strolls.length ?? 0;
                  const total = cafeCount + strollCount;

                  return (
                    <button
                      key={spot.code}
                      type="button"
                      onClick={() => handlePickStation(spot.code)}
                      aria-pressed={isActive}
                      className={`min-h-[72px] w-full text-left px-4 py-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76] ${
                        isActive
                          ? 'bg-[#FFF5F2] border-[#D97A76] ring-1 ring-[#D97A76]/20'
                          : 'bg-white border-[#EFE7DD] hover:border-[#D97A76]/60'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="px-2 py-0.5 rounded-md text-[11px] font-bold text-white tabular-nums shrink-0"
                            style={{ backgroundColor: spot.lineColor }}
                          >
                            {spot.code}
                          </span>
                          <span className="text-sm sm:text-base font-bold text-[#3A2E2B] truncate">
                            {spot.nameTh}
                          </span>
                        </div>
                        <div className="mt-1.5 text-xs text-[#786964] flex flex-wrap items-center gap-x-1.5 gap-y-0.5 tabular-nums">
                          <span>{spot.lineNameTh}</span>
                          <span aria-hidden="true">·</span>
                          <span>คาเฟ่ {cafeCount}</span>
                          <span aria-hidden="true">·</span>
                          <span>เดินเล่น {strollCount}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#3A2E2B]">รวม {total} แห่ง</span>
                        </div>
                      </div>

                      <span
                        className={`text-xs font-semibold shrink-0 whitespace-nowrap ${
                          isActive ? 'text-[#B85D59]' : 'text-[#8C7D77]'
                        }`}
                      >
                        {isActive ? 'กำลังดู' : 'เลือกสถานี'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tier 2: Toggleable Major Cineplex Rail-Connected Stations */}
          {filteredMajorSpots.length > 0 && (
            <div className="pt-4 border-t border-[#EFE7DD]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowMajor((prev) => !prev)}
                  aria-expanded={isMajorExpanded}
                  aria-controls="major-stations-panel"
                  className="min-h-[38px] inline-flex items-center gap-2 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A043] rounded-lg"
                >
                  <span className="text-xs sm:text-sm font-bold text-[#3A2E2B] group-hover:text-[#9A6211] transition-colors">
                    โรงหนัง Major ติดรถไฟฟ้า ({filteredMajorSpots.length} สาขา)
                  </span>
                  {!isMajorExpanded && activeMajorSpot && (
                    <span className="text-xs text-[#8C5B12] font-medium">
                      · กำลังดู {activeMajorSpot.code} {activeMajorSpot.nameTh}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowMajor((prev) => !prev)}
                  aria-expanded={isMajorExpanded}
                  aria-controls="major-stations-panel"
                  className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-[#8C5B12] hover:bg-[#FFF8E8] transition-colors cursor-pointer"
                >
                  <span>
                    {isMajorExpanded
                      ? 'ซ่อนหมวดโรงหนัง'
                      : `แสดงทั้ง ${filteredMajorSpots.length} สาขา`}
                  </span>
                  {isMajorExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {isMajorExpanded && (
                <div id="major-stations-panel" className="mt-3.5 space-y-4">
                  {groupedMajorByLine.map((group) => (
                    <div key={group.lineId} className="space-y-2">
                      {lineFilter === 'all' && (
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#5C4E49]">
                          <span
                            className="w-3.5 h-1 rounded-xs shrink-0"
                            style={{ backgroundColor: group.color }}
                            aria-hidden="true"
                          />
                          <span>{group.label}</span>
                          <span className="text-[#9E8F89] font-normal tabular-nums">
                            ({group.spots.length})
                          </span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5">
                        {group.spots.map((spot) => {
                          const isActive = activeStation === spot.code;
                          const stData = stationsByCode[spot.code];
                          const cafeCount = stData?.cafes.length ?? 0;
                          const strollCount = stData?.strolls.length ?? 0;
                          const totalCount = cafeCount + strollCount;
                          const localCount = stData
                            ? [...stData.cafes, ...stData.strolls].filter((p) =>
                                p.tags.includes('local')
                              ).length
                            : 0;
                          const formats = stData?.strolls[0]?.cinemaFormats || [];

                          return (
                            <button
                              key={spot.code}
                              type="button"
                              onClick={() => handlePickStation(spot.code)}
                              aria-pressed={isActive}
                              className={`min-h-[68px] w-full text-left px-3.5 py-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A043] ${
                                isActive
                                  ? 'bg-[#FFF9EC] border-[#D9A043] ring-1 ring-[#D9A043]/25'
                                  : 'bg-white border-[#EFE7DD] hover:border-[#D9A043]/70'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <span
                                    className="px-1.5 py-0.5 rounded-md text-[10px] font-bold text-white tabular-nums shrink-0"
                                    style={{ backgroundColor: spot.lineColor }}
                                  >
                                    {spot.code}
                                  </span>
                                  <span className="text-xs sm:text-sm font-bold text-[#3A2E2B] truncate">
                                    {spot.nameTh}
                                  </span>
                                </div>

                                {isActive && (
                                  <span className="text-[11px] font-semibold text-[#9A6211] shrink-0">
                                    กำลังดู
                                  </span>
                                )}
                              </div>

                              <div className="text-xs font-medium text-[#7D5315] truncate">
                                {spot.branchName}
                              </div>

                              <div className="text-[11px] text-[#786964] truncate tabular-nums">
                                {localCount > 0
                                  ? `ร้าน Local ${localCount} · รวม ${totalCount} แห่ง`
                                  : formats.slice(0, 3).join(' · ')}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Subtle Bottom Collapse Handle */}
          <div className="pt-2 border-t border-[#EFE7DD] flex justify-center">
            <button
              type="button"
              onClick={() => onSetExpanded(false)}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold text-[#786964] hover:text-[#3A2E2B] hover:bg-white border border-transparent hover:border-[#EFE7DD] transition-colors cursor-pointer"
            >
              <ChevronUp className="w-3.5 h-3.5" />
              <span>พับเก็บแถบเลือกสถานี</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
