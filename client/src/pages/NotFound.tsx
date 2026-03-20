import { Link } from 'wouter';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center">
        <div className="font-['Cinzel'] text-8xl font-900 gold-text mb-4 opacity-30">404</div>
        <h1 className="text-2xl font-['Scheherazade_New'] font-800 text-[oklch(0.92_0.02_85)] mb-3">
          ضللت الطريق في الفراغ
        </h1>
        <p className="text-[oklch(0.50_0.01_85)] mb-8 text-sm">
          هذه الصفحة غير موجودة في هذا البُعد.
        </p>
        <Link
          href="/"
          className="glow-btn px-6 py-3 rounded-sm text-sm inline-flex items-center gap-2"
        >
          → العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}
