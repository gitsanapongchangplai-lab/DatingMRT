import { useCallback, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  Coffee,
  LayoutGrid,
  PlusCircle,
  Search,
  Sparkles,
  TrainFront
} from 'lucide-react';
import {
  buildDatePlanShareText,
  DEFAULT_STATION_CODE,
  getFilterOptionsForMode,
  STATION_DATA
} from './data/stationRegistry';
import {
  CommunityPlaceInput,
  EnrichedPlaceItem,
  GuideMode,
  PlaceItem,
  SortOption,
  StationData
} from './types/dateGuide';
import { useFirebase } from './components/FirebaseProvider';
import { useCommunityCatalog } from './hooks/useCommunityCatalog';
import { useDatePlan } from './hooks/useDatePlan';
import { Header } from './components/Header';
import { RailStationDirectory } from './components/RailStationDirectory';
import { PlaceCard } from './components/PlaceCard';
import { PlaceDetailModal } from './components/PlaceDetailModal';
import { DatePlanModal } from './components/DatePlanModal';
import { AddPlaceModal } from './components/AddPlaceModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { Toast } from './components/Toast';

export default function App() {
  const { signInWithGoogle, signOutUser } = useFirebase();
  const {
    communityPlaces,
    photoOverrides,
    addCommunityPlace,
    deleteCommunityPlace,
    savePhotoOverride,
    resetPhotoOverride
  } = useCommunityCatalog();

  const [activeStation, setActiveStation] = useState<string>(DEFAULT_STATION_CODE);
  const [activeMode, setActiveMode] = useState<GuideMode>('both');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('walk');
  const [isStationPickerOpen, setIsStationPickerOpen] = useState<boolean>(false);
  const [detailPlaceId, setDetailPlaceId] = useState<string | null>(null);
  const [isPlannerOpen, setIsPlannerOpen] = useState<boolean>(false);
  const [isAddPlaceOpen, setIsAddPlaceOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  // Merge bundled station data with Firestore community places & live real photo URL overrides
  const mergedStations = useMemo<Record<string, StationData>>(() => {
    const applyOverride = (place: PlaceItem): PlaceItem => {
      const override = photoOverrides.get(place.id);
      if (!override) return place;
      return {
        ...place,
        defaultPhoto: place.defaultPhoto || place.photo,
        photo: override.photoUrl,
        photoUpdatedBy: override.updatedBy,
        photoUpdatedByName: override.updatedByName
      };
    };

    const result: Record<string, StationData> = {};
    Object.entries(STATION_DATA).forEach(([code, station]) => {
      const baseCafes = station.cafes.map(applyOverride);
      const baseStrolls = station.strolls.map(applyOverride);

      const stationCommunity = communityPlaces.filter((p) => p.stationCode === code);
      const extraCafes = stationCommunity
        .filter((p) => p.kind === 'cafe')
        .map((p, idx) =>
          applyOverride({
            ...p,
            pinNumber: baseCafes.length + idx + 1
          })
        );
      const extraStrolls = stationCommunity
        .filter((p) => p.kind === 'stroll')
        .map((p, idx) =>
          applyOverride({
            ...p,
            pinNumber: `★${baseStrolls.length + idx + 1}`
          })
        );

      result[code] = {
        ...station,
        cafes: [...baseCafes, ...extraCafes],
        strolls: [...baseStrolls, ...extraStrolls]
      };
    });
    return result;
  }, [communityPlaces, photoOverrides]);

  const allPlacesAcrossStations = useMemo<EnrichedPlaceItem[]>(() => {
    return Object.values(mergedStations).flatMap((station) => [
      ...station.cafes.map((item) => ({
        ...item,
        stationCode: station.code,
        stationName: station.shortTitle,
        stationOrigin: station.origin
      })),
      ...station.strolls.map((item) => ({
        ...item,
        stationCode: station.code,
        stationName: station.shortTitle,
        stationOrigin: station.origin
      }))
    ]);
  }, [mergedStations]);

  const placeLookup = useMemo(() => {
    const map = new Map<string, EnrichedPlaceItem>();
    allPlacesAcrossStations.forEach((place) => map.set(place.id, place));
    return map;
  }, [allPlacesAcrossStations]);

  const {
    entries,
    favoriteIds,
    notesByPlaceId,
    isCloudSynced,
    toggleFavorite,
    removeItem,
    updateSlot,
    moveItem,
    updateNote,
    clearAll
  } = useDatePlan(placeLookup);

  const currentStation = useMemo(
    () => mergedStations[activeStation] || mergedStations[DEFAULT_STATION_CODE],
    [mergedStations, activeStation]
  );

  const activeSourceList = useMemo<EnrichedPlaceItem[]>(() => {
    const cafes = currentStation.cafes.map((item) => ({
      ...item,
      stationCode: currentStation.code,
      stationName: currentStation.shortTitle,
      stationOrigin: currentStation.origin
    }));
    const strolls = currentStation.strolls.map((item) => ({
      ...item,
      stationCode: currentStation.code,
      stationName: currentStation.shortTitle,
      stationOrigin: currentStation.origin
    }));

    if (activeMode === 'cafe') return cafes;
    if (activeMode === 'stroll') return strolls;
    return [...cafes, ...strolls];
  }, [currentStation, activeMode]);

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

  const detailPlace = useMemo(() => {
    if (!detailPlaceId) return null;
    return placeLookup.get(detailPlaceId) || null;
  }, [detailPlaceId, placeLookup]);

  const handleSignIn = useCallback(async () => {
    const signedUser = await signInWithGoogle();
    if (signedUser) {
      const name = signedUser.displayName?.split(' ')[0] || 'สมาชิก';
      showToast(`ยินดีต้อนรับ ${name} · แพลนเดทซิงก์กับ Firebase แล้ว ♥`);
    }
  }, [signInWithGoogle, showToast]);

  const handleSignOut = useCallback(async () => {
    await signOutUser();
    showToast('ออกจากระบบเรียบร้อยแล้ว');
  }, [signOutUser, showToast]);

  const handleAddCommunityPlace = useCallback(
    async (input: CommunityPlaceInput) => {
      await addCommunityPlace(input);
      if (input.stationCode !== activeStation) {
        setActiveStation(input.stationCode);
      }
      setActiveMode('both');
      setActiveCategory('all');
      showToast(`เพิ่ม "${input.name}" พร้อมรูปถ่ายจริงลงฐานข้อมูลแล้ว ♥`);
    },
    [addCommunityPlace, activeStation, showToast]
  );

  const handleSavePhotoUrl = useCallback(
    async (placeId: string, photoUrl: string) => {
      await savePhotoOverride(placeId, photoUrl);
      showToast('อัปเดตรูปถ่ายจริงลงฐานข้อมูล Firebase เรียบร้อย ♥');
    },
    [savePhotoOverride, showToast]
  );

  const handleResetPhotoUrl = useCallback(
    async (placeId: string) => {
      await resetPhotoOverride(placeId);
      showToast('รีเซ็ตกลับไปใช้รูปเริ่มต้นเรียบร้อย');
    },
    [resetPhotoOverride, showToast]
  );

  const handleDeleteCommunityPlace = useCallback(
    async (placeId: string) => {
      await deleteCommunityPlace(placeId);
      showToast('ลบสถานที่ออกจากฐานข้อมูลเรียบร้อย');
    },
    [deleteCommunityPlace, showToast]
  );

  const handleSelectStation = useCallback(
    (stationCode: string) => {
      const nextStation = mergedStations[stationCode];
      if (!nextStation) {
        showToast(`สถานี ${stationCode} กำลังเก็บข้อมูลเร็วๆ นี้ ♥`);
        return;
      }

      if (stationCode === activeStation) return;

      setActiveStation(stationCode);
      setActiveCategory('all');
      setSearchQuery('');

      if (nextStation.cafes.length === 0) {
        setActiveMode('stroll');
      } else if (activeMode === 'stroll' && mergedStations[activeStation]?.cafes.length === 0) {
        setActiveMode('both');
      }

      showToast(`สลับมาที่ ${nextStation.shortTitle} (${nextStation.code}) แล้ว`);
    },
    [activeStation, activeMode, mergedStations, showToast]
  );

  const handleSelectPlaceFromSearch = useCallback(
    (place: EnrichedPlaceItem) => {
      const targetStation = mergedStations[place.stationCode];
      if (targetStation) {
        setActiveStation(place.stationCode);
        setActiveCategory('all');
        setSearchQuery('');
        setActiveMode(targetStation.cafes.length === 0 ? 'stroll' : 'both');
      }
      setDetailPlaceId(place.id);
    },
    [mergedStations]
  );

  const handleOpenStationPicker = useCallback(() => {
    setIsStationPickerOpen(true);
    const hubEl = document.getElementById('station-hub');
    if (hubEl) {
      hubEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleChangeMode = useCallback((mode: GuideMode) => {
    setActiveMode(mode);
    setActiveCategory('all');
  }, []);

  const handleChangeCategory = useCallback((categoryId: string) => {
    setActiveCategory(categoryId);
  }, []);

  const handleResetFilters = useCallback(() => {
    setActiveCategory('all');
    setSearchQuery('');
    setSortBy('walk');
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

  return (
    <div id="top" className="min-h-screen flex flex-col">
      {/* Sticky Full-Width 3-Zone Header */}
      <Header
        savedCount={entries.length}
        onOpenPlanner={() => setIsPlannerOpen(true)}
        onOpenStationPicker={handleOpenStationPicker}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
      />

      {/* 1. Full-Width Edge-to-Edge Collapsible Rail Station Bar & Omni-Search */}
      <RailStationDirectory
        activeStation={activeStation}
        stationsByCode={mergedStations}
        allPlaces={allPlacesAcrossStations}
        isExpanded={isStationPickerOpen}
        onToggleExpanded={() => setIsStationPickerOpen((prev) => !prev)}
        onSetExpanded={setIsStationPickerOpen}
        onSelectStation={handleSelectStation}
        onSelectPlace={handleSelectPlaceFromSearch}
      />

      {/* Main Content (Full-Width Responsive Canvas) */}
      <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 xl:px-10 pt-6 pb-16">
        {/* 2. Cozy Editorial Hero & Mode Switcher */}
        <section id="station-guide-hero" className="mb-7 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-[#B85D59] mb-2">
                {currentStation.lineNameTh || 'รถไฟฟ้ากรุงเทพฯ'} · {currentStation.headerSubtitle}
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#3A2E2B] leading-snug text-balance">
                {cafeCount === 0 ? 'โรงหนัง Major รอบ ' : 'คาเฟ่ & เดินเล่นรอบ '}
                <span className="text-[#D97A76]">{currentStation.shortTitle}</span>
              </h1>

              <p className="mt-2.5 text-sm sm:text-base text-[#786964] leading-relaxed">
                {currentStation.heroDescription}
              </p>
            </div>

            {/* Add New Place CTA */}
            <div className="flex flex-col sm:items-end gap-2 pb-1">
              <button
                type="button"
                onClick={() => setIsAddPlaceOpen(true)}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#D97A76] hover:bg-[#C26460] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap self-start sm:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
              >
                <PlusCircle className="w-4 h-4 shrink-0" />
                <span>เพิ่มสถานที่ใหม่</span>
              </button>
            </div>
          </div>

          {/* Mode Switcher Tabs (full 3 tabs when station has both cafes and strolls/cinemas) */}
          {cafeCount > 0 && (
            <div
              className="mt-5 inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-[#EFE7DD] shadow-xs"
              role="tablist"
              aria-label="เลือกหมวดสถานที่"
            >
              {(
                [
                  { id: 'stroll', label: 'เดินเล่นต่อ', count: strollCount, icon: Sparkles },
                  { id: 'cafe', label: 'คาเฟ่น่านั่ง', count: cafeCount, icon: Coffee },
                  { id: 'both', label: 'ดูรวมทั้งหมด', count: totalCount, icon: LayoutGrid }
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
          )}
        </section>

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
                  <option value="walk">เรียงตาม: เดินใกล้สถานีสุด</option>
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
                alt="BKK Rail Cozy Date Logo"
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredPlaces.map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  isFavorite={favoriteIds.has(place.id)}
                  savedNote={notesByPlaceId.get(place.id)}
                  onToggleFavorite={handleToggleFavorite}
                  onOpenDetail={(placeId) => setDetailPlaceId(placeId)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Cozy Minimal Full-Width Footer */}
      <footer className="border-t border-[#EFE7DD] bg-white/75 py-6 mt-auto">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#786964]">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="BKK Rail Cozy Date Logo"
              className="w-7 h-7 rounded-lg shadow-xs shrink-0 object-cover"
            />
            <p>BKK Rail Cozy Date · สมุดรีวิวเดทอบอุ่นรอบรถไฟฟ้ากรุงเทพฯ ทุกสาย</p>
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

      {/* Detail Modal (includes real photo URL editor) */}
      <PlaceDetailModal
        place={detailPlace}
        isFavorite={detailPlace ? favoriteIds.has(detailPlace.id) : false}
        savedNote={detailPlace ? notesByPlaceId.get(detailPlace.id) || '' : ''}
        hasCustomPhoto={detailPlace ? photoOverrides.has(detailPlace.id) : false}
        onClose={() => setDetailPlaceId(null)}
        onToggleFavorite={handleToggleFavorite}
        onUpdateNote={updateNote}
        onSignIn={handleSignIn}
        onSavePhotoUrl={handleSavePhotoUrl}
        onResetPhotoUrl={handleResetPhotoUrl}
        onDeleteCommunityPlace={handleDeleteCommunityPlace}
      />

      {/* Cross-Station Synced Date Plan Modal */}
      <DatePlanModal
        isOpen={isPlannerOpen}
        entries={entries}
        placeLookup={placeLookup}
        isCloudSynced={isCloudSynced}
        onSignIn={handleSignIn}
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

      {/* Add Community Place Modal */}
      <AddPlaceModal
        isOpen={isAddPlaceOpen}
        defaultStationCode={activeStation}
        onClose={() => setIsAddPlaceOpen(false)}
        onSignIn={handleSignIn}
        onSubmitPlace={handleAddCommunityPlace}
      />

      {/* Toast Notification */}
      <Toast message={toastMessage} />
    </div>
  );
}
