/**
 * useStore — Unified data layer
 *
 * Strategy:
 *  - If VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY are set → Supabase (cloud, production)
 *  - Otherwise → localStorage (local dev / offline fallback)
 *
 * All CRUD methods return Promise<void> and throw on error.
 * Components should wrap calls in try/catch and show toast feedback.
 */

import { useState, useEffect } from 'react';
import { nanoid } from 'nanoid';
import { supabase } from '@/lib/supabase';

const USE_SUPABASE = !!supabase;

// ─── Types ────────────────────────────────────────────────────────────────────

export interface GameReview {
  id: string;
  title: string;
  titleAr: string;
  coverImage: string;
  score: number;
  genre: string;
  platform: string;
  content: string;
  contentAr: string;
  verdict: string;
  verdictAr: string;
  pros: string[];
  cons: string[];
  createdAt: string;
}

export interface Novel {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  createdAt: string;
}

export interface NovelChapter {
  id: string;
  novelId: string;
  chapterNumber: number;
  title: string;
  content: string; // HTML
  createdAt: string;
}

export interface Article {
  id: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  content: string;
  contentAr: string;
  coverImage: string;
  author: string;
  tags: string[];
  createdAt: string;
}

// ─── Supabase row → TypeScript mappers ────────────────────────────────────────

function mapReview(r: any): GameReview {
  return {
    id: r.id,
    title: r.title,
    titleAr: r.title,
    coverImage: r.cover_image ?? '',
    score: r.score,
    genre: r.genre,
    platform: r.platform,
    content: r.content,
    contentAr: r.content,
    verdict: r.verdict ?? '',
    verdictAr: r.verdict ?? '',
    pros: r.pros ?? [],
    cons: r.cons ?? [],
    createdAt: r.created_at,
  };
}

function mapNovel(r: any): Novel {
  return {
    id: r.id,
    title: r.title,
    description: r.description ?? '',
    coverImage: r.cover_image ?? '',
    createdAt: r.created_at,
  };
}

function mapChapter(r: any): NovelChapter {
  return {
    id: r.id,
    novelId: r.novel_id,
    chapterNumber: r.chapter_number,
    title: r.title,
    content: r.content,
    createdAt: r.created_at,
  };
}

function mapArticle(r: any): Article {
  return {
    id: r.id,
    title: r.title,
    titleAr: r.title,
    excerpt: r.excerpt ?? '',
    excerptAr: r.excerpt ?? '',
    content: r.content,
    contentAr: r.content,
    coverImage: r.cover_image ?? '',
    author: r.author,
    tags: r.tags ?? [],
    createdAt: r.created_at,
  };
}

// ─── Default seed data (localStorage mode only) ───────────────────────────────

const DEFAULT_NOVEL_ID = 'aragon-novel-001';

const defaultReviews: GameReview[] = [
  {
    id: nanoid(),
    title: 'Elden Ring',
    titleAr: 'إلدن رينج',
    coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=80',
    score: 9.5,
    genre: 'Action RPG',
    platform: 'PC / PS5 / Xbox',
    content: `إلدن رينج هو تحفة فرومسوفتوير الفنية — لعبة أكشن آر بي جي مفتوحة العالم تمزج بشكل رائع بين القتال الصعب المميز للاستوديو وإحساس غير مسبوق بالاستكشاف. معارك الزعماء من بين أفضل ما في تاريخ الألعاب.`,
    contentAr: '',
    verdict: 'تحفة جيلية تعيد تعريف تصميم العالم المفتوح.',
    verdictAr: '',
    pros: ['عالم مفتوح مذهل', 'قتال عميق ومُجزٍ', 'تنوع رائع في الزعماء'],
    cons: ['منحنى تعلم حاد', 'تكرار في نهاية اللعبة'],
    createdAt: new Date('2024-01-15').toISOString(),
  },
];

const defaultNovels: Novel[] = [
  {
    id: DEFAULT_NOVEL_ID,
    title: 'صندوق أراغون المتناقض',
    description: 'حكاية خيالية تدور حول أراغون وصندوق غامض يحمل أسرار الوجود.',
    coverImage: '',
    createdAt: new Date('2024-01-01').toISOString(),
  },
];

