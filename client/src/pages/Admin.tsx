/* لوحة الإدارة — عربي فقط */

import { useState, useRef, useEffect } from 'react';
import { useStore, GameReview, Novel, NovelChapter, Article } from '@/hooks/useStore';
import { uploadImage } from '@/lib/uploadImage';
import {
  Shield, Lock, LogOut, Plus, Pencil, Trash2, Save, X,
  Eye, EyeOff, ChevronLeft, BookOpen, Bold, Italic, Underline,
  Minus, Type, AlignRight, Upload,
} from 'lucide-react';
import { toast } from 'sonner';

// كلمة مرور الأدمن تُقرأ من متغير البيئة VITE_ADMIN_PASSWORD (راجع .env.example).
// ملاحظة أمنية: هذا تحقّق client-side، فالقيمة تظهر في حزمة JS النهائية.
// للحماية الحقيقية استخدم Supabase Auth + سياسات RLS من جهة الخادم.
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD as string | undefined;
const ADMIN_SESSION_KEY = 'apb_admin_session';

// ─── رفع صورة (رابط + ملف) ───────────────────────────────────────────────────

function ImageInput({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      onChange(url);
      toast.success('تم رفع الصورة!');
    } catch {
      toast.error('فشل رفع الصورة. تحقق من إعدادات Supabase أو أدخل رابطًا يدويًا.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="flex gap-2">
      <input
        className="admin-input flex-1 rounded-sm px-3 py-2 text-sm"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="https://... أو ارفع صورة"
      />
      <input type="file" accept="image/*" ref={fileRef} className="hidden" onChange={handleFile} />
      <button
        type="button"
        onClick={() => fileRef.current?.click()}
        disabled={uploading}
        className="px-3 py-2 border border-[oklch(0.72_0.15_75/0.3)] text-[oklch(0.72_0.15_75)] hover:bg-[oklch(0.72_0.15_75/0.1)] rounded-sm text-xs flex items-center gap-1.5 transition-all disabled:opacity-50 shrink-0"
      >
        {uploading ? (
          <span className="animate-pulse">...</span>
        ) : (
          <><Upload className="w-3.5 h-3.5" /> رفع</>
        )}
      </button>
    </div>
  );
}

// ─── محرر النصوص البسيط ───────────────────────────────────────────────────────

function DocEditor({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== value) {
      ref.current.innerHTML = value || '';
    }
  }, []); // mount only — prevents cursor jumping

  const handleInput = () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onChange(ref.current?.innerHTML || '');
    }, 300);
  };

  const cmd = (command: string, arg?: string) => {
    document.execCommand(command, false, arg ?? undefined);
    ref.current?.focus();
    onChange(ref.current?.innerHTML || '');
  };

  const ToolBtn = ({ onClick, title, children }: { onClick: () => void; title: string; children: React.ReactNode }) => (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className="px-2.5 py-1.5 text-sm text-[oklch(0.70_0.01_85)] hover:text-[oklch(0.92_0.02_85)] hover:bg-[oklch(0.72_0.15_75/0.12)] rounded transition-all flex items-center gap-1"
    >
      {children}
    </button>
  );

  return (
    <div className="border border-[oklch(0.72_0.15_75/0.25)] rounded-sm overflow-hidden">
      {/* شريط الأدوات */}
      <div className="flex items-center gap-0.5 px-2 py-1.5 bg-[oklch(0.09_0.016_285)] border-b border-[oklch(0.72_0.15_75/0.15)] flex-wrap">
        <ToolBtn onClick={() => cmd('bold')} title="عريض">
          <Bold className="w-3.5 h-3.5" />
        </ToolBtn>
        <ToolBtn onClick={() => cmd('italic')} title="مائل">
          <Italic className="w-3.5 h-3.5" />
        </ToolBtn>
        <ToolBtn onClick={() => cmd('underline')} title="تسطير">
          <Underline className="w-3.5 h-3.5" />
        </ToolBtn>
        <div className="w-px h-5 bg-[oklch(0.72_0.15_75/0.2)] mx-1" />
        <ToolBtn onClick={() => cmd('formatBlock', 'h2')} title="عنوان فصل">
          <Type className="w-3.5 h-3.5" /><span className="text-xs">عنوان</span>
        </ToolBtn>
        <ToolBtn onClick={() => cmd('formatBlock', 'p')} title="فقرة عادية">
          <AlignRight className="w-3.5 h-3.5" /><span className="text-xs">فقرة</span>
        </ToolBtn>
        <div className="w-px h-5 bg-[oklch(0.72_0.15_75/0.2)] mx-1" />
        <ToolBtn onClick={() => cmd('insertHorizontalRule')} title="فاصل">
          <Minus className="w-3.5 h-3.5" />
        </ToolBtn>
        <ToolBtn onClick={() => cmd('removeFormat')} title="إزالة التنسيق">
          <X className="w-3.5 h-3.5" /><span className="text-xs">مسح</span>
        </ToolBtn>
      </div>
      {/* منطقة الكتابة */}
      <div
        ref={ref}
        contentEditable
        dir="rtl"
        suppressContentEditableWarning
        onInput={handleInput}
        onKeyDown={e => {
          if (e.key === 'Enter' && !e.shiftKey) {
            document.execCommand('formatBlock', false, 'p');
          }
        }}
        className="doc-editor min-h-[480px] p-8 text-[oklch(0.88_0.015_85)] outline-none focus:outline-none"
        style={{ fontFamily: "'Scheherazade New', serif", fontSize: '1.2rem', lineHeight: '2.2' }}
      />
    </div>
  );
}

