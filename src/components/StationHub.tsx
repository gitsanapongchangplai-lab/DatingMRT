import { useEffect, useRef } from 'react';
import { LayoutGrid, Rows3 } from 'lucide-react';
import { MRT_BLUE_LINE_STATIONS } from '../data/mrtBlueLine';
import { READY_STATION_CODES, STATION_DATA } from '../data/stationRegistry';

interface StationHubProps {
  activeStation: string;
  showAllGrid: boolean;
  onToggleGrid: () => void;
  onSelectStation: (stationCode: string) => void;
}

export function StationHub({
  activeStation,
  showAllGrid,
  onToggleGrid,
  onSelectStation
}: StationHubProps) {
  const railRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (showAllGrid || !railRef.current) return;
    const activeChip = railRef.current.querySelector<HTMLButtonElement>('[data-current-station="true"]');
    if (activeChip) {
      const targetScroll =
        activeChip.offsetLeft - railRef.current.clientWidth / 2 + activeChip.clientWidth / 2;
      railRef.current.scrollTo({
        left: Math.max(0, targetScroll),
        behavior: 'smooth'
      });
    }
  }, [activeStation, showAllGrid]);

  const readyCount = READY_STATION_CODES.length;
  const totalStations = MRT_BLUE_LINE_STATIONS.length;

  return (
    <section
      id="station-hub"
      aria-label="เลือกสถานี MRT สายสีน้ำเงิน"
      className="mb-7 bg-white rounded-[24px] border border-[#EFE7DD] p-4 sm:p-5 shadow-[0_8px_24px_-16px_rgba(58,46,43,0.12)]"
    >
      {/* Top Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-9 h-9 rounded-xl bg-[#2D4F7C] text-white flex items-center justify-center text-xs font-bold shrink-0">
            BL
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
              <h2 className="text-sm sm:text-base font-bold text-[#3A2E2B]">
                MRT สายสีน้ำเงิน · เลือกสถานีออกเดท
              </h2>
              <span className="text-xs font-semibold text-[#B85D59] tabular-nums">
                พร้อมเที่ยวแล้ว {readyCount} / {totalStations} สถานี
              </span>
            </div>
            <p className="text-xs text-[#786964] mt-0.5">
              สถานีสีชมพูอมส้มมีรีวิว รูปจริง และแผนที่พร้อมใช้งานแล้ว · สถานีสีเทาอ่อนกำลังทยอยเก็บข้อมูล
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="hidden sm:flex items-center gap-3 text-xs text-[#786964]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#D97A76]" aria-hidden="true" />
              <span>มีข้อมูลแล้ว</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#CBD5E1]" aria-hidden="true" />
              <span>เร็วๆ นี้</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleGrid}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#FAF6F0] hover:bg-[#F3ECE2] border border-[#E9DFD3] text-[#3A2E2B] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
          >
            {showAllGrid ? (
              <Rows3 className="w-3.5 h-3.5 text-[#2D4F7C]" />
            ) : (
              <LayoutGrid className="w-3.5 h-3.5 text-[#2D4F7C]" />
            )}
            <span>{showAllGrid ? 'ย่อแถบสถานี' : `ดูครบทั้ง ${totalStations} สถานี`}</span>
          </button>
        </div>
      </div>

      {/* Quick Switch Row for Ready Stations */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-[#786964] mr-1">สลับสถานีด่วน:</span>
        {READY_STATION_CODES.map((code) => {
          const station = STATION_DATA[code];
          const totalPlaces = station.cafes.length + station.strolls.length;
          const isCurrent = activeStation === code;

          return (
            <button
              key={code}
              type="button"
              onClick={() => onSelectStation(code)}
              aria-pressed={isCurrent}
              className={`station-chip-ready ${isCurrent ? 'is-current' : ''} min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]`}
            >
              <span
                className={`px-1.5 py-0.5 rounded-md text-[11px] font-bold tabular-nums ${
                  isCurrent ? 'bg-white/20 text-white' : 'bg-[#D97A76] text-white'
                }`}
              >
                {code}
              </span>
              <span>MRT {station.nameTh}</span>
              <span
                className={`text-[11px] font-medium tabular-nums ${
                  isCurrent ? 'text-white/90' : 'text-[#B85D59]'
                }`}
              >
                ({totalPlaces} แห่ง)
              </span>
            </button>
          );
        })}
      </div>

      {/* All 38 Stations Rail or Grid */}
      <div className="mt-3.5 pt-3.5 border-t border-[#F4EDE4]">
        <div
          ref={railRef}
          className={
            showAllGrid
              ? 'grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2'
              : 'station-rail flex items-center gap-2 overflow-x-auto pb-2'
          }
        >
          {MRT_BLUE_LINE_STATIONS.map((station) => {
            const data = STATION_DATA[station.code];
            const hasData = Boolean(data);
            const isCurrent = activeStation === station.code;
            const totalPlaces = hasData ? data.cafes.length + data.strolls.length : 0;

            if (hasData) {
              return (
                <button
                  key={station.code}
                  type="button"
                  data-current-station={isCurrent ? 'true' : 'false'}
                  onClick={() => onSelectStation(station.code)}
                  aria-pressed={isCurrent}
                  className={`station-chip-ready ${isCurrent ? 'is-current' : ''} min-h-[40px] shrink-0 inline-flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]`}
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <span className="text-[10px] font-bold opacity-85 tabular-nums">{station.code}</span>
                    <span className="truncate">{station.nameTh}</span>
                  </span>
                  <span
                    className={`text-[11px] font-bold tabular-nums ${
                      isCurrent ? 'text-white/95' : 'text-[#B85D59]'
                    }`}
                  >
                    {totalPlaces}
                  </span>
                </button>
              );
            }

            return (
              <button
                key={station.code}
                type="button"
                onClick={() => onSelectStation(station.code)}
                title={`${station.code} ${station.nameTh} (${station.nameEn}) · กำลังเก็บข้อมูลเร็วๆ นี้`}
                className="station-chip-soon min-h-[40px] shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8390A2]"
              >
                <span className="text-[10px] font-semibold opacity-75 tabular-nums">{station.code}</span>
                <span className="truncate">{station.nameTh}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
