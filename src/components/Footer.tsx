'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

interface FooterProps {
  lang: 'en' | 'hi';
}

const copy = {
  en: {
    tagline: 'Free CIBIL reports for every Indian borrower.',
    links: ['Privacy Policy', 'Terms of Use', 'Disclaimer', 'Contact'],
    copy: 'CibilCheck is an independent credit health platform. Not affiliated with TransUnion CIBIL Ltd.',
  },
  hi: {
    tagline: 'हर भारतीय उधारकर्ता के लिए मुफ़्त CIBIL रिपोर्ट।',
    links: ['गोपनीयता नीति', 'उपयोग की शर्तें', 'अस्वीकरण', 'संपर्क'],
    copy: 'CibilCheck एक स्वतंत्र क्रेडिट हेल्थ प्लेटफ़ॉर्म है। TransUnion CIBIL Ltd. से संबद्ध नहीं।',
  },
};

export default function Footer({ lang }: FooterProps) {
  const [year, setYear] = useState('');
  const t = copy[lang];

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Single row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo + tagline */}
          <div className="flex items-center gap-3">
            <AppLogo size={28} />
            <span className="font-bold text-sm tracking-tight text-fg">
              Cibil<span className="gradient-text-primary">Check</span>
            </span>
            <span className="hidden md:block text-fg-subtle text-xs ml-2 border-l border-white/10 pl-3">
              {t.tagline}
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-5 sm:gap-6 flex-wrap justify-center">
            {t.links.map((link, i) => (
              <a
                key={i}
                href="#"
                className="text-sm font-medium text-fg-muted hover:text-fg transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            {(['twitter-x', 'linkedin', 'instagram'] as const).map((s, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full border border-white/8 flex items-center justify-center text-fg-muted hover:text-primary hover:border-primary/40 transition-all"
                aria-label={s}
              >
                <Icon name="GlobeAltIcon" size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-5 pt-5 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-fg-subtle">
          <span>{year ? `© ${year} CibilCheck. All rights reserved.` : '© CibilCheck. All rights reserved.'}</span>
          <span className="text-center">{t.copy}</span>
        </div>
      </div>
    </footer>
  );
}