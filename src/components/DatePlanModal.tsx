import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Clock,
  Copy,
  ExternalLink,
  NotebookPen,
  Trash2,
  Wallet,
  X
} from 'lucide-react';
import { DateTimeSlot, EnrichedPlaceItem, SavedDatePlanItem } from '../types/dateGuide';
import {
  calculateDatePlanBudget,
  createFallbackSvgDataUri,
  TIME_SLOT_META,
  TIME_SLOT_ORDER
} from '../data/stationRegistry';

interface DatePlanModalProps {
  isOpen: boolean;
  entries: SavedDatePlanItem[];
  placeLookup: Map<string, EnrichedPlaceItem>;
  isCloudSynced: boolean;
  onSignIn: () => void;
  onClose: () => void;
  onUpdateSlot: (placeId: string, slot: DateTimeSlot) => void;
  onMoveItem: (placeId: string, direction: 'up' | 'down') => void;
  onUpdateNote: (placeId: string, note: string) => void;
  onRemoveItem: (placeId: string) => void;
  onClearAll: () => void;
  onCopyPlan: () => void;
  onOpenDetail: (placeId: string) => void;
}

function PlannerThumbnail({ place }: { place: EnrichedPlaceItem }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [place.photo]);

  const src = failed ? createFallbackSvgDataUri(place.name, place.kind) : place.photo;

  return (
    <img
      src={src}
      alt={place.name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#F5EFE6]"
    />
  );
}

