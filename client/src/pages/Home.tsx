/* Void Alchemy Design — Home Page
   Hero: full-viewport pandora box image + floating particles
   Sections: staggered preview cards for Reviews, Novel, Articles */

import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { useStore } from '@/hooks/useStore';
import { ChevronRight, Star, BookOpen, Scroll } from 'lucide-react';


function StarRating({ score }: { score: number }) {
  const stars = Math.round(score / 2);
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i <= stars ? 'star-filled fill-current' : 'star-empty'}`}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const { t, isRTL, lang } = useLanguage();
  const { reviews, novels, chapters, articles } = useStore();

  const latestReviews = reviews.slice(0, 3);
  const latestNovels = novels.slice(0, 2);
  const latestArticles = articles.slice(0, 3);

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className="min-h-screen">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse 90% 70% at 50% 10%, oklch(0.15 0.04 285) 0%, oklch(0.07 0.016 285) 60%, oklch(0.05 0.01 285) 100%)',
        }}
      >
        {/* Bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[oklch(0.07_0.016_285)]" />

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-[oklch(0.72_0.15_75)]"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.6 + 0.1,
                animation: `float-particle ${4 + Math.random() * 6}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 4}s`,
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 container text-center">
          <div className="max-w-3xl mx-auto">
            {/* Ornamental top */}
            <div className="flex items-center justify-center gap-3 mb-6 animate-fade-in">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-[oklch(0.72_0.15_75/0.6)]" />
              <span className="text-[oklch(0.72_0.15_75)] text-xs font-['Cinzel'] tracking-[0.3em] uppercase">
                {lang === 'ar' ? 'مرحباً بك في' : 'Welcome to'}
              </span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-[oklch(0.72_0.15_75/0.6)]" />
            </div>

            <h1
              className="font-['Playfair_Display'] text-5xl md:text-7xl font-800 leading-tight mb-4 animate-fade-in-up"
              style={{ animationDelay: '0.1s', opacity: 0, animationFillMode: 'forwards' }}
            >
              {lang === 'ar' ? (
                <span className="font-['Scheherazade_New'] gold-text">صندوق أراغون المتناقض</span>
              ) : (
                <>
                  <span className="gold-text">Aragon's</span>
                  <br />
                  <span className="text-[oklch(0.92_0.02_85)]">Paradox Box</span>
                </>
              )}
            </h1>

            <p
              className="text-[oklch(0.72_0.015_85)] text-lg md:text-xl mb-10 leading-relaxed animate-fade-in-up"
              style={{ animationDelay: '0.25s', opacity: 0, animationFillMode: 'forwards' }}
            >
              {t('hero.desc')}
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
              style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}
            >
              <Link
                href="/reviews"
                className="glow-btn px-8 py-3.5 rounded-sm text-sm inline-flex items-center gap-2 justify-center"
              >
                <Star className="w-4 h-4" />
                {t('hero.cta.reviews')}
              </Link>
              <Link
                href="/novel"
                className="px-8 py-3.5 rounded-sm text-sm border border-[oklch(0.72_0.15_75/0.4)] text-[oklch(0.82_0.15_78)] hover:bg-[oklch(0.72_0.15_75/0.08)] hover:border-[oklch(0.72_0.15_75/0.7)] transition-all duration-300 inline-flex items-center gap-2 justify-center font-['Cinzel'] tracking-wider"
              >
                <BookOpen className="w-4 h-4" />
                {t('hero.cta.novel')}
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '1s' }}>
          <span className="text-[oklch(0.45_0.01_85)] text-xs font-['Cinzel'] tracking-widest">اسحب للأسفل</span>
          <div className="w-px h-12 bg-gradient-to-b from-[oklch(0.72_0.15_75/0.5)] to-transparent" />
        </div>
      </section>

      {/* ── Game Reviews Preview ─────────────────────────────────────── */}
      <section className="py-24 relative">
        <div className="container">
          <div className="flex items-end justify-between mb-12 gap-4 flex-wrap">
            <div>
              <div className="text-[oklch(0.72_0.15_75)] text-xs font-['Cinzel'] tracking-[0.25em] uppercase mb-3">
                {lang === 'ar' ? '— المراجعات' : '— Reviews'}
              </div>
              <h2 className={`text-3xl md:text-4xl font-800 text-[oklch(0.92_0.02_85)] ${isRTL ? 'font-["Scheherazade_New"]' : 'font-["Playfair_Display"]'}`}>
                {t('section.reviews.title')}
              </h2>
              <p className="text-[oklch(0.55_0.01_85)] mt-2 text-sm">{t('section.reviews.subtitle')}</p>
            </div>
            <Link
              href="/reviews"
              className="flex items-center gap-2 text-[oklch(0.72_0.15_75)] text-sm hover:text-[oklch(0.82_0.18_78)] transition-colors font-['Cinzel'] tracking-wider group"
            >
              {lang === 'ar' ? 'عرض الكل' : 'View All'}
              <ChevronRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isRTL ? 'rotate-180' : ''}`} />
            </Link>
          </div>

          {/* Review cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestReviews.map((review, i) => (
              <Link
                key={review.id}
                href={`/reviews/${review.id}`}
                className="mystical-card rounded-sm overflow-hidden group block"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={review.coverImage}
                    alt={review.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.07_0.016_285)] via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 score-ring">
                    {review.score}
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="genre-badge">{review.genre}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className={`text-lg font-700 text-[oklch(0.92_0.02_85)] mb-1 ${isRTL ? 'font-["Scheherazade_New"]' : 'font-["Playfair_Display"]'}`}>
                    {isRTL ? review.titleAr : review.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <StarRating score={review.score} />
                    <span className="text-xs text-[oklch(0.45_0.01_85)] font-['Cinzel']">{review.platform}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Novel Preview ─────────────────────────────────────────────── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, oklch(0.10 0.025 288) 0%, oklch(0.07 0.016 285) 100%)' }}
      >
        <div className="absolute inset-0 border-y border-[oklch(0.72_0.15_75/0.06)]" />
        <div className="relative z-10 container">
          <div className="flex items-end justify-between mb-10 gap-4 flex-wrap">
            <div>
              <div className="text-[oklch(0.72_0.15_75)] text-xs font-['Cinzel'] tracking-[0.25em] uppercase mb-3">— الروايات</div>
              <h2 className="font-['Scheherazade_New'] text-3xl md:text-4xl font-800 text-[oklch(0.92_0.02_85)]">
                {t('section.novel.title')}
              </h2>
              <p className="text-[oklch(0.60_0.01_85)] mt-2 text-sm">{t('section.novel.subtitle')}</p>
            </div>
            <Link href="/novel" className="flex items-center gap-2 text-[oklch(0.72_0.15_75)] text-sm hover:text-[oklch(0.82_0.18_78)] transition-colors font-['Cinzel'] tracking-wider group">
              عرض الكل
              <ChevronRight className="w-4 h-4 rotate-180 transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
            {latestNovels.map(novel => (
              <Link key={novel.id} href="/novel" className="mystical-card rounded-sm p-6 group block">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-16 rounded-sm bg-[oklch(0.72_0.15_75/0.08)] border border-[oklch(0.72_0.15_75/0.25)] flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5 text-[oklch(0.72_0.15_75/0.6)]" />
                  </div>
                  <div>
                    <h3 className="font-['Scheherazade_New'] text-lg font-700 text-[oklch(0.92_0.02_85)] mb-1 group-hover:text-[oklch(0.82_0.18_78)] transition-colors">
                      {novel.title}
                    </h3>
                    {novel.description && (
                      <p className="text-xs text-[oklch(0.55_0.01_85)] line-clamp-2 leading-relaxed">{novel.description}</p>
                    )}
                    <span className="text-xs text-[oklch(0.45_0.01_85)] font-['Cinzel'] mt-2 block">
                      {chapters.filter(c => c.novelId === novel.id).length} فصل
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Articles Preview ──────────────────────────────────────────── */}
      <section className="py-24 relative">
        <div className="container">
          <div className="flex items-end justify-between mb-12 gap-4 flex-wrap">
            <div>
              <div className="text-[oklch(0.72_0.15_75)] text-xs font-['Cinzel'] tracking-[0.25em] uppercase mb-3">
                {lang === 'ar' ? '— المقالات' : '— Articles'}
              </div>
              <h2 className={`text-3xl md:text-4xl font-800 text-[oklch(0.92_0.02_85)] ${isRTL ? 'font-["Scheherazade_New"]' : 'font-["Playfair_Display"]'}`}>
                {t('section.articles.title')}
              </h2>
              <p className="text-[oklch(0.55_0.01_85)] mt-2 text-sm">{t('section.articles.subtitle')}</p>
            </div>
            <Link
              href="/articles"
              className="flex items-center gap-2 text-[oklch(0.72_0.15_75)] text-sm hover:text-[oklch(0.82_0.18_78)] transition-colors font-['Cinzel'] tracking-wider group"
            >
              {lang === 'ar' ? 'عرض الكل' : 'View All'}
              <ChevronRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isRTL ? 'rotate-180' : ''}`} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestArticles.map((article, i) => (
              <Link
                key={article.id}
                href={`/articles/${article.id}`}
                className="mystical-card rounded-sm overflow-hidden group block"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.07_0.016_285)] via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <div className="flex gap-2 mb-3 flex-wrap">
                    {article.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="genre-badge">{tag}</span>
                    ))}
                  </div>
                  <h3 className={`text-base font-700 text-[oklch(0.92_0.02_85)] mb-2 line-clamp-2 ${isRTL ? 'font-["Scheherazade_New"]' : 'font-["Playfair_Display"]'}`}>
                    {isRTL ? article.titleAr : article.title}
                  </h3>
                  <p className="text-xs text-[oklch(0.55_0.01_85)] line-clamp-2">
                    {isRTL ? article.excerptAr : article.excerpt}
                  </p>
                  <div className="flex items-center gap-2 mt-3 text-xs text-[oklch(0.45_0.01_85)]">
                    <Scroll className="w-3 h-3" />
                    <span>{article.author}</span>
                    <span>·</span>
                    <span>{new Date(article.createdAt).toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────── */}
      <section
        className="py-20 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, oklch(0.11 0.03 282) 0%, oklch(0.07 0.016 285) 50%, oklch(0.10 0.02 290) 100%)',
        }}
      >
        <div className="absolute inset-0 border-y border-[oklch(0.72_0.15_75/0.06)]" />
        <div className="relative z-10 container text-center">
          <div className="arcane-divider mb-12 max-w-xs mx-auto" />
          <h2 className={`text-3xl md:text-5xl font-800 mb-4 ${isRTL ? 'font-["Scheherazade_New"]' : 'font-["Playfair_Display"]'}`}>
            <span className="gold-text">{lang === 'ar' ? 'افتح الصندوق' : 'Open the Box'}</span>
          </h2>
          <p className="text-[oklch(0.60_0.01_85)] mb-8 max-w-md mx-auto">
            {lang === 'ar'
              ? 'استكشف عوالم لا نهاية لها من الألعاب والقصص والأفكار.'
              : 'Explore endless worlds of games, stories, and ideas.'}
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/reviews" className="glow-btn px-6 py-3 rounded-sm text-sm inline-flex items-center gap-2">
              <Star className="w-4 h-4" /> {t('nav.reviews')}
            </Link>
            <Link href="/articles" className="px-6 py-3 rounded-sm text-sm border border-[oklch(0.72_0.15_75/0.4)] text-[oklch(0.82_0.15_78)] hover:bg-[oklch(0.72_0.15_75/0.08)] transition-all font-['Cinzel'] tracking-wider inline-flex items-center gap-2">
              <Scroll className="w-4 h-4" /> {t('nav.articles')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
