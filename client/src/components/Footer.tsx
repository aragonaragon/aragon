/* Void Alchemy Design — Footer */

import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';

const LOGO_URL = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663456580486/f8wXiJctYNvzVyNUUMcVgy/pandora-logo-7E3UrJsJgYHKyZT8HCk3Tx.webp';

export default function Footer() {
  const { t, isRTL } = useLanguage();

  return (
    <footer
      className="border-t border-[oklch(0.72_0.15_75/0.15)] mt-24"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="container py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Logo" className="w-10 h-10 object-contain opacity-70" />
            <div>
              <div className="font-['Cinzel'] text-sm gold-text font-600">Aragon's Paradox Box</div>
              <div className="text-xs text-[oklch(0.45_0.01_85)] mt-0.5">{t('nav.tagline')}</div>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-xs text-[oklch(0.50_0.01_85)]">
            <Link href="/reviews" className="hover:text-[oklch(0.72_0.15_75)] transition-colors">{t('nav.reviews')}</Link>
            <Link href="/novel" className="hover:text-[oklch(0.72_0.15_75)] transition-colors">{t('nav.novel')}</Link>
            <Link href="/articles" className="hover:text-[oklch(0.72_0.15_75)] transition-colors">{t('nav.articles')}</Link>
          </div>

          {/* Copyright */}
          <div className="text-xs text-[oklch(0.38_0.01_85)] text-center">
            {t('common.footer')}
          </div>
        </div>

        {/* Divider ornament */}
        <div className="arcane-divider mt-8" />
        <div className="text-center mt-6 text-[oklch(0.30_0.01_85)] text-xs font-['Cinzel'] tracking-widest">
          ✦ افتح الصندوق — اكتشف العوالم ✦
        </div>
      </div>
    </footer>
  );
}
