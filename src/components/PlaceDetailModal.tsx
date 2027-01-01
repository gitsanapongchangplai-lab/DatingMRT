import { FormEvent, useEffect, useState } from 'react';
import {
  Camera,
  Check,
  Clapperboard,
  ExternalLink,
  Heart,
  Lightbulb,
  LogIn,
  MapPin,
  MessageCircleHeart,
  Navigation,
  NotebookPen,
  RotateCcw,
  Ticket,
  Trash2,
  Utensils,
  X
} from 'lucide-react';
import { EnrichedPlaceItem } from '../types/dateGuide';
import {
  buildWalkingDirectionsUrl,
  createFallbackSvgDataUri,
  getBadgeStyleClasses,
  getShowtimeButtonLabel
} from '../data/stationRegistry';
import { useFirebase } from './FirebaseProvider';
import { BLUEPRINT_LIMITS } from '../lib/firebase';

interface PlaceDetailModalProps {
  place: EnrichedPlaceItem | null;
  isFavorite: boolean;
  savedNote: string;
  hasCustomPhoto: boolean;
  onClose: () => void;
  onToggleFavorite: (placeId: string) => void;
  onUpdateNote: (placeId: string, note: string) => void;
  onSignIn: () => void;
  onSavePhotoUrl: (placeId: string, photoUrl: string) => Promise<void>;
  onResetPhotoUrl: (placeId: string) => Promise<void>;
  onDeleteCommunityPlace?: (placeId: string) => Promise<void>;
}