// ─── شاشة تسجيل الدخول ────────────────────────────────────────────────────────

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [shake, setShake] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ADMIN_PASSWORD && password === ADMIN_PASSWORD) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      onLogin();
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      toast.error('كلمة المرور خاطئة.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" dir="rtl">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[oklch(0.72_0.15_75/0.04)] blur-3xl" />
      </div>
      <div className={`relative w-full max-w-sm ${shake ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}>
        <div className="mystical-card rounded-sm p-8">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full border border-[oklch(0.72_0.15_75/0.3)] flex items-center justify-center bg-[oklch(0.72_0.15_75/0.08)] animate-glow-pulse">
              <Shield className="w-7 h-7 text-[oklch(0.72_0.15_75)]" />
            </div>
          </div>
          <h1 className="font-['Cinzel'] text-xl text-center gold-text tracking-widest mb-2">لوحة الإدارة</h1>
          <p className="text-center text-[oklch(0.45_0.01_85)] text-sm mb-8">ادخل المقدس</p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="كلمة المرور"
                className="admin-input w-full rounded-sm px-4 py-3 text-sm pl-10"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[oklch(0.45_0.01_85)] hover:text-[oklch(0.72_0.15_75)] transition-colors"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <button type="submit" className="glow-btn w-full py-3 rounded-sm text-sm flex items-center justify-center gap-2">
              <Lock className="w-4 h-4" />
              دخول
            </button>
          </form>
        </div>
      </div>
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
      `}</style>
    </div>
  );
}

// ─── نموذج المراجعة ───────────────────────────────────────────────────────────

