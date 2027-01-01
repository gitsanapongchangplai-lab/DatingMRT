import { Heart, LogIn, LogOut } from 'lucide-react';
import { useFirebase } from './FirebaseProvider';

interface HeaderProps {
  savedCount: number;
  onOpenPlanner: () => void;
  onOpenStationPicker: () => void;
  onSignIn: () => void;
  onSignOut: () => void;
}

export function Header({
  savedCount,
  onOpenPlanner,
  onOpenStationPicker,
  onSignIn,
  onSignOut
}: HeaderProps) {
  const { user, authReady, authBusy } = useFirebase();

  const shortName = user?.displayName?.split(' ')[0] || user?.email?.split('@')[0] || 'สมาชิก';

  return (
    <header className="sticky top-0 z-30 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#EFE7DD]">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 h-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Zone 1: Editorial Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76] rounded-xl"
        >
          <img
            src="/logo.png"
            alt="BKK Rail Cozy Date Logo"
            className="w-9 h-9 rounded-xl shadow-xs shrink-0 object-cover"
          />
          <span className="font-editorial italic text-base sm:text-xl font-semibold tracking-tight text-[#3A2E2B]">
            BKK Rail Cozy Date
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="นำทางหลัก" className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#786964]">
          <button
            type="button"
            onClick={onOpenStationPicker}
            className="hover:text-[#3A2E2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            เลือกสถานี
          </button>
          <a
            href="#place-list-section"
            className="hover:text-[#3A2E2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            รายการสถานที่
          </a>
        </nav>

        {/* Zone 3: Auth & Saved Date Plan Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {authReady &&
            (user ? (
              <div className="inline-flex items-center gap-1.5 pl-1.5 pr-1.5 py-1 rounded-full bg-white border border-[#EFE7DD] shadow-xs">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={shortName}
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-full object-cover border border-[#EFE7DD]"
                  />
                ) : (
                  <span className="w-7 h-7 rounded-full bg-[#FFF0ED] text-[#B85D59] text-xs font-bold flex items-center justify-center">
                    {shortName.charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="hidden sm:inline text-xs font-semibold text-[#3A2E2B] max-w-[92px] truncate pl-0.5">
                  {shortName}
                </span>
                <button
                  type="button"
                  onClick={onSignOut}
                  disabled={authBusy}
                  aria-label="ออกจากระบบ"
                  title="ออกจากระบบ"
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#786964] hover:text-[#C26460] hover:bg-[#FFF0ED] transition-colors cursor-pointer disabled:opacity-50"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onSignIn}
                disabled={authBusy}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#3A2E2B] hover:bg-[#52423E] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
              >
                <LogIn className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">เข้าสู่ระบบ Google</span>
                <span className="sm:hidden">เข้าสู่ระบบ</span>
              </button>
            ))}

          <button
            type="button"
            onClick={onOpenPlanner}
            aria-label="เปิดสมุดแพลนเดทที่บันทึกไว้"
            className="min-h-[42px] inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full bg-white border border-[#EFE7DD] hover:border-[#D97A76] text-xs sm:text-sm font-semibold text-[#3A2E2B] shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
          >
            <Heart className="w-4 h-4 text-[#D97A76] fill-[#D97A76] shrink-0" />
            <span className="hidden sm:inline">ลิสต์ที่อยากไป</span>
            <span className="inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 rounded-full bg-[#FFF0ED] text-[#C26460] text-xs font-bold tabular-nums">
              {savedCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