const defaultChapters: NovelChapter[] = [
  {
    id: nanoid(),
    novelId: DEFAULT_NOVEL_ID,
    chapterNumber: 1,
    title: 'الصندوق المختوم',
    content: `<p>لم يكن للصندوق قفل.</p><p>هذا كان أول ما لاحظه أراغون حين ضغطت التاجرة العجوز عليه في يديه — برونز بارد، محفور برموز بدت تتحرك حين لم ينظر إليها مباشرة.</p><p>بقي الصندوق وحده. وكان لا يزال يتنفس.</p>`,
    createdAt: new Date('2024-01-01').toISOString(),
  },
];

const defaultArticles: Article[] = [
  {
    id: nanoid(),
    title: 'فن الصعوبة: لماذا تهم الألعاب الصعبة',
    titleAr: '',
    excerpt: 'استكشاف كيف تخلق التحدي والفشل والإتقان أكثر تجارب الألعاب معنى.',
    excerptAr: '',
    content: `هناك نوع خاص من الرضا لا يأتي إلا من التغلب على شيء بدا مستحيلاً.\n\nالألعاب التي تولّد هذا الإحساس بشكل أكثر موثوقية هي تلك التي ترفض تسهيل الأمور عليك.`,
    contentAr: '',
    coverImage: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=600&q=80',
    author: 'Aragon',
    tags: ['تصميم الألعاب', 'فلسفة'],
    createdAt: new Date('2024-02-01').toISOString(),
  },
];

// ─── localStorage layer (fallback) ────────────────────────────────────────────

const LS_KEYS = {
  reviews: 'apb_reviews',
  novels: 'apb_novels',
  chapters: 'apb_chapters_v2',
  articles: 'apb_articles',
};

function lsGet<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch { return fallback; }
}

function lsSet<T>(key: string, value: T) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

// ─── Main hook ────────────────────────────────────────────────────────────────

