/* Void Alchemy Design — Articles & Blog */

import { useParams, Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { useStore } from '@/hooks/useStore';
import { ChevronLeft, Scroll, Calendar, Tag } from 'lucide-react';


// ─── Article Detail ───────────────────────────────────────────────────────────

export function ArticleDetail() {
  const { id } = useParams<{ id: string }>();
  const { t, isRTL, lang } = useLanguage();
  const { articles } = useStore();
  const article = articles.find(a => a.id === id);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center" dir={isRTL ? 'rtl' : 'ltr'}>
        <div className="text-center">
          <p className="text-[oklch(0.55_0.01_85)] mb-4">المقال غير موجود.</p>
          <Link href="/articles" className="text-[oklch(0.72_0.15_75)] hover:text-[oklch(0.82_0.18_78)] font-['Cinzel'] text-sm">
            ← {t('article.back')}
          </Link>
        </div>
      </div>
    );
  }

  const title = isRTL ? article.titleAr : article.title;
  const content = isRTL ? article.contentAr : article.content;

  return (
    <div className="min-h-screen" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero */}
      <div className="relative h-[50vh] min-h-[350px] overflow-hidden">
        <img src={article.coverImage} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.07_0.016_285)] via-[oklch(0.07_0.016_285/0.5)] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container pb-10">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-[oklch(0.72_0.15_75)] text-sm mb-6 hover:text-[oklch(0.82_0.18_78)] transition-colors font-['Cinzel'] tracking-wider"
          >
            <ChevronLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
            {t('article.back')}
          </Link>
          <div className="flex gap-2 mb-3 flex-wrap">
            {article.tags.map(tag => (
              <span key={tag} className="genre-badge">{tag}</span>
            ))}
          </div>
          <h1 className={`text-3xl md:text-4xl font-800 text-[oklch(0.92_0.02_85)] max-w-3xl ${isRTL ? 'font-["Scheherazade_New"]' : 'font-["Playfair_Display"]'}`}>
            {title}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="container py-12">
        <div className="max-w-3xl mx-auto">
          {/* Meta */}
          <div className="flex items-center gap-6 mb-10 text-xs text-[oklch(0.50_0.01_85)] flex-wrap">
            <span className="flex items-center gap-1.5">
              <Scroll className="w-3.5 h-3.5 text-[oklch(0.72_0.15_75)]" />
              {t('article.by')} <strong className="text-[oklch(0.72_0.15_75)] ms-1">{article.author}</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[oklch(0.72_0.15_75)]" />
              {new Date(article.createdAt).toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US', {
                year: 'numeric', month: 'long', day: 'numeric'
              })}
            </span>
          </div>

          {/* Article text */}
          <div className="novel-text whitespace-pre-line mb-12">
            {content}
          </div>

          {/* Tags */}
          <div className="arcane-divider mb-8" />
          <div className="flex items-center gap-3 flex-wrap">
            <Tag className="w-4 h-4 text-[oklch(0.72_0.15_75)]" />
            {article.tags.map(tag => (
              <span key={tag} className="genre-badge">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Articles List ────────────────────────────────────────────────────────────

export default function Articles() {
  const { t, isRTL, lang } = useLanguage();
  const { articles } = useStore();

  return (
    <div className="min-h-screen" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div
        className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: 'linear-gradient(180deg, oklch(0.11 0.025 290) 0%, oklch(0.07 0.016 285) 100%)' }}
      >
        <div className="relative z-10 container text-center">
          <div className="text-[oklch(0.72_0.15_75)] text-xs font-['Cinzel'] tracking-[0.3em] uppercase mb-3">
            {lang === 'ar' ? '— المقالات' : '— Articles'}
          </div>
          <h1 className={`text-4xl md:text-5xl font-800 text-[oklch(0.92_0.02_85)] ${isRTL ? 'font-["Scheherazade_New"]' : 'font-["Playfair_Display"]'}`}>
            {t('section.articles.title')}
          </h1>
          <p className="text-[oklch(0.55_0.01_85)] mt-3">{t('section.articles.subtitle')}</p>
        </div>
      </div>

      <div className="container py-12">
        {articles.length === 0 ? (
          <div className="text-center py-20 text-[oklch(0.45_0.01_85)] font-['Cinzel'] tracking-wider">
            {t('article.no_articles')}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map(article => (
              <Link
                key={article.id}
                href={`/articles/${article.id}`}
                className="mystical-card rounded-sm overflow-hidden group block"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.coverImage}
                    alt={isRTL ? article.titleAr : article.title}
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
                  <h3 className={`text-lg font-700 text-[oklch(0.92_0.02_85)] mb-2 line-clamp-2 ${isRTL ? 'font-["Scheherazade_New"]' : 'font-["Playfair_Display"]'}`}>
                    {isRTL ? article.titleAr : article.title}
                  </h3>
                  <p className="text-sm text-[oklch(0.55_0.01_85)] line-clamp-3 mb-4">
                    {isRTL ? article.excerptAr : article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-[oklch(0.45_0.01_85)]">
                    <span className="flex items-center gap-1.5">
                      <Scroll className="w-3 h-3" />
                      {article.author}
                    </span>
                    <span>
                      {new Date(article.createdAt).toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US', {
                        month: 'short', day: 'numeric', year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[oklch(0.72_0.15_75/0.1)]">
                    <span className="text-xs text-[oklch(0.72_0.15_75)] font-['Cinzel'] tracking-wider group-hover:text-[oklch(0.82_0.18_78)] transition-colors">
                      {t('article.read_more')} →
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
