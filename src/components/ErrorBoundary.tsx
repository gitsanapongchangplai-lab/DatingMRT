import { Component, ErrorInfo, ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: ''
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let friendly = 'เกิดข้อผิดพลาดระหว่างเชื่อมต่อข้อมูล กรุณาลองโหลดหน้าใหม่อีกครั้ง';
    if (error.message.includes('Quota exceeded')) {
      friendly = 'โควต้าการใช้งานฐานข้อมูลวันนี้เต็มแล้ว ระบบจะรีเซ็ตใหม่ในวันพรุ่งนี้ครับ';
    } else if (error.message.includes('Missing or insufficient permissions')) {
      friendly = 'สิทธิ์การเข้าถึงข้อมูลไม่ถูกต้อง กรุณาลองเข้าสู่ระบบใหม่อีกครั้งครับ';
    }
    return { hasError: true, message: friendly };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-[28px] border border-[#EFE7DD] p-7 text-center shadow-sm space-y-4">
            <img
              src="/logo.png"
              alt="BKK Rail Cozy Date"
              className="w-14 h-14 mx-auto rounded-2xl object-cover shadow-xs"
            />
            <h1 className="text-lg font-bold text-[#3A2E2B]">ขออภัย ระบบสะดุดชั่วคราว</h1>
            <p className="text-sm text-[#786964] leading-relaxed">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#D97A76] hover:bg-[#C26460] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>โหลดหน้าใหม่</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