function ReviewForm({ initial, onSave, onCancel }: {
  initial?: Partial<GameReview>;
  onSave: (data: any) => Promise<void>;
  onCancel: () => void;
}) {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: initial?.title || initial?.titleAr || '',
    coverImage: initial?.coverImage || '',
    score: initial?.score ?? 8,
    genre: initial?.genre || '',
    platform: initial?.platform || '',
    content: initial?.contentAr || initial?.content || '',
    verdict: initial?.verdictAr || initial?.verdict || '',
    pros: initial?.pros?.join('\n') || '',
    cons: initial?.cons?.join('\n') || '',
  });

  const set = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        title: form.title,
        titleAr: form.title,
        coverImage: form.coverImage,
        score: parseFloat(String(form.score)),
        genre: form.genre,
        platform: form.platform,
        content: form.content,
        contentAr: form.content,
        verdict: form.verdict,
        verdictAr: form.verdict,
        pros: form.pros.split('\n').filter(Boolean),
        cons: form.cons.split('\n').filter(Boolean),
      });
    } catch {
      toast.error('فشل الحفظ. حاول مرة أخرى.');
      setSaving(false);
    }
  };

  const Label = ({ children }: { children: React.ReactNode }) => (
    <label className="block text-xs font-['Cinzel'] text-[oklch(0.72_0.15_75)] mb-1.5 tracking-wider">{children}</label>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4" dir="rtl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>اسم اللعبة</Label>
          <input className="admin-input w-full rounded-sm px-3 py-2 text-sm" value={form.title} onChange={e => set('title', e.target.value)} required />
        </div>
        <div>
          <Label>صورة الغلاف</Label>
          <ImageInput value={form.coverImage} onChange={url => set('coverImage', url)} />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label>التقييم (1-10)</Label>
          <input type="number" min="1" max="10" step="0.1" className="admin-input w-full rounded-sm px-3 py-2 text-sm" value={form.score} onChange={e => set('score', e.target.value)} required />
        </div>
        <div>
          <Label>النوع</Label>
          <input className="admin-input w-full rounded-sm px-3 py-2 text-sm" value={form.genre} onChange={e => set('genre', e.target.value)} required />
        </div>
        <div>
          <Label>المنصة</Label>
          <input className="admin-input w-full rounded-sm px-3 py-2 text-sm" value={form.platform} onChange={e => set('platform', e.target.value)} required />
        </div>
      </div>
      <div>
        <Label>المحتوى</Label>
        <textarea rows={7} dir="rtl" className="admin-input w-full rounded-sm px-3 py-2 text-sm resize-y font-['Scheherazade_New'] text-base leading-loose" value={form.content} onChange={e => set('content', e.target.value)} required />
      </div>
      <div>
        <Label>الحكم النهائي</Label>
        <textarea rows={2} dir="rtl" className="admin-input w-full rounded-sm px-3 py-2 text-sm resize-y" value={form.verdict} onChange={e => set('verdict', e.target.value)} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>الإيجابيات (سطر لكل نقطة)</Label>
          <textarea rows={4} dir="rtl" className="admin-input w-full rounded-sm px-3 py-2 text-sm resize-y" value={form.pros} onChange={e => set('pros', e.target.value)} placeholder="ميزة 1&#10;ميزة 2" />
        </div>
        <div>
          <Label>السلبيات (سطر لكل نقطة)</Label>
          <textarea rows={4} dir="rtl" className="admin-input w-full rounded-sm px-3 py-2 text-sm resize-y" value={form.cons} onChange={e => set('cons', e.target.value)} placeholder="عيب 1&#10;عيب 2" />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={saving} className="glow-btn px-6 py-2.5 rounded-sm text-sm flex items-center gap-2 disabled:opacity-60">
          <Save className="w-4 h-4" /> {saving ? 'جاري الحفظ...' : 'حفظ'}
        </button>
        <button type="button" onClick={onCancel} disabled={saving} className="px-6 py-2.5 rounded-sm text-sm border border-[oklch(0.72_0.15_75/0.2)] text-[oklch(0.60_0.01_85)] hover:border-[oklch(0.72_0.15_75/0.4)] transition-all flex items-center gap-2 disabled:opacity-60">
          <X className="w-4 h-4" /> إلغاء
        </button>
      </div>
    </form>
  );
}

// ─── نموذج الرواية ────────────────────────────────────────────────────────────

function NovelForm({ initial, onSave, onCancel }: {
  initial?: Partial<Novel>;
  onSave: (data: any) => Promise<void>;
  onCancel: () => void;
}) {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: initial?.title || '',
    description: initial?.description || '',
    coverImage: initial?.coverImage || '',
  });
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  const Label = ({ children }: { children: React.ReactNode }) => (
    <label className="block text-xs font-['Cinzel'] text-[oklch(0.72_0.15_75)] mb-1.5 tracking-wider">{children}</label>
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(form);
    } catch {
      toast.error('فشل الحفظ. حاول مرة أخرى.');
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" dir="rtl">
      <div>
        <Label>عنوان الرواية</Label>
        <input className="admin-input w-full rounded-sm px-3 py-2 text-sm" dir="rtl" value={form.title} onChange={e => set('title', e.target.value)} required />
      </div>
      <div>
        <Label>وصف قصير</Label>
        <textarea rows={2} dir="rtl" className="admin-input w-full rounded-sm px-3 py-2 text-sm resize-y" value={form.description} onChange={e => set('description', e.target.value)} />
      </div>
      <div>
        <Label>صورة الغلاف</Label>
        <ImageInput value={form.coverImage} onChange={url => set('coverImage', url)} />
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={saving} className="glow-btn px-6 py-2.5 rounded-sm text-sm flex items-center gap-2 disabled:opacity-60">
          <Save className="w-4 h-4" /> {saving ? 'جاري الحفظ...' : 'حفظ'}
        </button>
        <button type="button" onClick={onCancel} disabled={saving} className="px-6 py-2.5 rounded-sm text-sm border border-[oklch(0.72_0.15_75/0.2)] text-[oklch(0.60_0.01_85)] hover:border-[oklch(0.72_0.15_75/0.4)] transition-all flex items-center gap-2 disabled:opacity-60">
          <X className="w-4 h-4" /> إلغاء
        </button>
      </div>
    </form>
  );
}

