import { Coffee, Heart } from 'lucide-react';

interface HeaderProps {
  savedCount: number;
  onOpenPlanner: () => void;
}

export function Header({ savedCount, onOpenPlanner }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#FDFBF7]/92 backdrop-blur-md border-b border-[#EFE7DD]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Editorial Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76] rounded-xl"
        >
          <span className="w-9 h-9 rounded-full bg-[#FFF0ED] border border-[#F3D8D3] flex items-center justify-center text-[#D97A76] shrink-0">
            <Coffee className="w-4 h-4" />
          </span>
          <span className="font-editorial italic text-lg sm:text-xl font-semibold tracking-tight text-[#3A2E2B]">
            MRT Cozy Date
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="นำทางหลัก" className="hidden md:flex items-center gap-6 text-sm font-medium text-[#786964]">
          <a
            href="#station-hub"
            className="hover:text-[#3A2E2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            สถานี MRT
          </a>
          <a
            href="#map-section"
            className="hover:text-[#3A2E2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            แผนที่เดินเที่ยว
          </a>
          <a
            href="#place-list-section"
            className="hover:text-[#3A2E2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            รายการสถานที่
          </a>
        </nav>

        {/* Zone 3: Primary Action CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenPlanner}
            aria-label="เปิดสมุดแพลนเดทที่บันทึกไว้"
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#EFE7DD] hover:border-[#D97A76] text-xs sm:text-sm font-semibold text-[#3A2E2B] shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
          >
            <Heart className="w-4 h-4 text-[#D97A76] fill-[#D97A76] shrink-0" />
            <span>ลิสต์ที่อยากไป</span>
            <span className="inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 rounded-full bg-[#FFF0ED] text-[#C26460] text-xs font-bold tabular-nums">
              {savedCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
