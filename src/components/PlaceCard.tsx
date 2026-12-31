import { useState } from 'react';
import { Clock, ExternalLink, Footprints, Heart, Lightbulb, MapPin, Sparkles } from 'lucide-react';
import { EnrichedPlaceItem } from '../types/dateGuide';
import { createFallbackSvgDataUri, getBadgeStyleClasses } from '../data/stationRegistry';

interface PlaceCardProps {
  place: EnrichedPlaceItem;
  isSelected: boolean;
  isFavorite: boolean;
  savedNote?: string;
  onToggleFavorite: (placeId: string) => void;
  onOpenDetail: (placeId: string) => void;
  onFocusOnMap: (placeId: string) => void;
}

export function PlaceCard({
  place,
  isSelected,
  isFavorite,
  savedNote,
  onToggleFavorite,
  onOpenDetail,
  onFocusOnMap
}: PlaceCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const fallbackSrc = createFallbackSvgDataUri(place.name, place.kind);
  const photoSrc = imgFailed ? fallbackSrc : place.photo;
  const topMenus = place.signatureMenus
    .slice(0, 2)
    .map((m) => m.name)
    .join(' · ');

  const selectedClass = isSelected
    ? place.kind === 'stroll'
      ? 'is-selected-stroll'
      : 'is-selected'
    : '';

  return (
    <article
      data-place-card={place.id}
      className={`cozy-card ${selectedClass} flex flex-col overflow-hidden`}
    >
      {/* Photo Header */}
      <div
        onClick={() => onOpenDetail(place.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenDetail(place.id);
          }
        }}
        className="relative aspect-[16/10] bg-[#F5EFE6] overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D97A76]"
      >
        <img
          src={photoSrc}
          alt={place.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Subtle bottom scrim for crisp rating legibility */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
          aria-hidden="true"
        />

        {/* Pin Number & Walking Time */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span
            className={`w-7 h-7 rounded-full bg-white/95 text-xs font-bold flex items-center justify-center shadow-sm border tabular-nums ${
              place.kind === 'stroll'
                ? 'text-[#B4781F] border-[#F1DCB0]'
                : 'text-[#3A2E2B] border-[#EFE7DD]'
            }`}
          >
            {place.pinNumber}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[#3A2E2B] text-[11px] font-semibold shadow-sm inline-flex items-center gap-1 tabular-nums">
            <Footprints className="w-3 h-3 text-[#5E8063]" />
            <span>เดิน {place.walkMins} นาที</span>
          </span>
        </div>

        {/* Heart Favorite Toggle (>= 44px touch target) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(place.id);
          }}
          aria-label={isFavorite ? `นำ ${place.name} ออกจากแพลนเดท` : `บันทึก ${place.name} ลงแพลนเดท`}
          aria-pressed={isFavorite}
          className="absolute top-2 right-2 w-11 h-11 rounded-full bg-white/95 hover:bg-white flex items-center justify-center shadow-sm transition-transform active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite ? 'text-[#D97A76] fill-[#D97A76]' : 'text-[#8C7D77]'
            }`}
          />
        </button>

        {/* Rating Overlay */}
        <div className="absolute bottom-2.5 left-3 text-white text-xs font-semibold flex items-center gap-1 tabular-nums drop-shadow-xs">
          <span className="text-[#F8C967]">★</span>
          <span>{place.rating.toFixed(1)}</span>
          <span className="text-white/80 font-normal">({place.reviewCount})</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            className={`inline-block px-2.5 py-0.5 rounded-lg text-[11px] font-semibold ${getBadgeStyleClasses(
              place.badgeType
            )}`}
          >
            {place.badge}
          </span>
          <span className="text-xs font-semibold text-[#5E8063] tabular-nums shrink-0">
            {place.priceRange}
          </span>
        </div>

        <h3
          onClick={() => onOpenDetail(place.id)}
          className="text-base sm:text-lg font-bold text-[#3A2E2B] leading-snug cursor-pointer hover:text-[#D97A76] transition-colors"
        >
          {place.name}
        </h3>
        <p className="text-xs text-[#786964] mt-0.5">{place.thaiSubtitle}</p>

        {/* Short Cozy Review */}
        <p className="mt-3 text-xs sm:text-sm text-[#4F423E] leading-relaxed">{place.shortReview}</p>

        {/* Saved Couple Note Preview if present */}
        {savedNote && savedNote.trim() && (
          <div className="mt-3 px-3 py-2 rounded-xl bg-[#FFF6F3] border border-[#F4DAD4] text-xs text-[#8A4A46]">
            <span className="font-semibold">โน้ตคู่เรา:</span> {savedNote.trim()}
          </div>
        )}

        {/* Quick Menu / Highlight & Hours */}
        <div className="mt-3.5 pt-3 border-t border-[#F4EDE4] text-xs text-[#786964] space-y-1.5">
          <div className="flex items-start gap-1.5">
            <Sparkles
              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                place.kind === 'stroll' ? 'text-[#D9A043]' : 'text-[#D97A76]'
              }`}
            />
            <span className="line-clamp-1">
              <strong className="text-[#3A2E2B] font-medium">
                {place.kind === 'stroll' ? 'ไฮไลต์:' : 'เมนูแนะนำ:'}
              </strong>{' '}
              {topMenus}
            </span>
          </div>

          {place.kind === 'stroll' && (
            <div className="flex items-start gap-1.5 text-[#7D4B47] bg-[#FFF8F5] px-2.5 py-1.5 rounded-xl border border-[#F5E4DE]">
              <Lightbulb className="w-3.5 h-3.5 text-[#D97A76] shrink-0 mt-0.5" />
              <span className="line-clamp-2">
                <strong>Cozy Tip:</strong> {place.cozyTip}
              </span>
            </div>
          )}

          <div className="flex items-start gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#8C7D77] shrink-0 mt-0.5" />
            <span className="tabular-nums">{place.hours}</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-auto pt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onFocusOnMap(place.id)}
            className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#F7F1E8] hover:bg-[#EFE6DA] text-[#3A2E2B] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
          >
            <MapPin className="w-3.5 h-3.5 text-[#D97A76]" />
            <span>ดูบนแผนที่</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenDetail(place.id)}
            className="min-h-[42px] flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#FFF0ED] hover:bg-[#FFE3DD] text-[#B85D59] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
          >
            <span>{place.kind === 'stroll' ? 'รีวิว & Cozy Tip' : 'รีวิว & เมนูเต็ม'}</span>
          </button>

          <a
            href={place.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`เปิด ${place.name} ใน Google Maps`}
            className="min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-xl border border-[#EFE7DD] hover:border-[#D97A76] text-[#3A2E2B] hover:text-[#D97A76] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
