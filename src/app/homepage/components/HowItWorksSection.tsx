'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface HowItWorksSectionProps {
  lang: 'en' | 'hi';
  onGetReport: () => void;
}

const copy = {
  en: {
    tag: 'How It Works',
    headline: 'Three steps to your',
    headlineAccent: 'complete credit picture.',
    steps: [
      {
        num: '01',
        title: 'Enter Your Details',
        desc: 'Share your PAN number, mobile, and basic info. We use 256-bit encryption — your data never leaves our secure servers.',
        icon: 'IdentificationIcon',
        color: '#00D4AA',
      },
      {
        num: '02',
        title: 'We Fetch Your Report',
        desc: 'Our system securely pulls your credit data and runs it through 40+ health parameters in real time.',
        icon: 'ServerStackIcon',
        color: '#F5A623',
      },
      {
        num: '03',
        title: 'Get Your Health Report',
        desc: 'Receive a detailed breakdown: score, payment history, utilization ratio, open accounts, and personalized improvement tips.',
        icon: 'DocumentChartBarIcon',
        color: '#7FFFDF',
      },
    ],
    timeLabel: '< 60 seconds',
    timeDesc: 'Average report delivery time',
    imgAlt: 'Person reviewing financial documents on a laptop in a modern office with warm lighting',
    cta: 'Get My Free Report',
  },
  hi: {
    tag: 'यह कैसे काम करता है',
    headline: 'तीन आसान चरणों में',
    headlineAccent: 'पूरी क्रेडिट जानकारी।',
    steps: [
      {
        num: '01',
        title: 'अपनी जानकारी दर्ज करें',
        desc: 'अपना PAN नंबर, मोबाइल और बुनियादी जानकारी दें। हम 256-बिट एन्क्रिप्शन उपयोग करते हैं।',
        icon: 'IdentificationIcon',
        color: '#00D4AA',
      },
      {
        num: '02',
        title: 'हम रिपोर्ट लाते हैं',
        desc: 'हमारा सिस्टम आपका क्रेडिट डेटा सुरक्षित रूप से लाकर 40+ स्वास्थ्य मापदंडों पर जाँचता है।',
        icon: 'ServerStackIcon',
        color: '#F5A623',
      },
      {
        num: '03',
        title: 'हेल्थ रिपोर्ट पाएं',
        desc: 'विस्तृत विश्लेषण पाएं: स्कोर, भुगतान इतिहास, उपयोग अनुपात, खुले खाते और सुधार के सुझाव।',
        icon: 'DocumentChartBarIcon',
        color: '#7FFFDF',
      },
    ],
    timeLabel: '< 60 सेकंड',
    timeDesc: 'औसत रिपोर्ट डिलीवरी समय',
    imgAlt: 'आधुनिक कार्यालय में लैपटॉप पर वित्तीय दस्तावेज़ देखता व्यक्ति',
    cta: 'मुफ़्त रिपोर्ट पाएं',
  },
};

export default function HowItWorksSection({ lang, onGetReport }: HowItWorksSectionProps) {
  const t = copy[lang];
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.1 }
    );

    const els = sectionRef.current?.querySelectorAll('.scroll-reveal');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* subtle bg */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16 scroll-reveal">
          <span className="tag tag-primary mb-5 inline-flex">{t.tag}</span>
          <h2 className="section-headline text-fg">
            {t.headline}{' '}
            <span className="font-serif italic gradient-text-primary">{t.headlineAccent}</span>
          </h2>
        </div>

        {/* Asymmetric layout: steps left, image right */}
        <div className="grid lg:grid-cols-5 gap-10 items-stretch">

          {/* Steps — 3 cols */}
          <div className="lg:col-span-3 space-y-4">
            {t.steps.map((step, i) => (
              <div
                key={i}
                className={`scroll-reveal scroll-reveal-delay-${i + 1} glass-card glass-card-hover rounded-3xl p-6 flex gap-5 items-start`}
              >
                {/* Number + line */}
                <div className="flex flex-col items-center gap-2 shrink-0">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm shrink-0"
                    style={{ background: `${step.color}18`, color: step.color, border: `1px solid ${step.color}30` }}
                  >
                    {step.num}
                  </div>
                  {i < 2 && <div className="w-px flex-1 min-h-[2rem]" style={{ background: `linear-gradient(to bottom, ${step.color}30, transparent)` }} />}
                </div>

                {/* Content */}
                <div className="flex-1 pt-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Icon name={step.icon as 'IdentificationIcon'} size={18} className="shrink-0" style={{ color: step.color }} />
                    <h3 className="text-lg font-bold text-fg">{step.title}</h3>
                  </div>
                  <p className="text-fg-muted text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}

            {/* Time badge */}
            <div className="scroll-reveal scroll-reveal-delay-4 flex items-center gap-4 pl-2">
              <div className="flex items-center gap-3 glass-card rounded-2xl px-5 py-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(0,212,170,0.15)' }}>
                  <Icon name="BoltIcon" size={16} className="text-primary" variant="solid" />
                </div>
                <div>
                  <p className="text-primary font-bold text-base">{t.timeLabel}</p>
                  <p className="text-fg-subtle text-xs">{t.timeDesc}</p>
                </div>
              </div>
              <button onClick={onGetReport} className="btn-primary flex items-center gap-2 px-6 py-3 text-sm">
                {t.cta}
                <Icon name="ArrowRightIcon" size={15} variant="solid" />
              </button>
            </div>
          </div>

          {/* Image — 2 cols */}
          <div className="lg:col-span-2 scroll-reveal scroll-reveal-delay-2">
            <div className="h-full min-h-72 rounded-4xl overflow-hidden relative" style={{ border: '1px solid rgba(0,212,170,0.12)' }}>
              <AppImage
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop"
                alt={t.imgAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              {/* overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/20 to-transparent" />
              {/* floating card */}
              <div className="absolute bottom-5 left-5 right-5 glass-card rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(0,212,170,0.15)' }}>
                    <Icon name="ShieldCheckIcon" size={20} className="text-primary" variant="solid" />
                  </div>
                  <div>
                    <p className="text-fg text-sm font-bold">{lang === 'en' ? 'Bank-Grade Security' : 'बैंक-स्तरीय सुरक्षा'}</p>
                    <p className="text-fg-muted text-xs">{lang === 'en' ? '256-bit SSL · ISO 27001' : '256-बिट SSL · ISO 27001'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}