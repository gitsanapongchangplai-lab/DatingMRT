import { useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuideModal(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFF0ED] hover:bg-[#FFE3DD] border border-[#F3D1CB] text-[#B85D59] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97A76]"
      >
        <Smartphone className="w-3.5 h-3.5 shrink-0" />
        <span>เพิ่มลงหน้าจอโฮม</span>
      </button>

      {showGuideModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowGuideModal(false);
          }}
          className="fixed inset-0 z-50 bg-[#2A201D]/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="bg-[#FDFBF7] w-full sm:max-w-md rounded-t-[28px] sm:rounded-[28px] border border-[#EFE7DD] shadow-2xl overflow-hidden">
            <div className="px-5 py-4 bg-white border-b border-[#EFE7DD] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src="/logo.png"
                  alt="BKK Rail Cozy Date Logo"
                  className="w-10 h-10 rounded-xl shadow-xs shrink-0 object-cover"
                />
                <div className="min-w-0">
                  <h3 id="pwa-guide-title" className="text-sm sm:text-base font-bold text-[#3A2E2B]">
                    เพิ่มลงหน้าจอโฮมมือถือ
                  </h3>
                  <p className="text-xs text-[#786964]">เปิดใช้เหมือนแอปพร้อมโลโก้รถไฟฟ้าสีชมพู</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="ปิดหน้าต่างวิธีเพิ่มลงหน้าจอโฮม"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full text-[#786964] hover:bg-[#F7F1E8] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Home Screen Icon Preview */}
              <div className="p-4 rounded-2xl bg-white border border-[#EFE7DD] flex items-center gap-4">
                <img
                  src="/logo.png"
                  alt="ตัวอย่างไอคอนหน้าจอโฮม BKK Rail"
                  className="w-16 h-16 rounded-[18px] shadow-md shrink-0 object-cover"
                />
                <div className="space-y-1">
                  <div className="text-sm font-bold text-[#3A2E2B]">BKK Rail</div>
                  <p className="text-xs text-[#786964] leading-relaxed">
                    ไอคอนรถไฟฟ้าเส้นสีขาวบนพื้นชมพูมินิมอล แสดงอัตโนมัติทั้งบนหน้าจอโฮม iOS, Android และเวลาแชร์ลิงก์
                  </p>
                </div>
              </div>

              {/* Guided Steps */}
              <div className="p-4 rounded-2xl bg-white border border-[#EFE7DD] space-y-2.5 text-xs sm:text-sm text-[#4A3D39]">
                <div className="font-semibold text-[#3A2E2B] flex items-center gap-1.5">
                  <Share className="w-4 h-4 text-[#D97A76]" />
                  <span>{isIOS ? 'วิธีเพิ่มบน iPhone / iPad (Safari)' : 'วิธีเพิ่มลงหน้าจอโฮม'}</span>
                </div>
                {isIOS ? (
                  <ol className="list-decimal list-inside space-y-1.5 text-xs leading-relaxed text-[#5C4E49]">
                    <li>
                      แตะปุ่ม <strong>แชร์ (Share)</strong> ที่แถบด้านล่างของ Safari
                    </li>
                    <li>
                      เลื่อนลงแล้วเลือก <strong>เพิ่มไปยังหน้าจอโฮม (Add to Home Screen)</strong>
                    </li>
                    <li>
                      แตะ <strong>เพิ่ม (Add)</strong> เพื่อวางไอคอน BKK Rail บนหน้าจอได้เลย
                    </li>
                  </ol>
                ) : (
                  <ol className="list-decimal list-inside space-y-1.5 text-xs leading-relaxed text-[#5C4E49]">
                    <li>
                      <strong>iPhone / iPad:</strong> เปิดใน Safari แล้วแตะปุ่มแชร์ &gt; เพิ่มไปยังหน้าจอโฮม
                    </li>
                    <li>
                      <strong>Android (Chrome):</strong> แตะเมนูจุด 3 จุดมุมขวาบน &gt; เพิ่มลงในหน้าจอหลัก / ติดตั้งแอป
                    </li>
                  </ol>
                )}
              </div>

              {/* Direct Logo Download + Close */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <a
                  href="/logo.png"
                  download="bkk-rail-cozy-date-logo.png"
                  className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FFF0ED] hover:bg-[#FFE3DD] text-[#B85D59] text-xs font-semibold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>ดาวน์โหลดโลโก้ PNG</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowGuideModal(false)}
                  className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#3A2E2B] hover:bg-[#52423E] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  เข้าใจแล้ว
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
