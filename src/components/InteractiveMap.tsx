import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Compass, Layers, LocateFixed, Navigation, X } from 'lucide-react';
import { EnrichedPlaceItem, MapStyle, StationData } from '../types/dateGuide';
import { createFallbackSvgDataUri } from '../data/stationRegistry';

interface InteractiveMapProps {
  station: StationData;
  visiblePlaces: EnrichedPlaceItem[];
  selectedPlace: EnrichedPlaceItem | null;
  favoriteIds: Set<string>;
  mapStyle: MapStyle;
  statusText: string;
  flyRequestVersion: number;
  fitRequestVersion: number;
  onToggleMapStyle: () => void;
  onResetView: () => void;
  onSelectFromPin: (placeId: string) => void;
  onClearSelection: () => void;
  onOpenDetail: (placeId: string) => void;
}

function getTileUrl(style: MapStyle): string {
  if (style === 'minimal') {
    return 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}';
  }
  return 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function InteractiveMap({
  station,
  visiblePlaces,
  selectedPlace,
  favoriteIds,
  mapStyle,
  statusText,
  flyRequestVersion,
  fitRequestVersion,
  onToggleMapStyle,
  onResetView,
  onSelectFromPin,
  onClearSelection,
  onOpenDetail
}: InteractiveMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const markerMapRef = useRef<Map<string, L.Marker>>(new Map());

  const onSelectPinRef = useRef(onSelectFromPin);
  onSelectPinRef.current = onSelectFromPin;

  const onOpenDetailRef = useRef(onOpenDetail);
  onOpenDetailRef.current = onOpenDetail;

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [station.origin.lat, station.origin.lng],
      zoom: 16,
      zoomControl: true,
      scrollWheelZoom: false
    });

    tileLayerRef.current = L.tileLayer(getTileUrl(mapStyle), {
      maxZoom: 19,
      attribution: 'Tiles &copy; Esri'
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    routeLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    const containerEl = containerRef.current;
    const handlePopupClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const detailBtn = target?.closest<HTMLButtonElement>('[data-popup-detail]');
      if (detailBtn) {
        const placeId = detailBtn.getAttribute('data-popup-detail');
        if (placeId) onOpenDetailRef.current(placeId);
      }
    };
    containerEl.addEventListener('click', handlePopupClick);

    return () => {
      containerEl.removeEventListener('click', handlePopupClick);
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      markersLayerRef.current = null;
      routeLayerRef.current = null;
      markerMapRef.current.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update basemap tiles when style toggles
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    tileLayerRef.current = L.tileLayer(getTileUrl(mapStyle), {
      maxZoom: 19,
      attribution: 'Tiles &copy; Esri'
    }).addTo(map);
  }, [mapStyle]);

  // Render MRT origin marker + filtered place pins
  useEffect(() => {
    const markersLayer = markersLayerRef.current;
    if (!markersLayer) return;

    markersLayer.clearLayers();
    markerMapRef.current.clear();

    const originIcon = L.divIcon({
      className: 'custom-mrt-wrapper',
      html: `<div class="mrt-pin">${escapeHtml(station.code)}</div>`,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
      popupAnchor: [0, -20]
    });

    const mrtMarker = L.marker([station.origin.lat, station.origin.lng], {
      icon: originIcon,
      zIndexOffset: 1000
    }).addTo(markersLayer);

    mrtMarker.bindPopup(`
      <div class="p-3.5 bg-white">
        <div class="text-[11px] font-semibold tracking-wide text-[#2D4F7C]">จุดเริ่มต้นการเดิน</div>
        <div class="text-sm font-bold text-[#3A2E2B] mt-0.5">${escapeHtml(station.origin.name)}</div>
        <div class="text-xs text-[#786964] mt-1">${escapeHtml(station.origin.subtitle)}</div>
        <a href="${escapeHtml(station.origin.mapUrl)}" target="_blank" rel="noopener noreferrer"
           class="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#2D4F7C] hover:underline">
          เปิดพิกัดใน Google Maps &rarr;
        </a>
      </div>
    `);

    visiblePlaces.forEach((place) => {
      const isSelected = selectedPlace?.id === place.id;
      const isFav = favoriteIds.has(place.id);
      const pinClass = place.kind === 'stroll' ? 'stroll-pin' : 'cafe-pin';
      const pinSize = place.kind === 'stroll' ? 34 : 32;

      const icon = L.divIcon({
        className: 'custom-place-wrapper',
        html: `<div class="${pinClass} ${isSelected ? 'is-active' : ''} ${isFav ? 'is-fav' : ''}">${escapeHtml(String(place.pinNumber))}</div>`,
        iconSize: [pinSize, pinSize],
        iconAnchor: [pinSize / 2, pinSize / 2],
        popupAnchor: [0, -18]
      });

      const marker = L.marker([place.lat, place.lng], {
        icon,
        zIndexOffset: isSelected ? 900 : 500
      }).addTo(markersLayer);

      const fallbackUri = createFallbackSvgDataUri(place.name, place.kind);

      marker.bindPopup(`
        <div class="bg-white overflow-hidden">
          <img src="${escapeHtml(place.photo)}" alt="${escapeHtml(place.name)}" referrerpolicy="no-referrer"
               onerror="this.onerror=null;this.src='${fallbackUri}';"
               class="w-full h-28 object-cover bg-[#F5EFE6]" />
          <div class="p-3">
            <div class="flex items-center justify-between gap-1 text-[11px] text-[#786964] tabular-nums">
              <span>เดิน ${place.walkMins} นาที (${place.walkMeters} ม.)</span>
              <span class="font-semibold text-[#C98B32]">★ ${place.rating.toFixed(1)}</span>
            </div>
            <div class="text-sm font-bold text-[#3A2E2B] mt-0.5 leading-snug">${escapeHtml(place.name)}</div>
            <div class="text-xs text-[#786964] mt-1">${escapeHtml(place.priceRange)}</div>
            <div class="mt-2.5 flex items-center gap-1.5">
              <button type="button" data-popup-detail="${escapeHtml(place.id)}"
                class="flex-1 px-2.5 py-2 rounded-lg bg-[#FFF0ED] text-[#B85D59] text-xs font-semibold hover:bg-[#FFE3DD] transition cursor-pointer">
                ดูรีวิว & เมนู
              </button>
              <a href="${escapeHtml(place.mapUrl)}" target="_blank" rel="noopener noreferrer"
                class="px-2.5 py-2 rounded-lg bg-[#3A2E2B] text-white text-xs font-medium hover:bg-[#52423E] transition">
                Maps
              </a>
            </div>
          </div>
        </div>
      `);

      marker.on('click', () => {
        onSelectPinRef.current(place.id);
      });

      markerMapRef.current.set(place.id, marker);
    });
  }, [station, visiblePlaces, selectedPlace?.id, favoriteIds]);

  // Draw dashed walking route line for selected place
  useEffect(() => {
    const routeLayer = routeLayerRef.current;
    if (!routeLayer) return;

    routeLayer.clearLayers();
    if (!selectedPlace) return;

    L.polyline(
      [
        [station.origin.lat, station.origin.lng],
        [selectedPlace.lat, selectedPlace.lng]
      ],
      {
        color: selectedPlace.kind === 'stroll' ? '#D9A043' : '#D97A76',
        weight: 3,
        opacity: 0.88,
        dashArray: '6, 8'
      }
    ).addTo(routeLayer);
  }, [station.origin.lat, station.origin.lng, selectedPlace]);

  // Fit bounds when station / mode / filter / reset triggers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const points: [number, number][] = [
      [station.origin.lat, station.origin.lng],
      ...visiblePlaces.map((p): [number, number] => [p.lat, p.lng])
    ];
    const bounds = L.latLngBounds(points);
    map.fitBounds(bounds, { padding: [44, 44], maxZoom: 16 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [station.code, fitRequestVersion]);

  // Fly to selected pin when requested from card
  useEffect(() => {
    if (flyRequestVersion === 0 || !selectedPlace || !mapRef.current) return;

    mapRef.current.flyTo([selectedPlace.lat, selectedPlace.lng], 17, { duration: 0.65 });
    const marker = markerMapRef.current.get(selectedPlace.id);
    if (marker) {
      const timer = window.setTimeout(() => {
        marker.openPopup();
      }, 360);
      return () => window.clearTimeout(timer);
    }
  }, [flyRequestVersion, selectedPlace]);

  return (
    <section id="map-section" className="mb-8">
      <div className="bg-white rounded-[26px] border border-[#EFE7DD] shadow-[0_10px_30px_-15px_rgba(58,46,43,0.1)] overflow-hidden">
        {/* Map Control Bar */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-[#F3ECE4] flex flex-wrap items-center justify-between gap-2.5 bg-[#FFFEFC]">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#3A2E2B] font-medium min-w-0">
            <Compass className="w-4 h-4 text-[#D97A76] shrink-0" />
            <span className="truncate">{statusText}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleMapStyle}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-[#F7F1E8] hover:bg-[#EFE6DA] text-[#3A2E2B] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{mapStyle === 'street' ? 'โหมดแผนที่มินิมอล' : 'โหมดแผนที่ถนนละเอียด'}</span>
            </button>
            <button
              type="button"
              onClick={onResetView}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-white border border-[#E7DDD1] hover:border-[#D97A76] text-[#3A2E2B] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
            >
              <LocateFixed className="w-3.5 h-3.5 text-[#D97A76]" />
              <span>รีเซ็ตมุมมอง</span>
            </button>
          </div>
        </div>

        {/* Map Canvas */}
        <div className="relative">
          <div ref={containerRef} className="w-full h-[360px] sm:h-[430px] z-10" />

          {/* Floating Selected Place Mini-Bar */}
          {selectedPlace && (
            <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-lg z-[400] bg-white/95 backdrop-blur-md border border-[#EFE7DD] rounded-2xl p-3.5 shadow-lg">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#3A2E2B] truncate">
                    {selectedPlace.pinNumber}. {selectedPlace.name}
                  </p>
                  <p className="text-xs text-[#786964] mt-0.5 tabular-nums">
                    เดินจาก {station.shortTitle} ~{selectedPlace.walkMins} นาที ({selectedPlace.walkMeters} ม.) · {selectedPlace.priceRange}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenDetail(selectedPlace.id)}
                    className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FFF0ED] hover:bg-[#FFE3DD] text-[#B85D59] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    รีวิว
                  </button>
                  <a
                    href={selectedPlace.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[38px] inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#D97A76] hover:bg-[#C26460] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Google Maps</span>
                  </a>
                  <button
                    type="button"
                    onClick={onClearSelection}
                    aria-label="ปิดแถบสรุปร้าน"
                    className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-xl text-[#786964] hover:bg-[#F7F1E8] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