// ─── نموذج الفصل (محرر نصوص) ─────────────────────────────────────────────────

function ChapterForm({ initial, novelId, nextChapterNum, onSave, onCancel }: {
  initial?: Partial<NovelChapter>;
  novelId: string;
  nextChapterNum: number;
  onSave: (data: any) => Promise<void>;
  onCancel: () => void;
}) {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    chapterNumber: initial?.chapterNumber ?? nextChapterNum,
    title: initial?.title || '',
    content: initial?.content || '',
  });
  const set = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));
  const Label = ({ children }: { children: React.ReactNode }) => (
    <label className="block text-xs font-['Cinzel'] text-[oklch(0.72_0.15_75)] mb-1.5 tracking-wider">{children}</label>
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({ ...form, novelId, chapterNumber: parseInt(String(form.chapterNumber)) });
    } catch {
      toast.error('فشل حفظ الفصل. حاول مرة أخرى.');
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" dir="rtl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>رقم الفصل</Label>
          <input type="number" min="1" className="admin-input w-full rounded-sm px-3 py-2 text-sm" value={form.chapterNumber} onChange={e => set('chapterNumber', e.target.value)} required />
        </div>
        <div>
          <Label>عنوان الفصل</Label>
          <input className="admin-input w-full rounded-sm px-3 py-2 text-sm" dir="rtl" value={form.title} onChange={e => set('title', e.target.value)} required />
        </div>
      </div>
      <div>
        <Label>محتوى الفصل</Label>
        <DocEditor value={form.content} onChange={v => set('content', v)} />
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={saving} className="glow-btn px-6 py-2.5 rounded-sm text-sm flex items-center gap-2 disabled:opacity-60">
          <Save className="w-4 h-4" /> {saving ? 'جاري الحفظ...' : 'حفظ الفصل'}
        </button>
        <button type="button" onClick={onCancel} disabled={saving} className="px-6 py-2.5 rounded-sm text-sm border border-[oklch(0.72_0.15_75/0.2)] text-[oklch(0.60_0.01_85)] hover:border-[oklch(0.72_0.15_75/0.4)] transition-all flex items-center gap-2 disabled:opacity-60">
          <X className="w-4 h-4" /> إلغاء
        </button>
      </div>
    </form>
  );
}

// ─── نموذج المقال ─────────────────────────────────────────────────────────────

