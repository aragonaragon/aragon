/* Void Alchemy Design — Navbar
   Floating glass nav with gold accents, language toggle, mystical branding */

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { Menu, X, Shield } from 'lucide-react';

const LOGO_URL = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663456580486/f8wXiJctYNvzVyNUUMcVgy/pandora-logo-7E3UrJsJgYHKyZT8HCk3Tx.webp';

export default function Navbar() {
  const { lang, t, isRTL } = useLanguage();
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/reviews', label: t('nav.reviews') },
    { href: '/novel', label: t('nav.novel') },
    { href: '/articles', label: t('nav.articles') },
  ];

  const isActive = (href: string) => {
    if (href === '/') return location === '/';
    return location.startsWith(href);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-panel shadow-[0_4px_30px_oklch(0_0_0/0.5)]'
          : 'bg-transparent'
      }`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src={LOGO_URL}
              alt="Aragon's Paradox Box"
              className="w-10 h-10 md:w-12 md:h-12 object-contain transition-transform duration-300 group-hover:scale-110"
            />
            <div className="hidden sm:block">
              <div className="font-['Cinzel'] text-sm md:text-base font-700 gold-text leading-tight">
                {lang === 'ar' ? 'صندوق أراغون' : "Aragon's"}
              </div>
              <div className="font-['Cinzel'] text-xs text-[oklch(0.55_0.12_75)] leading-tight">
                {lang === 'ar' ? 'المتناقض' : 'Paradox Box'}
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-['Source_Serif_4'] transition-all duration-200 rounded-sm relative group ${
                  isActive(link.href)
                    ? 'nav-link-active'
                    : 'text-[oklch(0.72_0.015_85)] hover:text-[oklch(0.92_0.02_85)]'
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-px bg-[oklch(0.72_0.15_75)]" />
                )}
              </Link>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Admin link */}
            <Link
              href="/admin"
              className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-sm border transition-all duration-200 text-xs font-['Cinzel'] tracking-wider ${
                isActive('/admin')
                  ? 'border-[oklch(0.72_0.15_75/0.6)] bg-[oklch(0.72_0.15_75/0.1)] text-[oklch(0.82_0.18_78)]'
                  : 'border-[oklch(0.72_0.15_75/0.2)] text-[oklch(0.55_0.12_75)] hover:border-[oklch(0.72_0.15_75/0.4)] hover:text-[oklch(0.72_0.15_75)]'
              }`}
            >
              <Shield className="w-3 h-3" />
              <span>{t('nav.admin')}</span>
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-[oklch(0.72_0.15_75)] hover:text-[oklch(0.92_0.02_85)] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass-panel border-t border-[oklch(0.72_0.15_75/0.15)] animate-fade-in">
          <div className="container py-4 flex flex-col gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 text-sm font-['Source_Serif_4'] rounded-sm transition-all ${
                  isActive(link.href)
                    ? 'nav-link-active bg-[oklch(0.72_0.15_75/0.08)]'
                    : 'text-[oklch(0.72_0.015_85)] hover:text-[oklch(0.92_0.02_85)] hover:bg-[oklch(0.72_0.15_75/0.05)]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="px-4 py-3 text-sm font-['Cinzel'] text-[oklch(0.55_0.12_75)] hover:text-[oklch(0.72_0.15_75)] flex items-center gap-2"
            >
              <Shield className="w-4 h-4" />
              {t('nav.admin')}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
