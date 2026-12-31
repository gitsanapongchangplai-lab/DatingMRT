import { useCallback, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  Coffee,
  HeartHandshake,
  Map as MapIcon,
  Search,
  Sparkles,
  TrainFront
} from 'lucide-react';
import { MRT_BLUE_LINE_STATIONS } from './data/mrtBlueLine';
import {
  buildDatePlanShareText,
  DEFAULT_STATION_CODE,
  getAllPlacesAcrossStations,
  getFilterOptionsForMode,
  getPlacesForStation,
  getStationData,
  STATION_DATA
} from './data/stationRegistry';
import { EnrichedPlaceItem, GuideMode, MapStyle, SortOption } from './types/dateGuide';
import { useDatePlan } from './hooks/useDatePlan';
import { Header } from './components/Header';
import { StationHub } from './components/StationHub';
import { InteractiveMap } from './components/InteractiveMap';
import { PlaceCard } from './components/PlaceCard';
import { PlaceDetailModal } from './components/PlaceDetailModal';
import { DatePlanModal } from './components/DatePlanModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { Toast } from './components/Toast';

export default function App() {
  const [activeStation, setActiveStation] = useState<string>(DEFAULT_STATION_CODE);
  const [showAllStationsGrid, setShowAllStationsGrid] = useState<boolean>(false);
  const [activeMode, setActiveMode] = useState<GuideMode>('both');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('walk');
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [detailPlaceId, setDetailPlaceId] = useState<string | null>(null);
  const [isPlannerOpen, setIsPlannerOpen] = useState<boolean>(false);
  const [mapStyle, setMapStyle] = useState<MapStyle>('street');
  const [flyRequestVersion, setFlyRequestVersion] = useState<number>(0);
  const [fitRequestVersion, setFitRequestVersion] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const allPlacesAcrossStations = useMemo(() => getAllPlacesAcrossStations(), []);

  const placeLookup = useMemo(() => {
    const map = new Map<string, EnrichedPlaceItem>();
    allPlacesAcrossStations.forEach((place) => map.set(place.id, place));
    return map;
  }, [allPlacesAcrossStations]);

  const {
    entries,
    favoriteIds,
    notesByPlaceId,
    toggleFavorite,
    removeItem,
    updateSlot,
    moveItem,
    updateNote,
    clearAll
  } = useDatePlan(placeLookup);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2700);
  }, []);

  const currentStation = useMemo(() => getStationData(activeStation), [activeStation]);

  const activeSourceList = useMemo(
    () => getPlacesForStation(activeStation, activeMode),
    [activeStation, activeMode]
  );

  const filterOptions = useMemo(
    () => getFilterOptionsForMode(activeMode, currentStation),
    [activeMode, currentStation]
  );

  const filteredPlaces = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matched = activeSourceList.filter((place) => {
      let matchesCategory = false;
      if (activeCategory === 'all') {
        matchesCategory = true;
      } else if (activeCategory === 'stroll-only') {
        matchesCategory = place.kind === 'stroll';
      } else if (activeCategory === 'cafe-only') {
        matchesCategory = place.kind === 'cafe';
      } else {
        matchesCategory = place.tags.includes(activeCategory);
      }

      if (!matchesCategory) return false;
      if (!q) return true;

      const searchableText = [
        place.name,
        place.thaiSubtitle,
        place.badge,
        place.shortReview,
        place.fullReview,
        place.cozyTip,
        ...place.signatureMenus.map((m) => m.name),
        ...place.amenities
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(q);
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'rating') {
        return b.rating - a.rating || a.walkMins - b.walkMins;
      }
      if (sortBy === 'price') {
        return a.minPrice - b.minPrice || a.walkMins - b.walkMins;
      }
      return a.walkMins - b.walkMins || a.walkMeters - b.walkMeters;
    });
  }, [activeSourceList, activeCategory, searchQuery, sortBy]);

  const selectedPlace = useMemo(() => {
    if (!selectedPlaceId) return null;
    const found = placeLookup.get(selectedPlaceId);
    if (!found || found.stationCode !== activeStation) return null;
    return found;
  }, [selectedPlaceId, placeLookup, activeStation]);

  const detailPlace = useMemo(() => {
    if (!detailPlaceId) return null;
    return placeLookup.get(detailPlaceId) || null;
  }, [detailPlaceId, placeLookup]);

  const handleSelectStation = useCallback(
    (stationCode: string) => {
      if (!STATION_DATA[stationCode]) {
        const meta = MRT_BLUE_LINE_STATIONS.find((s) => s.code === stationCode);
        const label = meta ? `${meta.code} ${meta.nameTh}` : stationCode;
        showToast(`สถานี ${label} กำลังเก็บข้อมูลเร็วๆ นี้ ♥ ตอนนี้เลือกเที่ยว พระราม 9 หรือ สีลม ได้เลย`);
        return;
      }

      if (stationCode === activeStation) return;

      setActiveStation(stationCode);
      setActiveCategory('all');
      setSearchQuery('');
      setSelectedPlaceId(null);
      setFitRequestVersion((v) => v + 1);

      const nextStation = STATION_DATA[stationCode];
      showToast(`สลับมาที่ ${nextStation.shortTitle} (${nextStation.code}) แล้ว ♥`);
    },
    [activeStation, showToast]
  );

  const handleChangeMode = useCallback((mode: GuideMode) => {
    setActiveMode(mode);
    setActiveCategory('all');
    setSelectedPlaceId(null);
    setFitRequestVersion((v) => v + 1);
  }, []);

  const handleChangeCategory = useCallback((categoryId: string) => {
    setActiveCategory(categoryId);
    setFitRequestVersion((v) => v + 1);
  }, []);

  const handleResetFilters = useCallback(() => {
    setActiveCategory('all');
    setSearchQuery('');
    setSortBy('walk');
    setSelectedPlaceId(null);
    setFitRequestVersion((v) => v + 1);
  }, []);

  const handleToggleFavorite = useCallback(
    (placeId: string) => {
      const place = placeLookup.get(placeId);
      if (!place) return;
      const wasAdded = toggleFavorite(placeId);
      showToast(
        wasAdded
          ? `เก็บ ${place.name} ไว้ในแพลนเดทแล้ว ♥`
          : `นำ ${place.name} ออกจากแพลนเดทแล้ว`
      );
    },
    [placeLookup, toggleFavorite, showToast]
  );

  const handleFocusOnMap = useCallback((placeId: string) => {
    setSelectedPlaceId(placeId);
    setFlyRequestVersion((v) => v + 1);
    const mapSection = document.getElementById('map-section');
    if (mapSection) {
      mapSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectFromPin = useCallback((placeId: string) => {
    setSelectedPlaceId(placeId);
    const cardEl = document.querySelector(`[data-place-card="${placeId}"]`);
    if (cardEl) {
      cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  const handleResetMapView = useCallback(() => {
    setSelectedPlaceId(null);
    setFitRequestVersion((v) => v + 1);
  }, []);

  const handleCopyDatePlan = useCallback(() => {
    const shareText = buildDatePlanShareText(entries, placeLookup);
    if (!shareText) return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(shareText)
        .then(() => showToast('คัดลอกลิสต์แพลนเดทเรียบร้อย ส่งให้แฟนได้เลย ♥'))
        .catch(() => {
          fallbackCopyText(shareText);
        });
    } else {
      fallbackCopyText(shareText);
    }

    function fallbackCopyText(text: string) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast('คัดลอกลิสต์แพลนเดทเรียบร้อย ส่งให้แฟนได้เลย ♥');
      } catch {
        showToast('ไม่สามารถคัดลอกอัตโนมัติได้ ลองเลือกข้อความดูนะ');
      }
      document.body.removeChild(textarea);
    }
  }, [entries, placeLookup, showToast]);

  const cafeCount = currentStation.cafes.length;
  const strollCount = currentStation.strolls.length;
  const totalCount = cafeCount + strollCount;
  const hasActiveFilter = activeCategory !== 'all' || searchQuery.trim() !== '';

  const modeNoun =
    activeMode === 'stroll'
      ? 'จุดเดินเล่นต่อ'
      : activeMode === 'cafe'
        ? 'คาเฟ่น่านั่ง'
        : 'คาเฟ่และจุดเดินเล่น';

  const mapStatusText = `แสดง ${filteredPlaces.length} ${modeNoun} · กดที่หมุดหรือการ์ดเพื่อดูเส้นทางจาก ${currentStation.shortTitle}`;

  return (
    <div id="top" className="min-h-screen flex flex-col">
      {/* Sticky Minimal 3-Zone Header */}
      <Header savedCount={entries.length} onOpenPlanner={() => setIsPlannerOpen(true)} />

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-7 pb-16">
        {/* 1. MRT Blue Line Station Hub (BL01 - BL38) */}
        <StationHub
          activeStation={activeStation}
          showAllGrid={showAllStationsGrid}
          onToggleGrid={() => setShowAllStationsGrid((prev) => !prev)}
          onSelectStation={handleSelectStation}
        />

        {/* 2. Cozy Editorial Hero & Mode Switcher */}
        <section className="mb-7">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B85D59] mb-2">
                <HeartHandshake className="w-4 h-4" />
                <span>Cozy Review Notebook · {currentStation.headerSubtitle}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#3A2E2B] leading-snug text-balance">
                คาเฟ่ & เดินเล่นรอบ{' '}
                <span className="text-[#D97A76]">{currentStation.shortTitle}</span>
              </h1>

              <p className="mt-2.5 text-sm sm:text-base text-[#786964] leading-relaxed">
                {currentStation.heroDescription}
              </p>
            </div>

            {/* Clean Legend Key */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#786964] pb-1">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#2D4F7C]" aria-hidden="true" />
                <span>เริ่มจาก {currentStation.shortTitle}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#D97A76]" aria-hidden="true" />
                <span>คาเฟ่ (1-{cafeCount})</span>
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#D9A043]" aria-hidden="true" />
                <span>เดินเล่นต่อ (★1-{strollCount})</span>
              </span>
            </div>
          </div>

          {/* 3 Mode Switcher Tabs */}
          <div
            className="mt-5 inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-[#EFE7DD] shadow-xs"
            role="tablist"
            aria-label="เลือกหมวดสถานที่"
          >
            {(
              [
                { id: 'stroll', label: 'เดินเล่นต่อ', count: strollCount, icon: Sparkles },
                { id: 'cafe', label: 'คาเฟ่น่านั่ง', count: cafeCount, icon: Coffee },
                { id: 'both', label: 'ดูรวมทั้งหมด', count: totalCount, icon: MapIcon }
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeMode === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleChangeMode(tab.id)}
                  className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76] ${
                    isActive
                      ? 'bg-[#3A2E2B] text-white shadow-sm'
                      : 'text-[#786964] hover:text-[#3A2E2B] hover:bg-[#F7F1E8]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                  <span
                    className={`text-xs font-bold tabular-nums ${
                      isActive ? 'text-[#F3B0AC]' : 'text-[#9E8F89]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. Interactive Embedded Leaflet Map */}
        <InteractiveMap
          station={currentStation}
          visiblePlaces={filteredPlaces}
          selectedPlace={selectedPlace}
          favoriteIds={favoriteIds}
          mapStyle={mapStyle}
          statusText={mapStatusText}
          flyRequestVersion={flyRequestVersion}
          fitRequestVersion={fitRequestVersion}
          onToggleMapStyle={() =>
            setMapStyle((prev) => (prev === 'street' ? 'minimal' : 'street'))
          }
          onResetView={handleResetMapView}
          onSelectFromPin={handleSelectFromPin}
          onClearSelection={() => setSelectedPlaceId(null)}
          onOpenDetail={(placeId) => setDetailPlaceId(placeId)}
        />

        {/* 4. Filter Bar, Search & Sort Controls */}
        <section id="place-list-section" className="mb-6 space-y-3">
          <div className="flex flex-col gap-3">
            {/* Tag Filter Buttons */}
            <div className="flex items-center sm:flex-wrap gap-2 overflow-x-auto sm:overflow-visible no-scrollbar pb-1 sm:pb-0">
              {filterOptions.map((opt) => {
                let count = 0;
                if (opt.id === 'all') count = activeSourceList.length;
                else if (opt.id === 'stroll-only')
                  count = activeSourceList.filter((p) => p.kind === 'stroll').length;
                else if (opt.id === 'cafe-only')
                  count = activeSourceList.filter((p) => p.kind === 'cafe').length;
                else count = activeSourceList.filter((p) => p.tags.includes(opt.id)).length;

                const isActive = activeCategory === opt.id;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleChangeCategory(opt.id)}
                    aria-pressed={isActive}
                    className={`filter-btn ${isActive ? 'is-active' : ''} min-h-[40px] shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]`}
                  >
                    <span>{opt.label}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        isActive ? 'text-white/80' : 'text-[#9E8F89]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search & Sort Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-[#9A8A84] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ค้นหาชื่อร้าน, เมนู, บอร์ดเกม, น้องแมว..."
                  aria-label="ค้นหาชื่อร้าน เมนู หรือย่าน"
                  className="min-h-[44px] w-full sm:w-80 pl-10 pr-4 py-2 rounded-full bg-white border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] placeholder-[#A4958F] focus:outline-none focus:border-[#D97A76] focus:ring-2 focus:ring-[#D97A76]/15 transition-colors"
                />
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="เรียงลำดับสถานที่"
                  className="min-h-[44px] w-full sm:w-auto appearance-none pl-4 pr-9 py-2 rounded-full bg-white border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] font-medium focus:outline-none focus:border-[#D97A76] focus:ring-2 focus:ring-[#D97A76]/15 cursor-pointer"
                >
                  <option value="walk">เรียงตาม: เดินใกล้ MRT สุด</option>
                  <option value="rating">เรียงตาม: คะแนนรีวิวสูงสุด</option>
                  <option value="price">เรียงตาม: ราคาเริ่มต้นเบาสุด</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#786964] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#786964] px-0.5 tabular-nums">
            <span>
              {filteredPlaces.length === activeSourceList.length
                ? `แสดงทั้งหมด ${filteredPlaces.length} ${modeNoun} รอบ ${currentStation.shortTitle}`
                : `พบ ${filteredPlaces.length} แห่งที่ตรงกับตัวกรอง`}
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-[#D97A76] hover:underline font-semibold cursor-pointer"
              >
                ล้างตัวกรองทั้งหมด
              </button>
            )}
          </div>
        </section>

        {/* 5. Place Review Cards Grid */}
        <section aria-label={`รายการสถานที่รอบ ${currentStation.shortTitle}`}>
          {filteredPlaces.length === 0 ? (
            <div className="py-16 px-4 text-center bg-white rounded-[24px] border border-[#EFE7DD]">
              <img
                src="/logo.png"
                alt="MRT Cozy Date Logo"
                className="w-14 h-14 mx-auto rounded-2xl shadow-xs mb-3 object-cover"
              />
              <h3 className="text-base font-semibold text-[#3A2E2B]">
                ยังหาไม่เจอในตัวกรองนี้เลย
              </h3>
              <p className="text-sm text-[#786964] mt-1">
                ลองเปลี่ยนคำค้นหา หรือกดดูสถานที่ทั้งหมดรอบ {currentStation.shortTitle} ดูนะ
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#3A2E2B] text-white text-xs font-semibold hover:bg-[#52423E] transition-colors cursor-pointer"
              >
                ดูสถานที่ทั้งหมด {activeSourceList.length} แห่ง
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredPlaces.map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  isSelected={selectedPlaceId === place.id}
                  isFavorite={favoriteIds.has(place.id)}
                  savedNote={notesByPlaceId.get(place.id)}
                  onToggleFavorite={handleToggleFavorite}
                  onOpenDetail={(placeId) => setDetailPlaceId(placeId)}
                  onFocusOnMap={handleFocusOnMap}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Cozy Minimal Footer */}
      <footer className="border-t border-[#EFE7DD] bg-white/75 py-6 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#786964]">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="MRT Cozy Date Logo"
              className="w-7 h-7 rounded-lg shadow-xs shrink-0 object-cover"
            />
            <p>MRT Cozy Date Guide · สมุดรีวิวเดทอบอุ่นรอบรถไฟฟ้า MRT สายสีน้ำเงิน</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <PWAInstallButton />
            <a
              href={currentStation.origin.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#D97A76] hover:underline font-semibold"
            >
              <TrainFront className="w-3.5 h-3.5" />
              <span>เปิดพิกัด {currentStation.shortTitle} บน Google Maps</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Detail Modal */}
      <PlaceDetailModal
        place={detailPlace}
        isFavorite={detailPlace ? favoriteIds.has(detailPlace.id) : false}
        savedNote={detailPlace ? notesByPlaceId.get(detailPlace.id) || '' : ''}
        onClose={() => setDetailPlaceId(null)}
        onToggleFavorite={handleToggleFavorite}
        onUpdateNote={updateNote}
      />

      {/* Cross-Station Date Plan Modal */}
      <DatePlanModal
        isOpen={isPlannerOpen}
        entries={entries}
        placeLookup={placeLookup}
        onClose={() => setIsPlannerOpen(false)}
        onUpdateSlot={updateSlot}
        onMoveItem={moveItem}
        onUpdateNote={updateNote}
        onRemoveItem={(placeId) => {
          const place = placeLookup.get(placeId);
          removeItem(placeId);
          if (place) showToast(`นำ ${place.name} ออกจากแพลนเดทแล้ว`);
        }}
        onClearAll={() => {
          clearAll();
          showToast('ล้างลิสต์แพลนเดททั้งหมดแล้ว');
        }}
        onCopyPlan={handleCopyDatePlan}
        onOpenDetail={(placeId) => setDetailPlaceId(placeId)}
      />

      {/* Toast Notification */}
      <Toast message={toastMessage} />
    </div>
  );
}