function ArticleForm({ initial, onSave, onCancel }: {
  initial?: Partial<Article>;
  onSave: (data: any) => Promise<void>;
  onCancel: () => void;
}) {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: initial?.titleAr || initial?.title || '',
    excerpt: initial?.excerptAr || initial?.excerpt || '',
    content: initial?.contentAr || initial?.content || '',
    coverImage: initial?.coverImage || '',
    author: initial?.author || 'Aragon',
    tags: initial?.tags?.join(', ') || '',
  });
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  const Label = ({ children }: { children: React.ReactNode }) => (
    <label className="block text-xs font-['Cinzel'] text-[oklch(0.72_0.15_75)] mb-1.5 tracking-wider">{children}</label>
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const tags = form.tags.split(',').map(t => t.trim()).filter(Boolean);
      await onSave({
        title: form.title, titleAr: form.title,
        excerpt: form.excerpt, excerptAr: form.excerpt,
        content: form.content, contentAr: form.content,
        coverImage: form.coverImage,
        author: form.author,
        tags,
      });
    } catch {
      toast.error('فشل الحفظ. حاول مرة أخرى.');
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" dir="rtl">
      <div>
        <Label>العنوان</Label>
        <input className="admin-input w-full rounded-sm px-3 py-2 text-sm" dir="rtl" value={form.title} onChange={e => set('title', e.target.value)} required />
      </div>
      <div>
        <Label>مقتطف قصير</Label>
        <textarea rows={2} dir="rtl" className="admin-input w-full rounded-sm px-3 py-2 text-sm resize-y" value={form.excerpt} onChange={e => set('excerpt', e.target.value)} />
      </div>
      <div>
        <Label>المحتوى</Label>
        <textarea rows={10} dir="rtl" className="admin-input w-full rounded-sm px-3 py-2 text-sm resize-y font-['Scheherazade_New'] text-base leading-loose" value={form.content} onChange={e => set('content', e.target.value)} required />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-1">
          <Label>صورة الغلاف</Label>
          <ImageInput value={form.coverImage} onChange={url => set('coverImage', url)} />
        </div>
        <div>
          <Label>الكاتب</Label>
          <input className="admin-input w-full rounded-sm px-3 py-2 text-sm" value={form.author} onChange={e => set('author', e.target.value)} required />
        </div>
        <div>
          <Label>الوسوم (مفصولة بفواصل)</Label>
          <input className="admin-input w-full rounded-sm px-3 py-2 text-sm" value={form.tags} onChange={e => set('tags', e.target.value)} placeholder="ألعاب, فلسفة" />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={saving} className="glow-btn px-6 py-2.5 rounded-sm text-sm flex items-center gap-2 disabled:opacity-60">
          <Save className="w-4 h-4" /> {saving ? 'جاري الحفظ...' : 'حفظ'}
        </button>
        <button type="button" onClick={onCancel} disabled={saving} className="px-6 py-2.5 rounded-sm text-sm border border-[oklch(0.72_0.15_75/0.2)] text-[oklch(0.60_0.01_85)] hover:border-[oklch(0.72_0.15_75/0.4)] transition-all flex items-center gap-2 disabled:opacity-60">
          <X className="w-4 h-4" /> إلغاء
        </button>
      </div>
    </form>
  );
}

// ─── لوحة الإدارة الرئيسية ────────────────────────────────────────────────────

type Tab = 'reviews' | 'novel' | 'articles';