export function PlaceDetailModal({
  place,
  isFavorite,
  savedNote,
  hasCustomPhoto,
  onClose,
  onToggleFavorite,
  onUpdateNote,
  onSignIn,
  onSavePhotoUrl,
  onResetPhotoUrl,
  onDeleteCommunityPlace
}: PlaceDetailModalProps) {
  const { user, isAdmin, authBusy } = useFirebase();
  const [imgFailed, setImgFailed] = useState(false);
  const [isEditingPhoto, setIsEditingPhoto] = useState(false);
  const [photoInput, setPhotoInput] = useState('');
  const [previewFailed, setPreviewFailed] = useState(false);
  const [photoSaving, setPhotoSaving] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deletingPlace, setDeletingPlace] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [place?.id, place?.photo]);

  useEffect(() => {
    setIsEditingPhoto(false);
    setPhotoInput(place?.photo || '');
    setPhotoError(null);
    setConfirmDelete(false);
  }, [place?.id]);

  useEffect(() => {
    setPreviewFailed(false);
  }, [photoInput]);

  useEffect(() => {
    if (!place) return;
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
  }, [place, onClose]);

  if (!place) return null;

  const fallbackSrc = createFallbackSvgDataUri(place.name, place.kind);
  const photoSrc = imgFailed ? fallbackSrc : place.photo;
  const directionsUrl = buildWalkingDirectionsUrl(place);

  const canResetPhoto = Boolean(
    hasCustomPhoto && user && (place.photoUpdatedBy === user.uid || isAdmin)
  );
  const canDeletePlace = Boolean(
    place.isCommunity &&
      onDeleteCommunityPlace &&
      user &&
      (place.authorId === user.uid || isAdmin)
  );
  const hasValidPreview = BLUEPRINT_LIMITS.httpsUrlPattern.test(photoInput.trim());

  const handleSavePhoto = async (e: FormEvent) => {
    e.preventDefault();
    setPhotoError(null);
    const trimmed = photoInput.trim();
    if (!BLUEPRINT_LIMITS.httpsUrlPattern.test(trimmed)) {
      setPhotoError('กรุณาวาง URL รูปจริงที่ขึ้นต้นด้วย https://');
      return;
    }
    setPhotoSaving(true);
    try {
      await onSavePhotoUrl(place.id, trimmed);
      setIsEditingPhoto(false);
    } catch (err) {
      setPhotoError(err instanceof Error ? err.message : 'ไม่สามารถบันทึกรูปได้ กรุณาลองใหม่');
    } finally {
      setPhotoSaving(false);
    }
  };

  const handleResetPhoto = async () => {
    setPhotoError(null);
    setPhotoSaving(true);
    try {
      await onResetPhotoUrl(place.id);
      setIsEditingPhoto(false);
    } catch (err) {
      setPhotoError(err instanceof Error ? err.message : 'ไม่สามารถรีเซ็ตรูปได้');
    } finally {
      setPhotoSaving(false);
    }
  };

  const handleDeletePlace = async () => {
    if (!onDeleteCommunityPlace) return;
    setDeletingPlace(true);
    try {
      await onDeleteCommunityPlace(place.id);
      onClose();
    } finally {
      setDeletingPlace(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-[#2A201D]/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="bg-[#FDFBF7] w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] border border-[#EFE7DD] shadow-2xl">
        {/* Hero Image */}
        <div className="relative">
          <img
            src={photoSrc}
            alt={place.name}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-56 sm:h-72 object-cover bg-[#F5EFE6]"
          />

          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 via-black/25 to-transparent"
            aria-hidden="true"
          />

          {/* Change Real Photo URL Trigger */}
          <button
            type="button"
            onClick={() => {
              setPhotoInput(place.photo);
              setPhotoError(null);
              setIsEditingPhoto((prev) => !prev);
            }}
            className="absolute top-4 left-4 min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 hover:bg-white text-[#3A2E2B] text-xs font-semibold shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
          >
            <Camera className="w-3.5 h-3.5 text-[#D97A76]" />
            <span>{isEditingPhoto ? 'ปิดตัวเปลี่ยนรูป' : 'เปลี่ยนรูปจริง'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างรายละเอียด"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/95 hover:bg-white text-[#3A2E2B] flex items-center justify-center shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#3A2E2B]/85 text-white font-semibold backdrop-blur-xs tabular-nums">
              ★ {place.rating.toFixed(1)} ({place.reviewCount} รีวิว)
            </span>
            <span className="px-3 py-1 rounded-full bg-white/95 text-[#3A2E2B] font-semibold shadow-sm tabular-nums">
              เดินจาก {place.stationName} ~{place.walkMins} นาที ({place.walkMeters} ม.)
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7 space-y-5">
          {/* Inline Real Photo URL Editor Panel */}
          {isEditingPhoto && (
            <div className="p-4 rounded-2xl bg-white border border-[#F0D6CE] shadow-xs space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-bold text-[#B85D59] flex items-center gap-1.5">
                  <Camera className="w-4 h-4" />
                  <span>เปลี่ยนรูปถ่ายจริงของสถานที่นี้</span>
                </h3>
                {hasCustomPhoto && place.photoUpdatedByName && (
                  <span className="text-[11px] text-[#786964]">
                    อัปเดตล่าสุดโดย {place.photoUpdatedByName}
                  </span>
                )}
              </div>

              {!user ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-[#786964]">
                    เข้าสู่ระบบด้วย Google เพื่อวาง URL รูปถ่ายจริงและบันทึกลง Firebase ให้ทุกคนเห็น
                  </p>
                  <button
                    type="button"
                    onClick={onSignIn}
                    disabled={authBusy}
                    className="min-h-[40px] shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#3A2E2B] hover:bg-[#52423E] text-white text-xs font-semibold cursor-pointer"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>เข้าสู่ระบบ Google</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSavePhoto} className="space-y-3">
                  <input
                    type="url"
                    required
                    maxLength={BLUEPRINT_LIMITS.photoUrlMaxLength}
                    value={photoInput}
                    onChange={(e) => setPhotoInput(e.target.value)}
                    placeholder="วาง URL รูปถ่ายจริง https://... (.jpg, .png, .webp)"
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-[#FDFBF7] border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] placeholder-[#A4958F] focus:outline-none focus:bg-white focus:border-[#D97A76]"
                  />

                  {hasValidPreview && (
                    <div className="rounded-xl overflow-hidden border border-[#EFE7DD] bg-[#F5EFE6] h-36">
                      {previewFailed ? (
                        <div className="w-full h-full flex items-center justify-center text-xs text-[#B85D59] px-4 text-center">
                          โหลดตัวอย่างภาพไม่สำเร็จ กรุณาตรวจสอบว่าเป็นลิงก์ไฟล์รูปภาพที่เปิดดูได้ทั่วไป
                        </div>
                      ) : (
                        <img
                          src={photoInput.trim()}
                          alt="ตัวอย่างรูปใหม่"
                          referrerPolicy="no-referrer"
                          onError={() => setPreviewFailed(true)}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                  )}

                  {photoError && (
                    <p className="text-xs font-medium text-[#B85D59]">{photoError}</p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      {canResetPhoto && (
                        <button
                          type="button"
                          onClick={handleResetPhoto}
                          disabled={photoSaving}
                          className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#EFE7DD] text-xs font-medium text-[#786964] hover:text-[#3A2E2B] hover:bg-[#FAF6F0] cursor-pointer disabled:opacity-50"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>รีเซ็ตเป็นรูปเริ่มต้น</span>
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsEditingPhoto(false)}
                        className="min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-medium text-[#786964] hover:bg-[#F7F1E8] cursor-pointer"
                      >
                        ยกเลิก
                      </button>
                      <button
                        type="submit"
                        disabled={photoSaving}
                        className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#D97A76] hover:bg-[#C26460] text-white text-xs font-semibold shadow-2xs cursor-pointer disabled:opacity-60"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>{photoSaving ? 'กำลังบันทึก...' : 'บันทึกรูปนี้'}</span>
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* Title & Save Button */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="min-w-0">
              <span
                className={`inline-block px-2.5 py-0.5 rounded-lg text-[11px] font-semibold mb-2 ${getBadgeStyleClasses(
                  place.badgeType
                )}`}
              >
                {place.badge}
              </span>
              <h2 id="detail-modal-title" className="text-xl sm:text-2xl font-bold text-[#3A2E2B] leading-snug">
                {place.name}
              </h2>
              <p className="text-xs sm:text-sm text-[#786964] mt-1">
                {place.address}
                {place.isCommunity && place.authorName ? ` · แนะนำโดย ${place.authorName}` : ''}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggleFavorite(place.id)}
              className={`min-h-[44px] shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76] ${
                isFavorite
                  ? 'bg-[#FFF0ED] border-[#F0C7C2] text-[#C26460]'
                  : 'bg-white border-[#EFE7DD] text-[#3A2E2B] hover:border-[#D97A76]'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${
                  isFavorite ? 'fill-[#D97A76] text-[#D97A76]' : 'text-[#8C7D77]'
                }`}
              />
              <span>{isFavorite ? 'อยู่ในแพลนเดทแล้ว' : 'เก็บไว้ชวนแฟน'}</span>
            </button>
          </div>

          {/* Couple's Personal Note Input when saved */}
          {isFavorite && (
            <div className="p-3.5 rounded-2xl bg-[#FFF6F3] border border-[#F4DAD4]">
              <label
                htmlFor="detail-couple-note"
                className="text-xs font-semibold text-[#B85D59] flex items-center gap-1.5 mb-2"
              >
                <NotebookPen className="w-3.5 h-3.5" />
                <span>โน้ตสั้นๆ ของคู่เราสำหรับร้านนี้</span>
              </label>
              <input
                id="detail-couple-note"
                type="text"
                maxLength={BLUEPRINT_LIMITS.noteMaxLength}
                value={savedNote}
                onChange={(e) => onUpdateNote(place.id, e.target.value)}
                placeholder="เช่น อยากชวนแฟนสั่งเมนูนี้ หรือแวะถ่ายรูปช่วง 5 โมงเย็น..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EFE1DC] text-xs sm:text-sm text-[#3A2E2B] placeholder-[#A4958F] focus:outline-none focus:border-[#D97A76] focus:ring-2 focus:ring-[#D97A76]/15"
              />
            </div>
          )}

          {/* Major Cineplex Formats & Exit Guide Section */}
          {(place.exitBadge || (place.cinemaFormats && place.cinemaFormats.length > 0)) && (
            <div className="p-4 rounded-2xl bg-[#FFFBF2] border border-[#F1E0B8] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-bold text-[#9A6211] flex items-center gap-1.5">
                  <Clapperboard className="w-4 h-4" />
                  <span>ระบบโรงภาพยนตร์พิเศษ & ทางเชื่อมสถานี</span>
                </h3>
                {place.exitBadge && (
                  <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E5D3A8] text-[11px] font-semibold text-[#2D4F7C]">
                    {place.exitBadge}
                  </span>
                )}
              </div>
              {place.cinemaFormats && place.cinemaFormats.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {place.cinemaFormats.map((format) => (
                    <span
                      key={format}
                      className="px-2.5 py-1 rounded-lg bg-white border border-[#ECD6A2] text-xs font-semibold text-[#8C5B12]"
                    >
                      {format}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Full Review & Cozy Tip */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#EFE7DD] space-y-3">
            <h3 className="text-xs font-bold text-[#B85D59] flex items-center gap-1.5">
              <MessageCircleHeart className="w-4 h-4" />
              <span>รีวิวบรรยากาศและจุดเด่น</span>
            </h3>
            <p className="text-sm text-[#4A3D39] leading-relaxed">{place.fullReview}</p>
            <div className="p-3.5 rounded-xl bg-[#FFF6F3] border border-[#F5E0DA] text-xs sm:text-sm text-[#7D4B47] flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-[#D97A76] shrink-0 mt-0.5" />
              <span>
                <strong>Cozy Tip:</strong> {place.cozyTip}
              </span>
            </div>
          </div>

          {/* Signature Menus / Highlights */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <h3 className="text-sm font-bold text-[#3A2E2B] flex items-center gap-1.5">
                <Utensils className="w-4 h-4 text-[#D97A76]" />
                <span>
                  {place.kind === 'stroll' ? 'กิจกรรมไฮไลต์ & ค่าใช้จ่าย' : 'เมนูแนะนำ & ราคาโดยประมาณ'}
                </span>
              </h3>
              <span className="text-xs font-semibold text-[#5E8063] tabular-nums">
                {place.priceRange}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {place.signatureMenus.map((item) => (
                <div
                  key={item.name}
                  className="px-3.5 py-2.5 rounded-xl bg-white border border-[#EFE7DD] flex items-center justify-between gap-2 text-xs sm:text-sm"
                >
                  <span className="text-[#3A2E2B] font-medium">{item.name}</span>
                  <span className="text-[#B85D59] font-semibold shrink-0 tabular-nums">{item.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Practical Walking & Hours Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className="p-3.5 rounded-2xl bg-white border border-[#EFE7DD] space-y-1">
              <div className="text-[#786964] text-xs font-semibold">
                วิธีเดินจาก {place.stationName} ({place.stationCode})
              </div>
              <div className="text-[#3A2E2B] leading-relaxed">{place.walkNote}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#EFE7DD] space-y-1">
              <div className="text-[#786964] text-xs font-semibold">เวลาเปิด - ปิด & เบอร์โทร</div>
              <div className="text-[#3A2E2B] tabular-nums">{place.hours}</div>
              <div className="text-[#786964] tabular-nums">โทร: {place.phone}</div>
            </div>
          </div>

          {/* Amenities as Clean Quiet Inline Labels */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B5A52] pt-1">
            <span className="font-semibold text-[#3A2E2B]">จุดเด่นและสิ่งอำนวยความสะดวก:</span>
            {place.amenities.map((amenity, idx) => (
              <span key={amenity} className="inline-flex items-center gap-2">
                <span>{amenity}</span>
                {idx < place.amenities.length - 1 && (
                  <span className="text-[#CBBFB5]" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          {/* Primary Action Buttons */}
          <div className="pt-2 flex flex-col gap-2.5">
            {place.showtimeUrl && (
              <a
                href={place.showtimeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#D9A043] hover:bg-[#BF8932] text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <Ticket className="w-4 h-4" />
                <span>{getShowtimeButtonLabel(place.showtimeUrl, true)}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-85" />
              </a>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <a
                href={place.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#D97A76] hover:bg-[#C26460] text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>เปิดใน Google Maps</span>
              </a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#3A2E2B] hover:bg-[#52423E] text-white text-sm font-medium transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>นำทางเดินจาก {place.stationName}</span>
              </a>
            </div>

            {canDeletePlace && (
              <div className="pt-2 border-t border-[#EFE7DD] flex items-center justify-end gap-2">
                {confirmDelete ? (
                  <>
                    <span className="text-xs text-[#786964]">ยืนยันลบสถานที่นี้ออกจากฐานข้อมูล?</span>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="min-h-[36px] px-3 py-1 rounded-full text-xs text-[#786964] hover:bg-[#F7F1E8] cursor-pointer"
                    >
                      ยกเลิก
                    </button>
                    <button
                      type="button"
                      onClick={handleDeletePlace}
                      disabled={deletingPlace}
                      className="min-h-[36px] px-3.5 py-1 rounded-full bg-[#C26460] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                    >
                      {deletingPlace ? 'กำลังลบ...' : 'ยืนยันลบ'}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#8C7D77] hover:text-[#C26460] cursor-pointer py-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>ลบสถานที่ที่คุณเพิ่ม</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
