/* Void Alchemy Design — Game Reviews Page */

import { useState } from 'react';
import { Link, useParams } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { useStore } from '@/hooks/useStore';
import { Star, ChevronLeft, ChevronRight, Check, X as XIcon } from 'lucide-react';


function StarRating({ score, large = false }: { score: number; large?: boolean }) {
  const stars = Math.round(score / 2);
  const size = large ? 'w-5 h-5' : 'w-3.5 h-3.5';
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} className={`${size} ${i <= stars ? 'star-filled fill-current' : 'star-empty'}`} />
      ))}
    </div>
  );
}

function ScoreBar({ score }: { score: number }) {
  const pct = (score / 10) * 100;
  const color = score >= 8 ? 'oklch(0.72 0.15 75)' : score >= 6 ? 'oklch(0.65 0.14 60)' : 'oklch(0.55 0.18 35)';
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-1.5 bg-[oklch(0.20_0.01_285)] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}, ${color}cc)` }}
        />
      </div>
      <span className="text-xs text-[oklch(0.60_0.01_85)] font-['Cinzel'] w-8 text-right">{score}/10</span>
    </div>
  );
}

// ─── Review Detail ────────────────────────────────────────────────────────────

export function ReviewDetail() {
  const { id } = useParams<{ id: string }>();
  const { t, isRTL, lang } = useLanguage();
  const { reviews } = useStore();
  const review = reviews.find(r => r.id === id);

  if (!review) {
    return (
      <div className="min-h-screen flex items-center justify-center" dir={isRTL ? 'rtl' : 'ltr'}>
        <div className="text-center">
          <p className="text-[oklch(0.55_0.01_85)] mb-4">المراجعة غير موجودة.</p>
          <Link href="/reviews" className="text-[oklch(0.72_0.15_75)] hover:text-[oklch(0.82_0.18_78)] font-['Cinzel'] text-sm">
            ← {t('review.back')}
          </Link>
        </div>
      </div>
    );
  }

  const title = isRTL ? review.titleAr : review.title;
  const content = isRTL ? review.contentAr : review.content;
  const verdict = isRTL ? review.verdictAr : review.verdict;

  return (
    <div className="min-h-screen" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <img src={review.coverImage} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.07_0.016_285)] via-[oklch(0.07_0.016_285/0.5)] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container pb-10">
          <Link
            href="/reviews"
            className={`inline-flex items-center gap-2 text-[oklch(0.72_0.15_75)] text-sm mb-6 hover:text-[oklch(0.82_0.18_78)] transition-colors font-['Cinzel'] tracking-wider`}
          >
            <ChevronLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
            {t('review.back')}
          </Link>
          <div className="flex items-start gap-4 flex-wrap">
            <div className="flex-1">
              <div className="flex gap-2 mb-3 flex-wrap">
                <span className="genre-badge">{review.genre}</span>
                <span className="genre-badge">{review.platform}</span>
              </div>
              <h1 className={`text-4xl md:text-5xl font-800 text-[oklch(0.92_0.02_85)] mb-3 ${isRTL ? 'font-["Scheherazade_New"]' : 'font-["Playfair_Display"]'}`}>
                {title}
              </h1>
              <StarRating score={review.score} large />
            </div>
            <div className="score-ring w-20 h-20 text-2xl">
              {review.score}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="novel-text whitespace-pre-line mb-10">
              {content}
            </div>

            {/* Verdict */}
            <div className="mystical-card rounded-sm p-6 mb-8">
              <h3 className="font-['Cinzel'] text-sm tracking-widest text-[oklch(0.72_0.15_75)] uppercase mb-3">
                {t('review.verdict')}
              </h3>
              <p className={`text-[oklch(0.88_0.015_85)] text-lg italic leading-relaxed ${isRTL ? 'font-["Scheherazade_New"]' : 'font-["Playfair_Display"]'}`}>
                "{verdict}"
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Score breakdown */}
            <div className="mystical-card rounded-sm p-6">
              <h3 className="font-['Cinzel'] text-xs tracking-widest text-[oklch(0.72_0.15_75)] uppercase mb-4">
                {t('review.score')}
              </h3>
              <ScoreBar score={review.score} />
            </div>

            {/* Pros */}
            <div className="mystical-card rounded-sm p-6">
              <h3 className="font-['Cinzel'] text-xs tracking-widest text-[oklch(0.72_0.15_75)] uppercase mb-4">
                {t('review.pros')}
              </h3>
              <ul className="space-y-2">
                {review.pros.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[oklch(0.80_0.015_85)]">
                    <Check className="w-4 h-4 text-[oklch(0.65_0.15_145)] mt-0.5 shrink-0" />
                    {pro}
                  </li>
                ))}
              </ul>
            </div>

            {/* Cons */}
            <div className="mystical-card rounded-sm p-6">
              <h3 className="font-['Cinzel'] text-xs tracking-widest text-[oklch(0.72_0.15_75)] uppercase mb-4">
                {t('review.cons')}
              </h3>
              <ul className="space-y-2">
                {review.cons.map((con, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[oklch(0.80_0.015_85)]">
                    <XIcon className="w-4 h-4 text-[oklch(0.60_0.22_25)] mt-0.5 shrink-0" />
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Reviews List ─────────────────────────────────────────────────────────────

export default function Reviews() {
  const { t, isRTL, lang } = useLanguage();
  const { reviews } = useStore();
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [search, setSearch] = useState('');

  const genres = ['all', ...Array.from(new Set(reviews.map(r => r.genre)))];

  const filtered = reviews.filter(r => {
    const matchGenre = selectedGenre === 'all' || r.genre === selectedGenre;
    const q = search.toLowerCase();
    const matchSearch = !q || r.title.toLowerCase().includes(q) || r.titleAr.includes(q);
    return matchGenre && matchSearch;
  });

  return (
    <div className="min-h-screen" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Page header */}
      <div
        className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: 'linear-gradient(180deg, oklch(0.11 0.025 282) 0%, oklch(0.07 0.016 285) 100%)' }}
      >
        <div className="relative z-10 container text-center">
          <div className="text-[oklch(0.72_0.15_75)] text-xs font-['Cinzel'] tracking-[0.3em] uppercase mb-3">
            {lang === 'ar' ? '— المراجعات' : '— Reviews'}
          </div>
          <h1 className={`text-4xl md:text-5xl font-800 text-[oklch(0.92_0.02_85)] ${isRTL ? 'font-["Scheherazade_New"]' : 'font-["Playfair_Display"]'}`}>
            {t('section.reviews.title')}
          </h1>
          <p className="text-[oklch(0.55_0.01_85)] mt-3">{t('section.reviews.subtitle')}</p>
        </div>
      </div>

      <div className="container py-12">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <input
            type="text"
            placeholder={t('common.search')}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="admin-input rounded-sm px-4 py-2.5 text-sm flex-1 max-w-xs"
          />
          <div className="flex gap-2 flex-wrap">
            {genres.map(g => (
              <button
                key={g}
                onClick={() => setSelectedGenre(g)}
                className={`px-4 py-2 text-xs font-['Cinzel'] tracking-wider rounded-sm border transition-all ${
                  selectedGenre === g
                    ? 'border-[oklch(0.72_0.15_75)] bg-[oklch(0.72_0.15_75/0.15)] text-[oklch(0.82_0.18_78)]'
                    : 'border-[oklch(0.72_0.15_75/0.2)] text-[oklch(0.55_0.01_85)] hover:border-[oklch(0.72_0.15_75/0.4)] hover:text-[oklch(0.72_0.15_75)]'
                }`}
              >
                {g === 'all' ? (lang === 'ar' ? 'الكل' : 'All') : g}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-[oklch(0.45_0.01_85)] font-['Cinzel'] tracking-wider">
            {t('review.no_reviews')}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(review => (
              <Link
                key={review.id}
                href={`/reviews/${review.id}`}
                className="mystical-card rounded-sm overflow-hidden group block"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={review.coverImage}
                    alt={isRTL ? review.titleAr : review.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.07_0.016_285)] via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 score-ring">
                    {review.score}
                  </div>
                  <div className="absolute bottom-3 left-3 flex gap-2">
                    <span className="genre-badge">{review.genre}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className={`text-lg font-700 text-[oklch(0.92_0.02_85)] mb-2 ${isRTL ? 'font-["Scheherazade_New"]' : 'font-["Playfair_Display"]'}`}>
                    {isRTL ? review.titleAr : review.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <StarRating score={review.score} />
                    <span className="text-xs text-[oklch(0.45_0.01_85)] font-['Cinzel']">{review.platform}</span>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[oklch(0.72_0.15_75/0.1)]">
                    <span className="text-xs text-[oklch(0.72_0.15_75)] font-['Cinzel'] tracking-wider group-hover:text-[oklch(0.82_0.18_78)] transition-colors">
                      {t('review.read_more')} →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