export default function Admin() {
  const store = useStore();
  const [authed, setAuthed] = useState(() => !!sessionStorage.getItem(ADMIN_SESSION_KEY));
  const [tab, setTab] = useState<Tab>('reviews');

  // Reviews state
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [addingReview, setAddingReview] = useState(false);

  // Novel state
  const [selectedNovelId, setSelectedNovelId] = useState<string | null>(null);
  const [editingNovelId, setEditingNovelId] = useState<string | null>(null);
  const [addingNovel, setAddingNovel] = useState(false);
  const [editingChapterId, setEditingChapterId] = useState<string | null>(null);
  const [addingChapter, setAddingChapter] = useState(false);

  // Articles state
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [addingArticle, setAddingArticle] = useState(false);

  const logout = () => { sessionStorage.removeItem(ADMIN_SESSION_KEY); setAuthed(false); };

  const confirmDelete = async (label: string, onConfirm: () => Promise<void>) => {
    if (window.confirm(`هل تريد حذف "${label}"؟`)) {
      try {
        await onConfirm();
        toast.success('تم الحذف بنجاح!');
      } catch {
        toast.error('فشل الحذف. حاول مرة أخرى.');
      }
    }
  };

  const resetNovelState = () => {
    setSelectedNovelId(null); setEditingNovelId(null); setAddingNovel(false);
    setEditingChapterId(null); setAddingChapter(false);
  };

  if (!authed) return <LoginScreen onLogin={() => setAuthed(true)} />;

  const tabs: { key: Tab; label: string }[] = [
    { key: 'reviews', label: 'المراجعات' },
    { key: 'novel', label: 'الروايات' },
    { key: 'articles', label: 'المقالات' },
  ];

  const selectedNovel = store.novels.find(n => n.id === selectedNovelId);
  const novelChapters = store.chapters
    .filter(c => c.novelId === selectedNovelId)
    .sort((a, b) => a.chapterNumber - b.chapterNumber);
  const nextChapterNum = novelChapters.length > 0
    ? Math.max(...novelChapters.map(c => c.chapterNumber)) + 1
    : 1;

  return (
    <div className="min-h-screen pt-20" dir="rtl">
      {/* شريط الرأس */}
      <div className="border-b border-[oklch(0.72_0.15_75/0.15)] bg-[oklch(0.09_0.016_285/0.8)] backdrop-blur-sm sticky top-16 z-40">
        <div className="container py-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-[oklch(0.72_0.15_75)]" />
            <h1 className="font-['Cinzel'] text-base gold-text tracking-widest">لوحة الإدارة</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-1">
              {tabs.map(tb => (
                <button
                  key={tb.key}
                  onClick={() => { setTab(tb.key); resetNovelState(); setAddingReview(false); setEditingReviewId(null); setAddingArticle(false); setEditingArticleId(null); }}
                  className={`px-4 py-2 text-xs font-['Cinzel'] tracking-wider rounded-sm transition-all ${
                    tab === tb.key
                      ? 'bg-[oklch(0.72_0.15_75/0.15)] text-[oklch(0.82_0.18_78)] border border-[oklch(0.72_0.15_75/0.3)]'
                      : 'text-[oklch(0.55_0.01_85)] hover:text-[oklch(0.72_0.15_75)]'
                  }`}
                >
                  {tb.label}
                </button>
              ))}
            </div>
            <button onClick={logout} className="flex items-center gap-2 text-xs text-[oklch(0.45_0.01_85)] hover:text-[oklch(0.72_0.15_75)] transition-colors font-['Cinzel'] tracking-wider">
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">خروج</span>
            </button>
          </div>
        </div>
      </div>

      <div className="container py-10">

        {/* ══ تبويب المراجعات ══════════════════════════════════════════ */}
        {tab === 'reviews' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-['Cinzel'] text-sm text-[oklch(0.72_0.15_75)] tracking-widest uppercase">
                المراجعات ({store.reviews.length})
              </h2>
              {!addingReview && (
                <button onClick={() => { setAddingReview(true); setEditingReviewId(null); }} className="glow-btn px-4 py-2 rounded-sm text-xs flex items-center gap-2">
                  <Plus className="w-4 h-4" /> إضافة مراجعة
                </button>
              )}
            </div>
            {addingReview && (
              <div className="mystical-card rounded-sm p-6 mb-6">
                <h3 className="font-['Cinzel'] text-xs text-[oklch(0.72_0.15_75)] tracking-widest uppercase mb-4">مراجعة جديدة</h3>
                <ReviewForm
                  onSave={async data => { await store.addReview(data); setAddingReview(false); toast.success('تم الحفظ!'); }}
                  onCancel={() => setAddingReview(false)}
                />
              </div>
            )}
            <div className="space-y-3">
              {store.reviews.map(review => (
                <div key={review.id} className="mystical-card rounded-sm overflow-hidden">
                  <div className="flex items-center gap-4 p-4">
                    {review.coverImage && <img src={review.coverImage} alt={review.title} className="w-14 h-14 object-cover rounded-sm shrink-0" />}
                    <div className="flex-1 min-w-0">
                      <div className="font-['Cinzel'] text-sm font-700 text-[oklch(0.92_0.02_85)] truncate">{review.title}</div>
                      <div className="text-xs text-[oklch(0.45_0.01_85)] font-['Cinzel']">{review.genre} · {review.platform} · {review.score}/10</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button onClick={() => { setEditingReviewId(review.id); setAddingReview(false); }} className="p-2 text-[oklch(0.55_0.01_85)] hover:text-[oklch(0.72_0.15_75)] transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => confirmDelete(review.title, () => store.deleteReview(review.id))} className="p-2 text-[oklch(0.55_0.01_85)] hover:text-[oklch(0.60_0.22_25)] transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  {editingReviewId === review.id && (
                    <div className="border-t border-[oklch(0.72_0.15_75/0.1)] p-6">
                      <ReviewForm
                        initial={review}
                        onSave={async data => { await store.updateReview(review.id, data); setEditingReviewId(null); toast.success('تم الحفظ!'); }}
                        onCancel={() => setEditingReviewId(null)}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ تبويب الروايات ════════════════════════════════════════════ */}
        {tab === 'novel' && !selectedNovelId && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-['Cinzel'] text-sm text-[oklch(0.72_0.15_75)] tracking-widest uppercase">
                الروايات ({store.novels.length})
              </h2>
              {!addingNovel && (
                <button onClick={() => { setAddingNovel(true); setEditingNovelId(null); }} className="glow-btn px-4 py-2 rounded-sm text-xs flex items-center gap-2">
                  <Plus className="w-4 h-4" /> رواية جديدة
                </button>
              )}
            </div>
            {addingNovel && (
              <div className="mystical-card rounded-sm p-6 mb-6">
                <h3 className="font-['Cinzel'] text-xs text-[oklch(0.72_0.15_75)] tracking-widest uppercase mb-4">رواية جديدة</h3>
                <NovelForm
                  onSave={async data => { await store.addNovel(data); setAddingNovel(false); toast.success('تم الحفظ!'); }}
                  onCancel={() => setAddingNovel(false)}
                />
              </div>
            )}
            <div className="space-y-3">
              {store.novels.map(novel => (
                <div key={novel.id} className="mystical-card rounded-sm overflow-hidden">
                  <div className="flex items-center gap-4 p-4">
                    <div className="w-12 h-12 rounded-sm bg-[oklch(0.72_0.15_75/0.1)] border border-[oklch(0.72_0.15_75/0.3)] flex items-center justify-center shrink-0">
                      <BookOpen className="w-5 h-5 text-[oklch(0.72_0.15_75)]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-['Scheherazade_New'] text-base font-700 text-[oklch(0.92_0.02_85)]">{novel.title}</div>
                      <div className="text-xs text-[oklch(0.45_0.01_85)] mt-0.5">
                        {store.chapters.filter(c => c.novelId === novel.id).length} فصل
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setSelectedNovelId(novel.id)}
                        className="px-3 py-1.5 text-xs font-['Cinzel'] border border-[oklch(0.72_0.15_75/0.3)] text-[oklch(0.72_0.15_75)] hover:bg-[oklch(0.72_0.15_75/0.1)] rounded-sm transition-all"
                      >
                        إدارة الفصول
                      </button>
                      <button onClick={() => { setEditingNovelId(novel.id); setAddingNovel(false); }} className="p-2 text-[oklch(0.55_0.01_85)] hover:text-[oklch(0.72_0.15_75)] transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => confirmDelete(novel.title, () => store.deleteNovel(novel.id))} className="p-2 text-[oklch(0.55_0.01_85)] hover:text-[oklch(0.60_0.22_25)] transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  {editingNovelId === novel.id && (
                    <div className="border-t border-[oklch(0.72_0.15_75/0.1)] p-6">
                      <NovelForm
                        initial={novel}
                        onSave={async data => { await store.updateNovel(novel.id, data); setEditingNovelId(null); toast.success('تم الحفظ!'); }}
                        onCancel={() => setEditingNovelId(null)}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ إدارة فصول رواية محددة ════════════════════════════════════ */}
        {tab === 'novel' && selectedNovelId && selectedNovel && (
          <div>
            {/* رأس */}
            <div className="flex items-center gap-3 mb-6">
              <button
                onClick={() => { setSelectedNovelId(null); setAddingChapter(false); setEditingChapterId(null); }}
                className="flex items-center gap-2 text-xs text-[oklch(0.72_0.15_75)] hover:text-[oklch(0.82_0.18_78)] transition-colors font-['Cinzel'] tracking-wider"
              >
                <ChevronLeft className="w-4 h-4 rotate-180" />
                الروايات
              </button>
              <span className="text-[oklch(0.30_0.01_285)]">/</span>
              <h2 className="font-['Scheherazade_New'] text-base text-[oklch(0.92_0.02_85)]">{selectedNovel.title}</h2>
            </div>

            {/* زر إضافة فصل */}
            {!addingChapter && !editingChapterId && (
              <div className="flex justify-end mb-6">
                <button onClick={() => setAddingChapter(true)} className="glow-btn px-4 py-2 rounded-sm text-xs flex items-center gap-2">
                  <Plus className="w-4 h-4" /> فصل جديد
                </button>
              </div>
            )}

            {/* محرر فصل جديد */}
            {addingChapter && (
              <div className="mystical-card rounded-sm p-6 mb-6">
                <h3 className="font-['Cinzel'] text-xs text-[oklch(0.72_0.15_75)] tracking-widest uppercase mb-4">فصل جديد</h3>
                <ChapterForm
                  novelId={selectedNovelId}
                  nextChapterNum={nextChapterNum}
                  onSave={async data => { await store.addChapter(data); setAddingChapter(false); toast.success('تم حفظ الفصل!'); }}
                  onCancel={() => setAddingChapter(false)}
                />
              </div>
            )}

            {/* قائمة الفصول */}
            {!addingChapter && (
              <div className="space-y-3">
                {novelChapters.length === 0 && (
                  <div className="text-center py-16 text-[oklch(0.40_0.01_85)] font-['Cinzel'] tracking-wider text-sm">
                    لا توجد فصول بعد. ابدأ الكتابة!
                  </div>
                )}
                {novelChapters.map(ch => (
                  <div key={ch.id} className="mystical-card rounded-sm overflow-hidden">
                    <div className="flex items-center gap-4 p-4">
                      <div className="w-10 h-10 rounded-sm bg-[oklch(0.72_0.15_75/0.1)] border border-[oklch(0.72_0.15_75/0.3)] flex items-center justify-center shrink-0">
                        <span className="font-['Cinzel'] text-sm text-[oklch(0.72_0.15_75)]">{ch.chapterNumber}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-['Scheherazade_New'] text-base text-[oklch(0.92_0.02_85)]">{ch.title}</div>
                        <div className="text-xs text-[oklch(0.40_0.01_85)] mt-0.5">
                          {new Date(ch.createdAt).toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button onClick={() => { setEditingChapterId(ch.id); setAddingChapter(false); }} className="p-2 text-[oklch(0.55_0.01_85)] hover:text-[oklch(0.72_0.15_75)] transition-colors">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => confirmDelete(ch.title, () => store.deleteChapter(ch.id))} className="p-2 text-[oklch(0.55_0.01_85)] hover:text-[oklch(0.60_0.22_25)] transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    {editingChapterId === ch.id && (
                      <div className="border-t border-[oklch(0.72_0.15_75/0.1)] p-6">
                        <ChapterForm
                          initial={ch}
                          novelId={selectedNovelId}
                          nextChapterNum={nextChapterNum}
                          onSave={async data => { await store.updateChapter(ch.id, data); setEditingChapterId(null); toast.success('تم حفظ الفصل!'); }}
                          onCancel={() => setEditingChapterId(null)}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ══ تبويب المقالات ═══════════════════════════════════════════ */}
        {tab === 'articles' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-['Cinzel'] text-sm text-[oklch(0.72_0.15_75)] tracking-widest uppercase">
                المقالات ({store.articles.length})
              </h2>
              {!addingArticle && (
                <button onClick={() => { setAddingArticle(true); setEditingArticleId(null); }} className="glow-btn px-4 py-2 rounded-sm text-xs flex items-center gap-2">
                  <Plus className="w-4 h-4" /> إضافة مقال
                </button>
              )}
            </div>
            {addingArticle && (
              <div className="mystical-card rounded-sm p-6 mb-6">
                <h3 className="font-['Cinzel'] text-xs text-[oklch(0.72_0.15_75)] tracking-widest uppercase mb-4">مقال جديد</h3>
                <ArticleForm
                  onSave={async data => { await store.addArticle(data); setAddingArticle(false); toast.success('تم الحفظ!'); }}
                  onCancel={() => setAddingArticle(false)}
                />
              </div>
            )}
            <div className="space-y-3">
              {store.articles.map(article => (
                <div key={article.id} className="mystical-card rounded-sm overflow-hidden">
                  <div className="flex items-center gap-4 p-4">
                    {article.coverImage && <img src={article.coverImage} alt={article.title} className="w-14 h-14 object-cover rounded-sm shrink-0" />}
                    <div className="flex-1 min-w-0">
                      <div className="font-['Scheherazade_New'] text-base text-[oklch(0.92_0.02_85)] truncate">{article.titleAr || article.title}</div>
                      <div className="text-xs text-[oklch(0.45_0.01_85)]">{article.author} · {article.tags.slice(0, 2).join('، ')}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button onClick={() => { setEditingArticleId(article.id); setAddingArticle(false); }} className="p-2 text-[oklch(0.55_0.01_85)] hover:text-[oklch(0.72_0.15_75)] transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => confirmDelete(article.title, () => store.deleteArticle(article.id))} className="p-2 text-[oklch(0.55_0.01_85)] hover:text-[oklch(0.60_0.22_25)] transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  {editingArticleId === article.id && (
                    <div className="border-t border-[oklch(0.72_0.15_75/0.1)] p-6">
                      <ArticleForm
                        initial={article}
                        onSave={async data => { await store.updateArticle(article.id, data); setEditingArticleId(null); toast.success('تم الحفظ!'); }}
                        onCancel={() => setEditingArticleId(null)}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
