import { FormEvent, useEffect, useState } from 'react';
import { Camera, Coffee, ImageIcon, LogIn, PlusCircle, Sparkles, X } from 'lucide-react';
import { useFirebase } from './FirebaseProvider';
import { BLUEPRINT_LIMITS } from '../lib/firebase';
import { STATION_DATA } from '../data/stationRegistry';
import { BadgeType, CommunityPlaceInput, PlaceKind } from '../types/dateGuide';

interface AddPlaceModalProps {
  isOpen: boolean;
  defaultStationCode: string;
  onClose: () => void;
  onSignIn: () => void;
  onSubmitPlace: (input: CommunityPlaceInput) => Promise<void>;
}

export function AddPlaceModal({
  isOpen,
  defaultStationCode,
  onClose,
  onSignIn,
  onSubmitPlace
}: AddPlaceModalProps) {
  const { user, authBusy } = useFirebase();

  const [stationCode, setStationCode] = useState(defaultStationCode);
  const [kind, setKind] = useState<PlaceKind>('cafe');
  const [name, setName] = useState('');
  const [thaiSubtitle, setThaiSubtitle] = useState('');
  const [photo, setPhoto] = useState('');
  const [previewFailed, setPreviewFailed] = useState(false);
  const [exitBadge, setExitBadge] = useState('');
  const [walkMins, setWalkMins] = useState('4');
  const [priceRange, setPriceRange] = useState('120 - 250฿');
  const [minPrice, setMinPrice] = useState('120');
  const [hours, setHours] = useState('ทุกวัน 10:00 - 21:00 น.');
  const [address, setAddress] = useState('');
  const [mapUrl, setMapUrl] = useState('');
  const [showtimeUrl, setShowtimeUrl] = useState('');
  const [shortReview, setShortReview] = useState('');
  const [cozyTip, setCozyTip] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setStationCode(defaultStationCode);
    setErrorMessage(null);
  }, [isOpen, defaultStationCode]);

  useEffect(() => {
    setPreviewFailed(false);
  }, [photo]);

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

  const stationOptions = Object.values(STATION_DATA);
  const selectedStation = STATION_DATA[stationCode] || stationOptions[0];
  const hasValidPhotoPreview = BLUEPRINT_LIMITS.httpsUrlPattern.test(photo.trim());

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = name.trim();
    const trimmedPhoto = photo.trim();
    const trimmedReview = shortReview.trim();

    if (!trimmedName) {
      setErrorMessage('กรุณากรอกชื่อร้านหรือสถานที่');
      return;
    }
    if (!BLUEPRINT_LIMITS.httpsUrlPattern.test(trimmedPhoto)) {
      setErrorMessage('กรุณาวาง URL รูปถ่ายจริงที่ขึ้นต้นด้วย https://');
      return;
    }
    if (!trimmedReview) {
      setErrorMessage('กรุณาเขียนรีวิวสั้นๆ เพื่อให้คู่รักคนอื่นรู้จักสถานที่นี้');
      return;
    }

    const parsedWalk = Math.min(60, Math.max(1, Number(walkMins) || 4));
    const parsedPrice = Math.min(10000, Math.max(0, Number(minPrice) || 0));

    const finalMapUrl =
      mapUrl.trim() && BLUEPRINT_LIMITS.httpsUrlPattern.test(mapUrl.trim())
        ? mapUrl.trim()
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${trimmedName} ${selectedStation.shortTitle}`
          )}`;

    // Slight jitter near the selected station so new pin doesn't overlap the station icon
    const offsetLat = (Math.random() - 0.5) * 0.0024;
    const offsetLng = (Math.random() - 0.5) * 0.0024;

    const badgeType: BadgeType =
      kind === 'stroll'
        ? showtimeUrl.trim()
          ? 'cinema'
          : 'date'
        : 'local';

    const badgeLabel =
      kind === 'stroll'
        ? showtimeUrl.trim()
          ? 'โรงหนัง / เดินเล่น'
          : 'จุดเดินเล่นแนะนำ'
        : 'คาเฟ่แนะนำโดยสมาชิก';

    const tags =
      kind === 'stroll'
        ? showtimeUrl.trim()
          ? ['cinema', 'hangout']
          : ['hangout']
        : parsedPrice < 100
          ? ['local', 'budget', 'cozy-date']
          : ['local', 'cozy-date'];

    setSubmitting(true);
    try {
      await onSubmitPlace({
        stationCode: selectedStation.code,
        kind,
        name: trimmedName,
        thaiSubtitle: thaiSubtitle.trim() || `${selectedStation.shortTitle} · แนะนำโดยสมาชิก`,
        badge: badgeLabel,
        badgeType,
        tags,
        lat: Number((selectedStation.origin.lat + offsetLat).toFixed(5)),
        lng: Number((selectedStation.origin.lng + offsetLng).toFixed(5)),
        walkMins: parsedWalk,
        walkMeters: parsedWalk * 75,
        walkNote: exitBadge.trim()
          ? `ออก${exitBadge.trim()} จาก${selectedStation.shortTitle} เดินต่อประมาณ ${parsedWalk} นาที`
          : `เดินจาก${selectedStation.shortTitle} ประมาณ ${parsedWalk} นาที`,
        hours: hours.trim() || 'ทุกวัน 10:00 - 21:00 น.',
        priceRange: priceRange.trim() || (parsedPrice === 0 ? 'เข้าฟรี' : `${parsedPrice}฿+`),
        minPrice: parsedPrice,
        address: address.trim() || `ใกล้${selectedStation.shortTitle} กรุงเทพฯ`,
        photo: trimmedPhoto,
        mapUrl: finalMapUrl,
        shortReview: trimmedReview,
        fullReview: trimmedReview,
        cozyTip: cozyTip.trim() || 'แนะนำมาช่วงบ่ายแสงละมุน เหมาะนั่งคุยและถ่ายรูปด้วยกัน',
        exitBadge: exitBadge.trim() || undefined,
        showtimeUrl:
          showtimeUrl.trim() && BLUEPRINT_LIMITS.httpsUrlPattern.test(showtimeUrl.trim())
            ? showtimeUrl.trim()
            : undefined
      });

      // Reset form cleanly after successful save
      setName('');
      setThaiSubtitle('');
      setPhoto('');
      setExitBadge('');
      setAddress('');
      setMapUrl('');
      setShowtimeUrl('');
      setShortReview('');
      setCozyTip('');
      onClose();
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'ไม่สามารถบันทึกสถานที่ได้ กรุณาลองใหม่อีกครั้ง'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-place-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-[#2A201D]/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="bg-[#FDFBF7] w-full sm:max-w-2xl max-h-[90vh] flex flex-col rounded-t-[28px] sm:rounded-[28px] border border-[#EFE7DD] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-white border-b border-[#EFE7DD] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-[#FFF0ED] text-[#D97A76] flex items-center justify-center shrink-0">
              <PlusCircle className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h2 id="add-place-modal-title" className="text-base sm:text-lg font-bold text-[#3A2E2B] truncate">
                เพิ่มสถานที่เดทใหม่พร้อมรูปจริง
              </h2>
              <p className="text-xs text-[#786964] truncate">
                บันทึกลงฐานข้อมูล Firebase ให้เพื่อนๆ เห็นและเก็บลงแพลนเดทได้ทันที
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างเพิ่มสถานที่"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full text-[#786964] hover:bg-[#F7F1E8] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1">
          {!user ? (
            <div className="py-10 px-4 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FFF0ED] text-[#D97A76] flex items-center justify-center">
                <Camera className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-[#3A2E2B]">
                  เข้าสู่ระบบ Google เพื่อร่วมแชร์ร้านและรูปถ่ายจริง
                </h3>
                <p className="text-xs sm:text-sm text-[#786964] max-w-sm mx-auto leading-relaxed">
                  ทุกคนที่ล็อกอินสามารถเพิ่มคาเฟ่ จุดเดินเล่น หรือโรงหนังรอบสถานีรถไฟฟ้า พร้อมวางลิงก์รูปถ่ายจริงและซิงก์แพลนเดทข้ามเครื่องได้ฟรี
                </p>
              </div>
              <button
                type="button"
                onClick={onSignIn}
                disabled={authBusy}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#3A2E2B] hover:bg-[#52423E] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-4 h-4" />
                <span>เข้าสู่ระบบด้วย Google</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Station & Kind Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="add-station" className="block text-xs font-semibold text-[#3A2E2B] mb-1.5">
                    สถานีรถไฟฟ้าที่ใกล้ที่สุด
                  </label>
                  <select
                    id="add-station"
                    value={stationCode}
                    onChange={(e) => setStationCode(e.target.value)}
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] focus:outline-none focus:border-[#D97A76]"
                  >
                    {stationOptions.map((st) => (
                      <option key={st.code} value={st.code}>
                        {st.code} · {st.shortTitle}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#3A2E2B] mb-1.5">
                    หมวดสถานที่
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setKind('cafe')}
                      className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                        kind === 'cafe'
                          ? 'bg-[#FFF0ED] border-[#D97A76] text-[#B85D59]'
                          : 'bg-white border-[#EFE7DD] text-[#786964]'
                      }`}
                    >
                      <Coffee className="w-3.5 h-3.5" />
                      <span>คาเฟ่</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setKind('stroll')}
                      className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                        kind === 'stroll'
                          ? 'bg-[#FFF8E8] border-[#D9A043] text-[#9A6211]'
                          : 'bg-white border-[#EFE7DD] text-[#786964]'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>เดินเล่น / โรงหนัง</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Name & Subtitle */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="add-name" className="block text-xs font-semibold text-[#3A2E2B] mb-1.5">
                    ชื่อร้านหรือสถานที่ *
                  </label>
                  <input
                    id="add-name"
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.placeNameMaxLength}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="เช่น Nana Coffee Roasters, Major Cineplex..."
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] placeholder-[#A4958F] focus:outline-none focus:border-[#D97A76]"
                  />
                </div>
                <div>
                  <label htmlFor="add-subtitle" className="block text-xs font-semibold text-[#3A2E2B] mb-1.5">
                    คำอธิบายสั้น / ชั้นห้าง
                  </label>
                  <input
                    id="add-subtitle"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.subtitleMaxLength}
                    value={thaiSubtitle}
                    onChange={(e) => setThaiSubtitle(e.target.value)}
                    placeholder="เช่น คาเฟ่โฮมมี่แสงสวย · ชั้น 2"
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] placeholder-[#A4958F] focus:outline-none focus:border-[#D97A76]"
                  />
                </div>
              </div>

              {/* Real Photo URL + Live Preview */}
              <div className="p-3.5 rounded-2xl bg-white border border-[#EFE7DD] space-y-2.5">
                <label htmlFor="add-photo" className="text-xs font-semibold text-[#3A2E2B] flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-[#D97A76]" />
                  <span>ลิงก์รูปถ่ายจริงของสถานที่ (URL แบบ https://) *</span>
                </label>
                <input
                  id="add-photo"
                  type="url"
                  required
                  maxLength={BLUEPRINT_LIMITS.photoUrlMaxLength}
                  value={photo}
                  onChange={(e) => setPhoto(e.target.value)}
                  placeholder="https://commons.wikimedia.org/... หรือลิงก์รูปถ่ายจริง .jpg / .png"
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-[#FDFBF7] border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] placeholder-[#A4958F] focus:outline-none focus:bg-white focus:border-[#D97A76]"
                />

                {hasValidPhotoPreview && (
                  <div className="relative rounded-xl overflow-hidden border border-[#EFE7DD] bg-[#F5EFE6] h-40">
                    {previewFailed ? (
                      <div className="w-full h-full flex items-center justify-center text-xs text-[#B85D59] px-4 text-center">
                        ไม่สามารถโหลดตัวอย่างภาพจากลิงก์นี้ได้ ลองตรวจสอบว่าเป็นลิงก์ไฟล์รูปภาพโดยตรง
                      </div>
                    ) : (
                      <img
                        src={photo.trim()}
                        alt="ตัวอย่างรูปถ่ายสถานที่"
                        referrerPolicy="no-referrer"
                        onError={() => setPreviewFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                )}
              </div>

              {/* Walk, Exit, Price, Hours */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label htmlFor="add-walk" className="block text-xs font-semibold text-[#3A2E2B] mb-1.5">
                    เดินกี่นาที
                  </label>
                  <input
                    id="add-walk"
                    type="number"
                    min={1}
                    max={60}
                    value={walkMins}
                    onChange={(e) => setWalkMins(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-white border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] tabular-nums focus:outline-none focus:border-[#D97A76]"
                  />
                </div>
                <div>
                  <label htmlFor="add-min-price" className="block text-xs font-semibold text-[#3A2E2B] mb-1.5">
                    ราคาเริ่มต้น (฿)
                  </label>
                  <input
                    id="add-min-price"
                    type="number"
                    min={0}
                    max={10000}
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-white border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] tabular-nums focus:outline-none focus:border-[#D97A76]"
                  />
                </div>
                <div className="col-span-2">
                  <label htmlFor="add-exit" className="block text-xs font-semibold text-[#3A2E2B] mb-1.5">
                    ทางออกรถไฟฟ้า (ถ้ามี)
                  </label>
                  <input
                    id="add-exit"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.exitBadgeMaxLength}
                    value={exitBadge}
                    onChange={(e) => setExitBadge(e.target.value)}
                    placeholder="เช่น ทางออก 2 (Skywalk เข้าห้าง)"
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-white border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] placeholder-[#A4958F] focus:outline-none focus:border-[#D97A76]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="add-price-range" className="block text-xs font-semibold text-[#3A2E2B] mb-1.5">
                    ช่วงราคา
                  </label>
                  <input
                    id="add-price-range"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.priceRangeMaxLength}
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    placeholder="เช่น 100 - 250฿ หรือ เข้าฟรี"
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] focus:outline-none focus:border-[#D97A76]"
                  />
                </div>
                <div>
                  <label htmlFor="add-hours" className="block text-xs font-semibold text-[#3A2E2B] mb-1.5">
                    เวลาเปิด - ปิด
                  </label>
                  <input
                    id="add-hours"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.hoursMaxLength}
                    value={hours}
                    onChange={(e) => setHours(e.target.value)}
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] focus:outline-none focus:border-[#D97A76]"
                  />
                </div>
              </div>

              {/* Short Review & Cozy Tip */}
              <div>
                <label htmlFor="add-review" className="block text-xs font-semibold text-[#3A2E2B] mb-1.5">
                  รีวิวบรรยากาศสไตล์ Cozy *
                </label>
                <textarea
                  id="add-review"
                  rows={3}
                  required
                  maxLength={BLUEPRINT_LIMITS.shortReviewMaxLength}
                  value={shortReview}
                  onChange={(e) => setShortReview(e.target.value)}
                  placeholder="เล่าบรรยากาศ จุดเด่น เมนูอร่อย หรือเหตุผลที่เหมาะชวนแฟนมาเดท..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] placeholder-[#A4958F] focus:outline-none focus:border-[#D97A76]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="add-tip" className="block text-xs font-semibold text-[#3A2E2B] mb-1.5">
                    Cozy Tip (คำแนะนำเล็กๆ)
                  </label>
                  <input
                    id="add-tip"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.cozyTipMaxLength}
                    value={cozyTip}
                    onChange={(e) => setCozyTip(e.target.value)}
                    placeholder="เช่น มาช่วง 4 โมงเย็นแสงส้มสวยมาก"
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] placeholder-[#A4958F] focus:outline-none focus:border-[#D97A76]"
                  />
                </div>
                <div>
                  <label htmlFor="add-map" className="block text-xs font-semibold text-[#3A2E2B] mb-1.5">
                    ลิงก์ Google Maps (ไม่บังคับ)
                  </label>
                  <input
                    id="add-map"
                    type="url"
                    maxLength={BLUEPRINT_LIMITS.mapUrlMaxLength}
                    value={mapUrl}
                    onChange={(e) => setMapUrl(e.target.value)}
                    placeholder="https://maps.google.com/..."
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] placeholder-[#A4958F] focus:outline-none focus:border-[#D97A76]"
                  />
                </div>
              </div>

              {kind === 'stroll' && (
                <div>
                  <label htmlFor="add-showtime" className="block text-xs font-semibold text-[#3A2E2B] mb-1.5">
                    ลิงก์เช็กรอบฉาย (เฉพาะโรงหนัง ไม่บังคับ)
                  </label>
                  <input
                    id="add-showtime"
                    type="url"
                    maxLength={BLUEPRINT_LIMITS.mapUrlMaxLength}
                    value={showtimeUrl}
                    onChange={(e) => setShowtimeUrl(e.target.value)}
                    placeholder="https://www.majorcineplex.com/cinema/..."
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] placeholder-[#A4958F] focus:outline-none focus:border-[#D97A76]"
                  />
                </div>
              )}

              <div>
                <label htmlFor="add-address" className="block text-xs font-semibold text-[#3A2E2B] mb-1.5">
                  ที่อยู่ / พิกัดโดยย่อ (ไม่บังคับ)
                </label>
                <input
                  id="add-address"
                  type="text"
                  maxLength={BLUEPRINT_LIMITS.addressMaxLength}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="เช่น ซอยรัชดาภิเษก 3 หรือ ชั้น 4 ศูนย์การค้า..."
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-[#EFE7DD] text-xs sm:text-sm text-[#3A2E2B] placeholder-[#A4958F] focus:outline-none focus:border-[#D97A76]"
                />
              </div>

              {errorMessage && (
                <div className="px-3.5 py-2.5 rounded-xl bg-[#FFF0ED] border border-[#F0C7C2] text-xs font-medium text-[#B85D59]">
                  {errorMessage}
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-4 py-2 rounded-full border border-[#EFE7DD] text-xs sm:text-sm font-medium text-[#786964] hover:bg-[#F7F1E8] transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D97A76] hover:bg-[#C26460] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>{submitting ? 'กำลังบันทึก...' : 'บันทึกสถานที่ใหม่'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
