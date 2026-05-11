'use client';

import React, { useState, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import HowItWorksSection from './components/HowItWorksSection';
import ReportPreviewSection from './components/ReportPreviewSection';
import TrustSection from './components/TrustSection';
import GetReportSection from './components/GetReportSection';

export default function Homepage() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    formRef?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Grain overlay */}
      <div className="grain-overlay" aria-hidden />

      <Header lang={lang} onLangChange={setLang} onGetReport={scrollToForm} />

      <main>
        <HeroSection lang={lang} onGetReport={scrollToForm} />
        <HowItWorksSection lang={lang} onGetReport={scrollToForm} />
        <ReportPreviewSection lang={lang} />
        <TrustSection lang={lang} />
        <GetReportSection lang={lang} formRef={formRef} />
      </main>

      <Footer lang={lang} />
    </>
  );
}