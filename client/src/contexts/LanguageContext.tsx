import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'ar';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Nav
    'nav.home': 'Home',
    'nav.reviews': 'Game Reviews',
    'nav.novel': 'Fantasy Novel',
    'nav.articles': 'Articles',
    'nav.admin': 'Admin',
    'nav.tagline': 'Open the Box. Discover Worlds.',

    // Hero
    'hero.title': "Aragon's Paradox Box",
    'hero.subtitle': 'Open the Box. Discover Worlds.',
    'hero.desc': 'مراجعات بلا قيود، وتناقضات لا تنتهي.. لأن المتعة أهم من الجودة، واللعبة شعور قبل ما تكون أرقام. + مساحتي ككاتب مبتدئ يشارككم بدايات قصصه الخيالية.',
    'hero.cta.reviews': 'Explore Reviews',
    'hero.cta.novel': 'Read the Novel',

    // Sections
    'section.reviews.title': 'Game Reviews',
    'section.reviews.subtitle': 'Honest reviews from the depths of the void',
    'section.novel.title': 'Fantasy Novel',
    'section.novel.subtitle': 'A tale woven in shadow and gold',
    'section.articles.title': 'Articles & Blog',
    'section.articles.subtitle': 'Insights, analysis, and arcane knowledge',

    // Reviews
    'review.score': 'Score',
    'review.genre': 'Genre',
    'review.platform': 'Platform',
    'review.read_more': 'Read Review',
    'review.no_reviews': 'No reviews yet. The vault awaits.',
    'review.all': 'All Games',
    'review.filter': 'Filter by Genre',
    'review.back': 'Back to Reviews',
    'review.verdict': 'Verdict',
    'review.pros': 'Pros',
    'review.cons': 'Cons',

    // Novel
    'novel.chapter': 'Chapter',
    'novel.prev': 'Previous Chapter',
    'novel.next': 'Next Chapter',
    'novel.toc': 'Table of Contents',
    'novel.no_chapters': 'The tome is empty. The story awaits.',
    'novel.reading': 'Reading',
    'novel.of': 'of',
    'novel.chapters': 'chapters',

    // Articles
    'article.read_more': 'Read Article',
    'article.no_articles': 'No articles yet. The quill rests.',
    'article.back': 'Back to Articles',
    'article.by': 'By',
    'article.date': 'Published',
    'article.tags': 'Tags',
    'article.min_read': 'min read',

    // Admin
    'admin.title': 'Admin Panel',
    'admin.login': 'Enter the Sanctum',
    'admin.password': 'Password',
    'admin.login_btn': 'Unlock',
    'admin.logout': 'Seal the Sanctum',
    'admin.wrong_password': 'The seal rejects you. Wrong password.',
    'admin.reviews_tab': 'Reviews',
    'admin.novel_tab': 'Novel',
    'admin.articles_tab': 'Articles',
    'admin.add_review': 'Add Review',
    'admin.add_chapter': 'Add Chapter',
    'admin.add_article': 'Add Article',
    'admin.edit': 'Edit',
    'admin.delete': 'Delete',
    'admin.save': 'Save',
    'admin.cancel': 'Cancel',
    'admin.confirm_delete': 'Are you sure you want to delete this?',
    'admin.title_field': 'Title',
    'admin.title_ar_field': 'Title (Arabic)',
    'admin.content_field': 'Content',
    'admin.content_ar_field': 'Content (Arabic)',
    'admin.image_field': 'Cover Image URL',
    'admin.score_field': 'Score (1-10)',
    'admin.genre_field': 'Genre',
    'admin.platform_field': 'Platform',
    'admin.pros_field': 'Pros (one per line)',
    'admin.cons_field': 'Cons (one per line)',
    'admin.verdict_field': 'Verdict',
    'admin.verdict_ar_field': 'Verdict (Arabic)',
    'admin.chapter_num': 'Chapter Number',
    'admin.author_field': 'Author',
    'admin.tags_field': 'Tags (comma separated)',
    'admin.saved': 'Saved successfully!',
    'admin.deleted': 'Deleted successfully!',

    // Common
    'common.loading': 'Loading...',
    'common.back': 'Back',
    'common.close': 'Close',
    'common.search': 'Search...',
    'common.no_results': 'No results found.',
    'common.footer': "© 2025 Aragon's Paradox Box. All rights reserved.",
  },
  ar: {
    // Nav
    'nav.home': 'الرئيسية',
    'nav.reviews': 'مراجعات الألعاب',
    'nav.novel': 'الرواية الخيالية',
    'nav.articles': 'المقالات',
    'nav.admin': 'الإدارة',
    'nav.tagline': 'افتح الصندوق. اكتشف العوالم.',

    // Hero
    'hero.title': 'صندوق أراغون المتناقض',
    'hero.subtitle': 'افتح الصندوق. اكتشف العوالم.',
    'hero.desc': 'مراجعات بلا قيود، وتناقضات لا تنتهي.. لأن المتعة أهم من الجودة، واللعبة شعور قبل ما تكون أرقام. + مساحتي ككاتب مبتدئ يشارككم بدايات قصصه الخيالية.',
    'hero.cta.reviews': 'استكشف المراجعات',
    'hero.cta.novel': 'اقرأ الرواية',

    // Sections
    'section.reviews.title': 'مراجعات الألعاب',
    'section.reviews.subtitle': 'مراجعات صادقة من أعماق الفراغ',
    'section.novel.title': 'الرواية الخيالية',
    'section.novel.subtitle': 'حكاية منسوجة من الظل والذهب',
    'section.articles.title': 'المقالات والمدونة',
    'section.articles.subtitle': 'رؤى وتحليلات ومعرفة غامضة',

    // Reviews
    'review.score': 'التقييم',
    'review.genre': 'النوع',
    'review.platform': 'المنصة',
    'review.read_more': 'اقرأ المراجعة',
    'review.no_reviews': 'لا توجد مراجعات بعد. الخزنة تنتظر.',
    'review.all': 'جميع الألعاب',
    'review.filter': 'تصفية حسب النوع',
    'review.back': 'العودة إلى المراجعات',
    'review.verdict': 'الحكم',
    'review.pros': 'الإيجابيات',
    'review.cons': 'السلبيات',

    // Novel
    'novel.chapter': 'الفصل',
    'novel.prev': 'الفصل السابق',
    'novel.next': 'الفصل التالي',
    'novel.toc': 'جدول المحتويات',
    'novel.no_chapters': 'المجلد فارغ. القصة تنتظر.',
    'novel.reading': 'تقرأ',
    'novel.of': 'من',
    'novel.chapters': 'فصول',

    // Articles
    'article.read_more': 'اقرأ المقال',
    'article.no_articles': 'لا توجد مقالات بعد. الريشة ترتاح.',
    'article.back': 'العودة إلى المقالات',
    'article.by': 'بقلم',
    'article.date': 'نُشر في',
    'article.tags': 'الوسوم',
    'article.min_read': 'دقيقة قراءة',

    // Admin
    'admin.title': 'لوحة الإدارة',
    'admin.login': 'ادخل المقدس',
    'admin.password': 'كلمة المرور',
    'admin.login_btn': 'فتح القفل',
    'admin.logout': 'أغلق المقدس',
    'admin.wrong_password': 'الختم يرفضك. كلمة مرور خاطئة.',
    'admin.reviews_tab': 'المراجعات',
    'admin.novel_tab': 'الرواية',
    'admin.articles_tab': 'المقالات',
    'admin.add_review': 'إضافة مراجعة',
    'admin.add_chapter': 'إضافة فصل',
    'admin.add_article': 'إضافة مقال',
    'admin.edit': 'تعديل',
    'admin.delete': 'حذف',
    'admin.save': 'حفظ',
    'admin.cancel': 'إلغاء',
    'admin.confirm_delete': 'هل أنت متأكد من الحذف؟',
    'admin.title_field': 'العنوان',
    'admin.title_ar_field': 'العنوان (عربي)',
    'admin.content_field': 'المحتوى',
    'admin.content_ar_field': 'المحتوى (عربي)',
    'admin.image_field': 'رابط صورة الغلاف',
    'admin.score_field': 'التقييم (1-10)',
    'admin.genre_field': 'النوع',
    'admin.platform_field': 'المنصة',
    'admin.pros_field': 'الإيجابيات (واحدة في كل سطر)',
    'admin.cons_field': 'السلبيات (واحدة في كل سطر)',
    'admin.verdict_field': 'الحكم',
    'admin.verdict_ar_field': 'الحكم (عربي)',
    'admin.chapter_num': 'رقم الفصل',
    'admin.author_field': 'المؤلف',
    'admin.tags_field': 'الوسوم (مفصولة بفواصل)',
    'admin.saved': 'تم الحفظ بنجاح!',
    'admin.deleted': 'تم الحذف بنجاح!',

    // Common
    'common.loading': 'جارٍ التحميل...',
    'common.back': 'رجوع',
    'common.close': 'إغلاق',
    'common.search': 'بحث...',
    'common.no_results': 'لم يتم العثور على نتائج.',
    'common.footer': '© 2025 صندوق أراغون المتناقض. جميع الحقوق محفوظة.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang] = useState<Language>('ar');

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const setLang = (_newLang: Language) => {};

  const t = (key: string): string => {
    return translations[lang][key] || translations['en'][key] || key;
  };

  const isRTL = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