export function useStore() {
  const [reviews, setReviews] = useState<GameReview[]>([]);
  const [novels, setNovels] = useState<Novel[]>([]);
  const [chapters, setChapters] = useState<NovelChapter[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ── Initial load ──────────────────────────────────────────────────────────

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!USE_SUPABASE) {
        // localStorage fallback
        setReviews(lsGet(LS_KEYS.reviews, defaultReviews));
        setNovels(lsGet(LS_KEYS.novels, defaultNovels));
        setChapters(lsGet(LS_KEYS.chapters, defaultChapters));
        setArticles(lsGet(LS_KEYS.articles, defaultArticles));
        setLoading(false);
        return;
      }

      try {
        const [rv, nv, ch, ar] = await Promise.all([
          supabase!.from('game_reviews').select('*').order('created_at', { ascending: false }),
          supabase!.from('novels').select('*').order('created_at', { ascending: true }),
          supabase!.from('novel_chapters').select('*').order('chapter_number', { ascending: true }),
          supabase!.from('articles').select('*').order('created_at', { ascending: false }),
        ]);
        if (cancelled) return;
        if (rv.error) throw rv.error;
        if (nv.error) throw nv.error;
        if (ch.error) throw ch.error;
        if (ar.error) throw ar.error;

        setReviews((rv.data ?? []).map(mapReview));
        setNovels((nv.data ?? []).map(mapNovel));
        setChapters((ch.data ?? []).map(mapChapter));
        setArticles((ar.data ?? []).map(mapArticle));
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? 'فشل تحميل البيانات');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  // ── Reviews CRUD ──────────────────────────────────────────────────────────

  const addReview = async (review: Omit<GameReview, 'id' | 'createdAt'>) => {
    if (!USE_SUPABASE) {
      const item: GameReview = { ...review, id: nanoid(), createdAt: new Date().toISOString() };
      const next = [item, ...reviews];
      setReviews(next); lsSet(LS_KEYS.reviews, next);
      return;
    }
    const { data, error } = await supabase!.from('game_reviews').insert([{
      title: review.title,
      cover_image: review.coverImage || null,
      score: review.score,
      genre: review.genre,
      platform: review.platform,
      content: review.content,
      verdict: review.verdict || null,
      pros: review.pros,
      cons: review.cons,
    }]).select().single();
    if (error) throw error;
    setReviews(prev => [mapReview(data), ...prev]);
  };

  const updateReview = async (id: string, review: Partial<GameReview>) => {
    if (!USE_SUPABASE) {
      const next = reviews.map(r => r.id === id ? { ...r, ...review } : r);
      setReviews(next); lsSet(LS_KEYS.reviews, next);
      return;
    }
    const patch: any = {};
    if (review.title !== undefined) patch.title = review.title;
    if (review.coverImage !== undefined) patch.cover_image = review.coverImage || null;
    if (review.score !== undefined) patch.score = review.score;
    if (review.genre !== undefined) patch.genre = review.genre;
    if (review.platform !== undefined) patch.platform = review.platform;
    if (review.content !== undefined) patch.content = review.content;
    if (review.verdict !== undefined) patch.verdict = review.verdict || null;
    if (review.pros !== undefined) patch.pros = review.pros;
    if (review.cons !== undefined) patch.cons = review.cons;
    const { data, error } = await supabase!.from('game_reviews').update(patch).eq('id', id).select().single();
    if (error) throw error;
    setReviews(prev => prev.map(r => r.id === id ? mapReview(data) : r));
  };

  const deleteReview = async (id: string) => {
    if (!USE_SUPABASE) {
      const next = reviews.filter(r => r.id !== id);
      setReviews(next); lsSet(LS_KEYS.reviews, next);
      return;
    }
    const { error } = await supabase!.from('game_reviews').delete().eq('id', id);
    if (error) throw error;
    setReviews(prev => prev.filter(r => r.id !== id));
  };

  // ── Novels CRUD ───────────────────────────────────────────────────────────

  const addNovel = async (novel: Omit<Novel, 'id' | 'createdAt'>) => {
    if (!USE_SUPABASE) {
      const item: Novel = { ...novel, id: nanoid(), createdAt: new Date().toISOString() };
      const next = [...novels, item];
      setNovels(next); lsSet(LS_KEYS.novels, next);
      return;
    }
    const { data, error } = await supabase!.from('novels').insert([{
      title: novel.title,
      description: novel.description || null,
      cover_image: novel.coverImage || null,
    }]).select().single();
    if (error) throw error;
    setNovels(prev => [...prev, mapNovel(data)]);
  };

  const updateNovel = async (id: string, novel: Partial<Novel>) => {
    if (!USE_SUPABASE) {
      const next = novels.map(n => n.id === id ? { ...n, ...novel } : n);
      setNovels(next); lsSet(LS_KEYS.novels, next);
      return;
    }
    const patch: any = {};
    if (novel.title !== undefined) patch.title = novel.title;
    if (novel.description !== undefined) patch.description = novel.description || null;
    if (novel.coverImage !== undefined) patch.cover_image = novel.coverImage || null;
    const { data, error } = await supabase!.from('novels').update(patch).eq('id', id).select().single();
    if (error) throw error;
    setNovels(prev => prev.map(n => n.id === id ? mapNovel(data) : n));
  };

  const deleteNovel = async (id: string) => {
    if (!USE_SUPABASE) {
      const next = novels.filter(n => n.id !== id);
      setNovels(next); lsSet(LS_KEYS.novels, next);
      setChapters(prev => { const c = prev.filter(c => c.novelId !== id); lsSet(LS_KEYS.chapters, c); return c; });
      return;
    }
    // ON DELETE CASCADE handles chapters in DB
    const { error } = await supabase!.from('novels').delete().eq('id', id);
    if (error) throw error;
    setNovels(prev => prev.filter(n => n.id !== id));
    setChapters(prev => prev.filter(c => c.novelId !== id));
  };

  // ── Chapters CRUD ─────────────────────────────────────────────────────────

  const addChapter = async (chapter: Omit<NovelChapter, 'id' | 'createdAt'>) => {
    if (!USE_SUPABASE) {
      const item: NovelChapter = { ...chapter, id: nanoid(), createdAt: new Date().toISOString() };
      const next = [...chapters, item].sort((a, b) => a.chapterNumber - b.chapterNumber);
      setChapters(next); lsSet(LS_KEYS.chapters, next);
      return;
    }
    const { data, error } = await supabase!.from('novel_chapters').insert([{
      novel_id: chapter.novelId,
      chapter_number: chapter.chapterNumber,
      title: chapter.title,
      content: chapter.content,
    }]).select().single();
    if (error) throw error;
    setChapters(prev => [...prev, mapChapter(data)].sort((a, b) => a.chapterNumber - b.chapterNumber));
  };

  const updateChapter = async (id: string, chapter: Partial<NovelChapter>) => {
    if (!USE_SUPABASE) {
      const next = chapters
        .map(c => c.id === id ? { ...c, ...chapter } : c)
        .sort((a, b) => a.chapterNumber - b.chapterNumber);
      setChapters(next); lsSet(LS_KEYS.chapters, next);
      return;
    }
    const patch: any = {};
    if (chapter.chapterNumber !== undefined) patch.chapter_number = chapter.chapterNumber;
    if (chapter.title !== undefined) patch.title = chapter.title;
    if (chapter.content !== undefined) patch.content = chapter.content;
    const { data, error } = await supabase!.from('novel_chapters').update(patch).eq('id', id).select().single();
    if (error) throw error;
    setChapters(prev =>
      prev.map(c => c.id === id ? mapChapter(data) : c)
        .sort((a, b) => a.chapterNumber - b.chapterNumber)
    );
  };

  const deleteChapter = async (id: string) => {
    if (!USE_SUPABASE) {
      const next = chapters.filter(c => c.id !== id);
      setChapters(next); lsSet(LS_KEYS.chapters, next);
      return;
    }
    const { error } = await supabase!.from('novel_chapters').delete().eq('id', id);
    if (error) throw error;
    setChapters(prev => prev.filter(c => c.id !== id));
  };

  // ── Articles CRUD ─────────────────────────────────────────────────────────

  const addArticle = async (article: Omit<Article, 'id' | 'createdAt'>) => {
    if (!USE_SUPABASE) {
      const item: Article = { ...article, id: nanoid(), createdAt: new Date().toISOString() };
      const next = [item, ...articles];
      setArticles(next); lsSet(LS_KEYS.articles, next);
      return;
    }
    const { data, error } = await supabase!.from('articles').insert([{
      title: article.title,
      excerpt: article.excerpt || null,
      content: article.content,
      cover_image: article.coverImage || null,
      author: article.author,
      tags: article.tags,
    }]).select().single();
    if (error) throw error;
    setArticles(prev => [mapArticle(data), ...prev]);
  };

  const updateArticle = async (id: string, article: Partial<Article>) => {
    if (!USE_SUPABASE) {
      const next = articles.map(a => a.id === id ? { ...a, ...article } : a);
      setArticles(next); lsSet(LS_KEYS.articles, next);
      return;
    }
    const patch: any = {};
    if (article.title !== undefined) patch.title = article.title;
    if (article.excerpt !== undefined) patch.excerpt = article.excerpt || null;
    if (article.content !== undefined) patch.content = article.content;
    if (article.coverImage !== undefined) patch.cover_image = article.coverImage || null;
    if (article.author !== undefined) patch.author = article.author;
    if (article.tags !== undefined) patch.tags = article.tags;
    const { data, error } = await supabase!.from('articles').update(patch).eq('id', id).select().single();
    if (error) throw error;
    setArticles(prev => prev.map(a => a.id === id ? mapArticle(data) : a));
  };

  const deleteArticle = async (id: string) => {
    if (!USE_SUPABASE) {
      const next = articles.filter(a => a.id !== id);
      setArticles(next); lsSet(LS_KEYS.articles, next);
      return;
    }
    const { error } = await supabase!.from('articles').delete().eq('id', id);
    if (error) throw error;
    setArticles(prev => prev.filter(a => a.id !== id));
  };

  return {
    reviews, novels, chapters, articles,
    loading, error,
    addReview, updateReview, deleteReview,
    addNovel, updateNovel, deleteNovel,
    addChapter, updateChapter, deleteChapter,
    addArticle, updateArticle, deleteArticle,
  };
}