export function DatePlanModal({
  isOpen,
  entries,
  placeLookup,
  isCloudSynced,
  onSignIn,
  onClose,
  onUpdateSlot,
  onMoveItem,
  onUpdateNote,
  onRemoveItem,
  onClearAll,
  onCopyPlan,
  onOpenDetail
}: DatePlanModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validPairs = entries
    .map((entry) => ({ entry, place: placeLookup.get(entry.placeId) }))
    .filter((pair): pair is { entry: SavedDatePlanItem; place: EnrichedPlaceItem } =>
      Boolean(pair.place)
    );

  const budget = calculateDatePlanBudget(validPairs.map((pair) => pair.place));
  const stationNames = Array.from(new Set(validPairs.map((pair) => pair.place.stationName)));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="date-plan-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-[#2A201D]/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="bg-[#FDFBF7] w-full sm:max-w-2xl max-h-[88vh] flex flex-col rounded-t-[28px] sm:rounded-[28px] border border-[#EFE7DD] shadow-2xl overflow-hidden">
        {/* Mobile grab affordance */}
        <div className="sm:hidden pt-2.5 bg-white flex justify-center">
          <span className="w-10 h-1.5 rounded-full bg-[#E6DDD2]" aria-hidden="true" />
        </div>

        {/* Header */}
        <div className="px-5 py-4 bg-white border-b border-[#EFE7DD] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/logo.png"
              alt="BKK Rail Cozy Date Logo"
              className="w-9 h-9 rounded-xl shadow-xs shrink-0 object-cover"
            />
            <div className="min-w-0">
              <h2 id="date-plan-modal-title" className="text-base sm:text-lg font-bold text-[#3A2E2B] truncate">
                สมุดแพลนเดทที่อยากชวนแฟนไป
              </h2>
              <p className="text-xs text-[#786964] truncate">
                {isCloudSynced ? (
                  'ซิงก์ข้ามอุปกรณ์อัตโนมัติผ่านบัญชี Google ของคุณ'
                ) : (
                  <>
                    บันทึกไว้ในเครื่องนี้ ·{' '}
                    <button
                      type="button"
                      onClick={onSignIn}
                      className="text-[#D97A76] hover:underline font-semibold cursor-pointer"
                    >
                      เข้าสู่ระบบ Google เพื่อซิงก์ข้ามเครื่อง
                    </button>
                  </>
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างแพลนเดท"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full text-[#786964] hover:bg-[#F7F1E8] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-5">
          {validPairs.length === 0 ? (
            <div className="py-12 text-center">
              <img
                src="/logo.png"
                alt="BKK Rail Cozy Date Logo"
                className="w-14 h-14 mx-auto rounded-2xl shadow-xs mb-3 object-cover"
              />
              <p className="text-sm font-semibold text-[#3A2E2B]">ยังไม่ได้กดหัวใจร้านไหนเลย</p>
              <p className="text-xs text-[#786964] mt-1 max-w-xs mx-auto leading-relaxed">
                กดปุ่มหัวใจมุมขวาบนของการ์ดร้านที่อยากไป แล้วกลับมาจัดตารางเดท เช้า-บ่าย-เย็น พร้อมคัดลอกส่งให้แฟนได้เลย
              </p>
            </div>
          ) : (
            <>
              {/* Trip & Budget Summary Card */}
              <div className="p-4 rounded-2xl bg-white border border-[#EFE7DD] grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-0.5">
                  <div className="text-[11px] font-medium text-[#786964]">สถานที่ในทริป</div>
                  <div className="text-base font-bold text-[#3A2E2B] tabular-nums">
                    {validPairs.length} แห่ง
                  </div>
                  <div className="text-[11px] text-[#786964] truncate">
                    {stationNames.join(' · ')}
                  </div>
                </div>

                <div className="space-y-0.5 sm:border-l sm:border-[#F3ECE4] sm:pl-3">
                  <div className="text-[11px] font-medium text-[#786964] flex items-center gap-1">
                    <Wallet className="w-3.5 h-3.5 text-[#5E8063]" />
                    <span>งบประมาณเริ่มต้นรวม</span>
                  </div>
                  <div className="text-base font-bold text-[#5E8063] tabular-nums">
                    {budget.totalMinPerPerson > 0
                      ? `~${budget.totalMinPerPerson.toLocaleString()}฿ / คน`
                      : 'เข้าฟรีทุกจุด!'}
                  </div>
                  <div className="text-[11px] text-[#786964] tabular-nums">
                    {budget.totalMinPerPerson > 0
                      ? `สำหรับ 2 คน ~${budget.totalMinForTwo.toLocaleString()}฿ (เข้าฟรี ${budget.freeCount} แห่ง)`
                      : `รวม ${budget.freeCount} จุดเดินเล่นฟรี`}
                  </div>
                </div>

                <div className="space-y-0.5 sm:border-l sm:border-[#F3ECE4] sm:pl-3">
                  <div className="text-[11px] font-medium text-[#786964] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#D97A76]" />
                    <span>เวลาเดินรวมจาก MRT</span>
                  </div>
                  <div className="text-base font-bold text-[#3A2E2B] tabular-nums">
                    ~{budget.totalWalkMins} นาที
                  </div>
                  <div className="text-[11px] text-[#786964]">
                    ปรับลำดับขึ้น-ลงในแต่ละช่วงได้
                  </div>
                </div>
              </div>

              {/* Chronological Time-Slot Sections */}
              {TIME_SLOT_ORDER.map((slot) => {
                const slotItems = validPairs
                  .filter((item) => item.entry.timeSlot === slot)
                  .sort((a, b) => a.entry.order - b.entry.order);

                if (slotItems.length === 0) return null;

                const meta = TIME_SLOT_META[slot];

                return (
                  <div key={slot} className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 px-0.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-lg text-xs font-bold border ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                        <span className="text-xs text-[#786964] tabular-nums">{meta.range}</span>
                      </div>
                      <span className="text-xs text-[#786964] font-medium tabular-nums">
                        {slotItems.length} แห่ง
                      </span>
                    </div>

                    <div className="space-y-3">
                      {slotItems.map(({ entry, place }, index) => (
                        <div
                          key={place.id}
                          className="p-3.5 rounded-2xl bg-white border border-[#EFE7DD] space-y-3"
                        >
                          <div className="flex items-start gap-3">
                            <PlannerThumbnail place={place} />

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#786964]">
                                <span className="font-semibold text-[#2D4F7C]">
                                  {place.stationCode} {place.stationName}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">เดิน {place.walkMins} นาที</span>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#5E8063] font-semibold tabular-nums">
                                  {place.priceRange}
                                </span>
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onOpenDetail(place.id);
                                }}
                                className="text-left text-sm font-bold text-[#3A2E2B] hover:text-[#D97A76] transition-colors mt-0.5 line-clamp-1 cursor-pointer"
                              >
                                {place.name}
                              </button>

                              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                                <a
                                  href={place.mapUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-semibold text-[#D97A76] hover:underline"
                                >
                                  <span>เปิด Google Maps</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              </div>
                            </div>

                            {/* Reorder & Remove Actions */}
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                disabled={index === 0}
                                onClick={() => onMoveItem(place.id, 'up')}
                                aria-label={`เลื่อน ${place.name} ขึ้น`}
                                className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-[#EFE7DD] text-[#786964] hover:text-[#3A2E2B] hover:bg-[#FAF6F0] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={index === slotItems.length - 1}
                                onClick={() => onMoveItem(place.id, 'down')}
                                aria-label={`เลื่อน ${place.name} ลง`}
                                className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-[#EFE7DD] text-[#786964] hover:text-[#3A2E2B] hover:bg-[#FAF6F0] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(place.id)}
                                aria-label={`ลบ ${place.name} ออกจากแพลนเดท`}
                                className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-[#9A8A84] hover:text-[#C26460] hover:bg-[#FFF0ED] transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Time Slot Switcher */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[11px] font-medium text-[#786964] mr-1">ช่วงเวลา:</span>
                            {TIME_SLOT_ORDER.map((candidateSlot) => {
                              const isCurrent = entry.timeSlot === candidateSlot;
                              return (
                                <button
                                  key={candidateSlot}
                                  type="button"
                                  onClick={() => onUpdateSlot(place.id, candidateSlot)}
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                    isCurrent
                                      ? 'bg-[#3A2E2B] text-white'
                                      : 'bg-[#FAF6F0] text-[#786964] hover:text-[#3A2E2B] hover:bg-[#F2EAE0]'
                                  }`}
                                >
                                  {TIME_SLOT_META[candidateSlot].shortLabel}
                                </button>
                              );
                            })}
                          </div>

                          {/* Couple's Personal Note Input */}
                          <div className="relative">
                            <NotebookPen className="w-3.5 h-3.5 text-[#B85D59] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              type="text"
                              value={entry.note}
                              onChange={(e) => onUpdateNote(place.id, e.target.value)}
                              aria-label={`โน้ตคู่เราสำหรับ ${place.name}`}
                              placeholder="จดโน้ตสั้นๆ ของคู่เรา เช่น สั่ง Pain au Chocolat, ถ่ายตู้โฟโต้บูธ..."
                              className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#FDFBF7] border border-[#EFE7DD] text-xs text-[#3A2E2B] placeholder-[#A4958F] focus:outline-none focus:bg-white focus:border-[#D97A76] focus:ring-2 focus:ring-[#D97A76]/15 transition-colors"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>

        {/* Footer */}
        {validPairs.length > 0 && (
          <div className="px-5 py-4 bg-white border-t border-[#EFE7DD] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClearAll}
              className="min-h-[44px] px-2 text-xs text-[#786964] hover:text-[#C26460] font-medium transition-colors cursor-pointer"
            >
              ล้างลิสต์ทั้งหมด
            </button>

            <button
              type="button"
              onClick={onCopyPlan}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D97A76] hover:bg-[#C26460] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <Copy className="w-4 h-4" />
              <span>คัดลอกลิสต์แพลนเดท</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
