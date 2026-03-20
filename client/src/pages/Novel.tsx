/* صفحة الروايات — قائمة روايات + قارئ فصول */

import { useState } from 'react';
import { useStore, Novel as NovelType } from '@/hooks/useStore';
import { ChevronLeft, ChevronRight, BookOpen, List, X, ArrowRight } from 'lucide-react';

const NOVEL_BG_STYLE = {
  background: 'linear-gradient(180deg, oklch(0.11 0.025 286) 0%, oklch(0.07 0.016 285) 100%)',
};

// ─── بطاقة الرواية ────────────────────────────────────────────────────────────

function NovelCard({ novel, chapterCount, onOpen }: { novel: NovelType; chapterCount: number; onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="mystical-card rounded-sm p-6 text-right w-full group transition-all hover:scale-[1.02]"
    >
      <div className="flex items-start gap-4">
        <div className="w-14 h-20 rounded-sm bg-[oklch(0.72_0.15_75/0.1)] border border-[oklch(0.72_0.15_75/0.3)] flex items-center justify-center shrink-0">
          <BookOpen className="w-6 h-6 text-[oklch(0.72_0.15_75/0.6)]" />
        </div>
        <div className="flex-1 text-right">
          <h3 className="font-['Scheherazade_New'] text-xl font-700 text-[oklch(0.92_0.02_85)] mb-2 group-hover:text-[oklch(0.82_0.18_78)] transition-colors">
            {novel.title}
          </h3>
          {novel.description && (
            <p className="text-sm text-[oklch(0.55_0.01_85)] leading-relaxed mb-3 line-clamp-2">
              {novel.description}
            </p>
          )}
          <div className="flex items-center gap-3 text-xs text-[oklch(0.45_0.01_85)] font-['Cinzel']">
            <span>{chapterCount} فصل</span>
            <span>·</span>
            <span className="text-[oklch(0.72_0.15_75)] flex items-center gap-1 group-hover:gap-2 transition-all">
              اقرأ الرواية <ArrowRight className="w-3 h-3 rotate-180" />
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

// ─── قارئ الفصول ──────────────────────────────────────────────────────────────

function ChapterReader({ novelId, novelTitle, onBack }: { novelId: string; novelTitle: string; onBack: () => void }) {
  const { chapters } = useStore();
  const sorted = chapters
    .filter(c => c.novelId === novelId)
    .sort((a, b) => a.chapterNumber - b.chapterNumber);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [tocOpen, setTocOpen] = useState(false);

  const current = sorted[currentIdx];

  const goTo = (idx: number) => {
    setCurrentIdx(idx);
    setTocOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (sorted.length === 0) {
    return (
      <div dir="rtl">
        <button onClick={onBack} className="flex items-center gap-2 text-xs text-[oklch(0.72_0.15_75)] hover:text-[oklch(0.82_0.18_78)] transition-colors font-['Cinzel'] tracking-wider mb-8">
          <ChevronLeft className="w-4 h-4 rotate-180" />
          العودة للروايات
        </button>
        <div className="text-center py-20 text-[oklch(0.45_0.01_85)] font-['Cinzel'] tracking-wider">
          لا توجد فصول بعد. القصة تنتظر.
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl">
      {/* رأس القارئ */}
      <div className="flex items-center justify-between mb-8 gap-4">
        <button onClick={onBack} className="flex items-center gap-2 text-xs text-[oklch(0.72_0.15_75)] hover:text-[oklch(0.82_0.18_78)] transition-colors font-['Cinzel'] tracking-wider">
          <ChevronLeft className="w-4 h-4 rotate-180" />
          {novelTitle}
        </button>
        <button
          onClick={() => setTocOpen(true)}
          className="flex items-center gap-2 text-sm text-[oklch(0.60_0.01_85)] hover:text-[oklch(0.92_0.02_85)] transition-colors font-['Cinzel'] tracking-wider"
        >
          <List className="w-4 h-4" />
          الفصول
        </button>
      </div>

      {/* شريط التنقل */}
      <div className="flex items-center justify-between mb-6 gap-4">
        <button
          onClick={() => currentIdx > 0 && goTo(currentIdx - 1)}
          disabled={currentIdx === 0}
          className={`flex items-center gap-2 text-sm font-['Cinzel'] tracking-wider transition-colors ${
            currentIdx === 0 ? 'text-[oklch(0.30_0.01_285)] cursor-not-allowed' : 'text-[oklch(0.72_0.15_75)] hover:text-[oklch(0.82_0.18_78)]'
          }`}
        >
          <ChevronLeft className="w-4 h-4 rotate-180" />
          <span className="hidden sm:inline">الفصل التالي</span>
        </button>

        <span className="text-xs text-[oklch(0.40_0.01_85)] font-['Cinzel']">
          {currentIdx + 1} / {sorted.length}
        </span>

        <button
          onClick={() => currentIdx < sorted.length - 1 && goTo(currentIdx + 1)}
          disabled={currentIdx === sorted.length - 1}
          className={`flex items-center gap-2 text-sm font-['Cinzel'] tracking-wider transition-colors ${
            currentIdx === sorted.length - 1 ? 'text-[oklch(0.30_0.01_285)] cursor-not-allowed' : 'text-[oklch(0.72_0.15_75)] hover:text-[oklch(0.82_0.18_78)]'
          }`}
        >
          <span className="hidden sm:inline">الفصل السابق</span>
          <ChevronRight className="w-4 h-4 rotate-180" />
        </button>
      </div>

      {/* شريط التقدم */}
      <div className="h-0.5 bg-[oklch(0.20_0.01_285)] rounded-full mb-10 overflow-hidden">
        <div
          className="h-full bg-gradient-to-l from-[oklch(0.72_0.15_75)] to-[oklch(0.55_0.12_75)] transition-all duration-500"
          style={{ width: `${((currentIdx + 1) / sorted.length) * 100}%` }}
        />
      </div>

      {/* محتوى الفصل */}
      <div className="mystical-card rounded-sm p-8 md:p-12 max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-[oklch(0.72_0.15_75)] text-xs font-['Cinzel'] tracking-[0.3em] uppercase mb-3">
            الفصل {current.chapterNumber}
          </div>
          <h2 className="font-['Scheherazade_New'] text-2xl md:text-3xl font-800 text-[oklch(0.92_0.02_85)]">
            {current.title}
          </h2>
          <div className="arcane-divider mt-6 max-w-xs mx-auto" />
        </div>

        <div
          className="novel-text novel-html"
          dir="rtl"
          dangerouslySetInnerHTML={{ __html: current.content }}
        />

        <div className="arcane-divider mt-10 mb-8" />
        <div className="flex items-center justify-between">
          <button
            onClick={() => currentIdx > 0 && goTo(currentIdx - 1)}
            disabled={currentIdx === 0}
            className={`flex items-center gap-2 text-sm font-['Cinzel'] tracking-wider transition-colors ${
              currentIdx === 0 ? 'text-[oklch(0.30_0.01_285)] cursor-not-allowed' : 'text-[oklch(0.72_0.15_75)] hover:text-[oklch(0.82_0.18_78)]'
            }`}
          >
            <ChevronLeft className="w-4 h-4 rotate-180" />
            الفصل التالي
          </button>
          <button
            onClick={() => currentIdx < sorted.length - 1 && goTo(currentIdx + 1)}
            disabled={currentIdx === sorted.length - 1}
            className={`flex items-center gap-2 text-sm font-['Cinzel'] tracking-wider transition-colors ${
              currentIdx === sorted.length - 1 ? 'text-[oklch(0.30_0.01_285)] cursor-not-allowed' : 'text-[oklch(0.72_0.15_75)] hover:text-[oklch(0.82_0.18_78)]'
            }`}
          >
            الفصل السابق
            <ChevronRight className="w-4 h-4 rotate-180" />
          </button>
        </div>
      </div>

      {/* مودال جدول المحتويات */}
      {tocOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setTocOpen(false)}>
          <div className="absolute inset-0 bg-[oklch(0_0_0/0.7)] backdrop-blur-sm" />
          <div
            className="relative glass-panel rounded-sm w-full max-w-md max-h-[70vh] overflow-hidden animate-fade-in-up"
            onClick={e => e.stopPropagation()}
            dir="rtl"
          >
            <div className="flex items-center justify-between p-6 border-b border-[oklch(0.72_0.15_75/0.15)]">
              <h3 className="font-['Cinzel'] text-sm tracking-widest text-[oklch(0.72_0.15_75)] uppercase flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                الفصول
              </h3>
              <button onClick={() => setTocOpen(false)} className="text-[oklch(0.55_0.01_85)] hover:text-[oklch(0.92_0.02_85)] transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto max-h-[50vh] p-4">
              {sorted.map((ch, idx) => (
                <button
                  key={ch.id}
                  onClick={() => goTo(idx)}
                  className={`w-full text-right px-4 py-3 rounded-sm mb-1 transition-all flex items-center gap-3 ${
                    idx === currentIdx
                      ? 'bg-[oklch(0.72_0.15_75/0.15)] text-[oklch(0.82_0.18_78)]'
                      : 'text-[oklch(0.65_0.01_85)] hover:bg-[oklch(0.72_0.15_75/0.08)] hover:text-[oklch(0.92_0.02_85)]'
                  }`}
                >
                  <span className="text-xs font-['Cinzel'] text-[oklch(0.72_0.15_75)] w-6 shrink-0 text-center">{ch.chapterNumber}</span>
                  <span className="font-['Scheherazade_New'] text-sm">{ch.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── الصفحة الرئيسية للروايات ──────────────────────────────────────────────────

export default function Novel() {
  const { novels, chapters } = useStore();
  const [selectedNovel, setSelectedNovel] = useState<NovelType | null>(null);

  return (
    <div className="min-h-screen" dir="rtl">
      {/* رأس الصفحة */}
      <div className="relative pt-32 pb-20 overflow-hidden" style={NOVEL_BG_STYLE}>
        <div className="relative z-10 container text-center">
          <div className="text-[oklch(0.72_0.15_75)] text-xs font-['Cinzel'] tracking-[0.3em] uppercase mb-3">
            — الروايات
          </div>
          <h1 className="font-['Scheherazade_New'] text-4xl md:text-5xl font-800 text-[oklch(0.92_0.02_85)]">
            {selectedNovel ? selectedNovel.title : 'الرواية الخيالية'}
          </h1>
          {!selectedNovel && (
            <p className="text-[oklch(0.55_0.01_85)] mt-3">حكاية منسوجة من الظل والذهب</p>
          )}
        </div>
      </div>

      <div className="container py-12">
        {/* قائمة الروايات */}
        {!selectedNovel && (
          <div className="max-w-2xl mx-auto">
            {novels.length === 0 ? (
              <div className="text-center py-20 text-[oklch(0.45_0.01_85)] font-['Cinzel'] tracking-wider">
                لا توجد روايات بعد. القصة تنتظر.
              </div>
            ) : (
              <div className="space-y-4">
                {novels.map(novel => (
                  <NovelCard
                    key={novel.id}
                    novel={novel}
                    chapterCount={chapters.filter(c => c.novelId === novel.id).length}
                    onOpen={() => setSelectedNovel(novel)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* قارئ الفصول */}
        {selectedNovel && (
          <ChapterReader
            novelId={selectedNovel.id}
            novelTitle={selectedNovel.title}
            onBack={() => setSelectedNovel(null)}
          />
        )}
      </div>
    </div>
  );
}
