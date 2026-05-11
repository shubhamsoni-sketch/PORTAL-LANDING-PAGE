'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

interface HeaderProps {
  lang: 'en' | 'hi';
  onLangChange: (lang: 'en' | 'hi') => void;
  onGetReport: () => void;
}

const copy = {
  en: {
    nav: ['How It Works', 'Your Report', 'Security', 'Check Score'],
    cta: 'Get Free Report',
  },
  hi: {
    nav: ['यह कैसे काम करता है', 'आपकी रिपोर्ट', 'सुरक्षा', 'स्कोर जाँचें'],
    cta: 'मुफ़्त रिपोर्ट पाएं',
  },
};

export default function Header({ lang, onLangChange, onGetReport }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = copy[lang];

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navAnchors = ['#how-it-works', '#report-preview', '#trust', '#get-report'];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-bg/90 backdrop-blur-xl border-b border-white/5 py-3' :'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <AppLogo size={34} />
            <span className="font-bold text-lg tracking-tight text-fg hidden sm:block">
              Cibil<span className="gradient-text-primary">Check</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-white/5 border border-white/8 rounded-full px-2 py-1">
            {t.nav.slice(0, 3).map((item, i) => (
              <a
                key={i}
                href={navAnchors[i]}
                className="px-4 py-2 rounded-full text-sm font-medium text-fg-muted hover:text-fg hover:bg-white/8 transition-all duration-200"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Toggle */}
            <div className="flex items-center gap-1 bg-white/5 border border-white/8 rounded-full p-1">
              <button
                className={`lang-btn ${lang === 'en' ? 'active' : 'inactive'}`}
                onClick={() => onLangChange('en')}
              >
                EN
              </button>
              <button
                className={`lang-btn ${lang === 'hi' ? 'active' : 'inactive'}`}
                onClick={() => onLangChange('hi')}
              >
                हि
              </button>
            </div>

            {/* CTA */}
            <button
              onClick={onGetReport}
              className="btn-primary hidden sm:flex items-center gap-2 px-5 py-2.5 text-sm"
            >
              {t.cta}
              <Icon name="ArrowRightIcon" size={16} variant="solid" />
            </button>

            {/* Hamburger */}
            <button
              className="md:hidden p-2 rounded-lg text-fg-muted hover:text-fg transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Icon name="Bars3Icon" size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileOpen ? 'visible' : 'hidden'}`}>
        <button
          className="absolute top-5 right-5 p-2 text-fg-muted hover:text-fg transition-colors"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          <Icon name="XMarkIcon" size={26} />
        </button>

        <div className="flex flex-col items-center gap-6">
          {t.nav.map((item, i) => (
            <a
              key={i}
              href={navAnchors[i]}
              className="text-2xl font-semibold text-fg hover:text-primary transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {item}
            </a>
          ))}
          <button
            onClick={() => { onGetReport(); setMobileOpen(false); }}
            className="btn-primary mt-4 px-8 py-3.5 text-base flex items-center gap-2"
          >
            {t.cta}
            <Icon name="ArrowRightIcon" size={18} variant="solid" />
          </button>
        </div>

        {/* Lang in mobile */}
        <div className="absolute bottom-8 flex items-center gap-2 bg-white/5 border border-white/8 rounded-full p-1">
          <button className={`lang-btn ${lang === 'en' ? 'active' : 'inactive'}`} onClick={() => onLangChange('en')}>EN</button>
          <button className={`lang-btn ${lang === 'hi' ? 'active' : 'inactive'}`} onClick={() => onLangChange('hi')}>हि</button>
        </div>
      </div>
    </>
  );
}