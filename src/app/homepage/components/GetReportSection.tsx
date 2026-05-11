'use client';

import React, { useRef, useEffect, useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import { createClient } from '@/lib/supabase/client';

interface GetReportSectionProps {
  lang: 'en' | 'hi';
  formRef: React.RefObject<HTMLDivElement | null>;
}

const copy = {
  en: {
    tag: 'Get Your Free Report',
    headline: 'Check your credit score.',
    headlineAccent: 'Right now. For free.',
    sub: 'Fill in your details below. We fetch your report securely and deliver a full health analysis instantly.',
    fields: {
      name: { label: 'Full Name', placeholder: 'As per PAN card' },
      pan: { label: 'PAN Number', placeholder: 'ABCDE1234F' },
      mobile: { label: 'Mobile Number', placeholder: '+91 98765 43210' },
      dob: { label: 'Date of Birth', placeholder: 'DD/MM/YYYY' },
      consent: 'I consent to fetching my credit report. I have read the Privacy Policy and Terms of Use.',
      documents: { label: 'Upload Documents (Optional)', placeholder: 'PDF, JPG, PNG — max 10MB each' },
    },
    cta: 'Get My Free Credit Report',
    processing: 'Submitting your request...',
    success: {
      title: 'Report Request Submitted!',
      desc: "We\'re generating your credit health report. You\'ll receive it on your mobile within 60 seconds.",
      back: 'Submit Another',
    },
    note: '🔒 Your data is encrypted and never shared.',
    whyFree: {
      title: 'Why is this free?',
      desc: 'We believe every Indian borrower deserves to know their credit health. We monetize through optional premium advisory services — never by charging for basic reports.',
    },
    uploadStatus: {
      uploading: 'Uploading files...',
      uploaded: (n: number) => `${n} file${n > 1 ? 's' : ''} uploaded`,
      error: 'File upload failed. Please try again.',
    },
  },
  hi: {
    tag: 'मुफ़्त रिपोर्ट पाएं',
    headline: 'अपना क्रेडिट स्कोर जाँचें।',
    headlineAccent: 'अभी। मुफ़्त में।',
    sub: 'नीचे अपनी जानकारी भरें। हम सुरक्षित रूप से आपकी रिपोर्ट लाकर तुरंत पूरा विश्लेषण देते हैं।',
    fields: {
      name: { label: 'पूरा नाम', placeholder: 'PAN कार्ड के अनुसार' },
      pan: { label: 'PAN नंबर', placeholder: 'ABCDE1234F' },
      mobile: { label: 'मोबाइल नंबर', placeholder: '+91 98765 43210' },
      dob: { label: 'जन्म तिथि', placeholder: 'DD/MM/YYYY' },
      consent: 'मैं मेरी क्रेडिट रिपोर्ट लाने की सहमति देता/देती हूं। मैंने गोपनीयता नीति और उपयोग की शर्तें पढ़ी हैं।',
      documents: { label: 'दस्तावेज़ अपलोड करें (वैकल्पिक)', placeholder: 'PDF, JPG, PNG — अधिकतम 10MB प्रत्येक' },
    },
    cta: 'मुफ़्त क्रेडिट रिपोर्ट पाएं',
    processing: 'अनुरोध सबमिट हो रहा है...',
    success: {
      title: 'अनुरोध सबमिट हो गया!',
      desc: 'हम आपकी क्रेडिट हेल्थ रिपोर्ट तैयार कर रहे हैं। 60 सेकंड में आपके मोबाइल पर मिलेगी।',
      back: 'दूसरा अनुरोध करें',
    },
    note: '🔒 आपका डेटा एन्क्रिप्टेड है और कभी साझा नहीं किया जाता।',
    whyFree: {
      title: 'यह मुफ़्त क्यों है?',
      desc: 'हमारा मानना है कि हर भारतीय उधारकर्ता को अपनी क्रेडिट सेहत जाननी चाहिए। हम वैकल्पिक प्रीमियम सेवाओं से कमाते हैं — बुनियादी रिपोर्ट के लिए कभी शुल्क नहीं।',
    },
    uploadStatus: {
      uploading: 'फ़ाइलें अपलोड हो रही हैं...',
      uploaded: (n: number) => `${n} फ़ाइल${n > 1 ? 'ें' : ''} अपलोड हुई`,
      error: 'फ़ाइल अपलोड विफल। कृपया पुनः प्रयास करें।',
    },
  },
};

interface FormState {
  name: string;
  pan: string;
  mobile: string;
  dob: string;
  consent: boolean;
}

interface FormErrors {
  name?: string;
  pan?: string;
  mobile?: string;
  dob?: string;
  consent?: string;
  upload?: string;
}

export default function GetReportSection({ lang, formRef }: GetReportSectionProps) {
  const t = copy[lang];
  const sectionRef = useRef<HTMLElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<FormState>({ name: '', pan: '', mobile: '', dob: '', consent: false });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState<'idle' | 'uploading' | 'done' | 'error'>('idle');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.08 }
    );
    const els = sectionRef.current?.querySelectorAll('.scroll-reveal');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = lang === 'en' ? 'Name is required' : 'नाम आवश्यक है';
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(form.pan.toUpperCase())) {
      e.pan = lang === 'en' ? 'Enter a valid PAN (e.g. ABCDE1234F)' : 'वैध PAN दर्ज करें (जैसे ABCDE1234F)';
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\D/g, '').slice(-10))) {
      e.mobile = lang === 'en' ? 'Enter a valid 10-digit mobile number' : 'वैध 10-अंकीय मोबाइल नंबर दर्ज करें';
    }
    if (!form.dob) e.dob = lang === 'en' ? 'Date of birth is required' : 'जन्म तिथि आवश्यक है';
    if (!form.consent) e.consent = lang === 'en' ? 'Consent is required to proceed' : 'आगे बढ़ने के लिए सहमति आवश्यक है';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validFiles = files.filter((f) => f.size <= 10 * 1024 * 1024);
    if (validFiles.length < files.length) {
      setErrors((prev) => ({
        ...prev,
        upload: lang === 'en' ? 'Some files exceed 10MB and were removed.' : 'कुछ फ़ाइलें 10MB से बड़ी हैं और हटा दी गई हैं।',
      }));
    } else {
      setErrors((prev) => ({ ...prev, upload: undefined }));
    }
    setSelectedFiles(validFiles);
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setErrors({});

    try {
      const supabase = createClient();

      // 1. Insert case submission into Supabase DB
      const { data: submission, error: dbError } = await supabase
        .from('case_submissions')
        .insert({
          full_name: form.name.trim(),
          pan_number: form.pan.toUpperCase(),
          mobile: form.mobile.replace(/\D/g, '').slice(-10),
          date_of_birth: form.dob,
          status: 'pending',
        })
        .select('id')
        .single();

      if (dbError) {
        console.error('DB insert error:', dbError.message);
        setErrors({ name: lang === 'en' ? 'Submission failed. Please try again.' : 'सबमिशन विफल। कृपया पुनः प्रयास करें।' });
        setLoading(false);
        return;
      }

      const caseId = submission?.id;

      // 2. Upload files to Supabase Storage if any selected
      if (selectedFiles.length > 0 && caseId) {
        setUploadProgress('uploading');
        const uploadResults = await Promise.all(
          selectedFiles.map(async (file) => {
            const ext = file.name.split('.').pop();
            const filePath = `${caseId}/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
            const { error: storageError } = await supabase.storage
              .from('case-documents')
              .upload(filePath, file, { cacheControl: '3600', upsert: false });
            return storageError;
          })
        );

        const hasError = uploadResults.some((err) => err !== null);
        if (hasError) {
          setUploadProgress('error');
          setErrors((prev) => ({ ...prev, upload: t.uploadStatus.error }));
        } else {
          setUploadProgress('done');
        }
      }

      setLoading(false);
      setSubmitted(true);
    } catch (err: any) {
      console.error('Submit error:', err?.message);
      setErrors({ name: lang === 'en' ? 'Something went wrong. Please try again.' : 'कुछ गलत हुआ। कृपया पुनः प्रयास करें।' });
      setLoading(false);
    }
  };

  return (
    <section id="get-report" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute inset-0 opacity-8" style={{ background: 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(0,212,170,0.08), transparent)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6" ref={formRef as React.RefObject<HTMLDivElement>}>
        <div className="text-center mb-14 scroll-reveal">
          <span className="tag tag-primary mb-5 inline-flex">{t.tag}</span>
          <h2 className="section-headline text-fg">
            {t.headline}{' '}
            <span className="font-serif italic gradient-text-primary">{t.headlineAccent}</span>
          </h2>
          <p className="text-fg-muted mt-4 max-w-lg mx-auto">{t.sub}</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">

          {/* Form — 3 cols */}
          <div className="lg:col-span-3 scroll-reveal">
            <div className="glass-card rounded-4xl p-7 sm:p-9">
              {submitted ? (
                <div className="text-center py-10 space-y-5">
                  <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center" style={{ background: 'rgba(0,212,170,0.15)', border: '2px solid rgba(0,212,170,0.4)' }}>
                    <Icon name="CheckCircleIcon" size={32} className="text-primary" variant="solid" />
                  </div>
                  <h3 className="text-2xl font-bold text-fg">{t.success.title}</h3>
                  <p className="text-fg-muted max-w-sm mx-auto">{t.success.desc}</p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', pan: '', mobile: '', dob: '', consent: false });
                      setSelectedFiles([]);
                      setUploadProgress('idle');
                    }}
                    className="btn-ghost px-6 py-3 text-sm mt-4"
                  >
                    {t.success.back}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Name + PAN row */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-fg-muted mb-1.5">{t.fields.name.label}</label>
                      <input
                        type="text"
                        className="form-input w-full px-4 py-3 text-sm"
                        placeholder={t.fields.name.placeholder}
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                      {errors.name && <p className="text-danger text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-fg-muted mb-1.5">{t.fields.pan.label}</label>
                      <input
                        type="text"
                        className="form-input w-full px-4 py-3 text-sm uppercase"
                        placeholder={t.fields.pan.placeholder}
                        value={form.pan}
                        onChange={(e) => setForm({ ...form, pan: e.target.value.toUpperCase() })}
                        maxLength={10}
                      />
                      {errors.pan && <p className="text-danger text-xs mt-1">{errors.pan}</p>}
                    </div>
                  </div>

                  {/* Mobile + DOB row */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-fg-muted mb-1.5">{t.fields.mobile.label}</label>
                      <input
                        type="tel"
                        className="form-input w-full px-4 py-3 text-sm"
                        placeholder={t.fields.mobile.placeholder}
                        value={form.mobile}
                        onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      />
                      {errors.mobile && <p className="text-danger text-xs mt-1">{errors.mobile}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-fg-muted mb-1.5">{t.fields.dob.label}</label>
                      <input
                        type="date"
                        className="form-input w-full px-4 py-3 text-sm"
                        value={form.dob}
                        onChange={(e) => setForm({ ...form, dob: e.target.value })}
                        max={new Date().toISOString().split('T')[0]}
                      />
                      {errors.dob && <p className="text-danger text-xs mt-1">{errors.dob}</p>}
                    </div>
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="block text-sm font-semibold text-fg-muted mb-1.5">{t.fields.documents.label}</label>
                    <div
                      className="relative rounded-2xl border-2 border-dashed transition-all cursor-pointer"
                      style={{ borderColor: 'rgba(0,212,170,0.3)', background: 'rgba(0,212,170,0.03)' }}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                        className="sr-only"
                        onChange={handleFileChange}
                      />
                      <div className="flex flex-col items-center justify-center py-5 px-4 text-center">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2" style={{ background: 'rgba(0,212,170,0.12)' }}>
                          <Icon name="ArrowUpTrayIcon" size={20} className="text-primary" />
                        </div>
                        <p className="text-sm text-fg-muted">
                          {lang === 'en' ? 'Click to upload or drag & drop' : 'अपलोड करने के लिए क्लिक करें'}
                        </p>
                        <p className="text-xs text-fg-subtle mt-1">{t.fields.documents.placeholder}</p>
                      </div>
                    </div>

                    {/* Selected files list */}
                    {selectedFiles.length > 0 && (
                      <div className="mt-2 space-y-1.5">
                        {selectedFiles.map((file, i) => (
                          <div key={i} className="flex items-center justify-between px-3 py-2 rounded-xl" style={{ background: 'rgba(0,212,170,0.08)', border: '1px solid rgba(0,212,170,0.15)' }}>
                            <div className="flex items-center gap-2 min-w-0">
                              <Icon name="DocumentIcon" size={14} className="text-primary shrink-0" />
                              <span className="text-xs text-fg-muted truncate">{file.name}</span>
                              <span className="text-xs text-fg-subtle shrink-0">({(file.size / 1024).toFixed(0)} KB)</span>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                              className="ml-2 shrink-0 text-fg-subtle hover:text-danger transition-colors"
                            >
                              <Icon name="XMarkIcon" size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Upload status */}
                    {uploadProgress === 'uploading' && (
                      <p className="text-xs text-primary mt-1 flex items-center gap-1">
                        <svg className="animate-spin w-3 h-3" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        {t.uploadStatus.uploading}
                      </p>
                    )}
                    {uploadProgress === 'done' && (
                      <p className="text-xs text-primary mt-1">✓ {t.uploadStatus.uploaded(selectedFiles.length)}</p>
                    )}
                    {errors.upload && <p className="text-danger text-xs mt-1">{errors.upload}</p>}
                  </div>

                  {/* Consent */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <div className="relative mt-0.5 shrink-0">
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={form.consent}
                          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                        />
                        <div
                          className="w-5 h-5 rounded-md flex items-center justify-center transition-all"
                          style={{
                            background: form.consent ? '#00D4AA' : 'transparent',
                            border: form.consent ? '2px solid #00D4AA' : '2px solid rgba(0,212,170,0.3)',
                          }}
                        >
                          {form.consent && <Icon name="CheckIcon" size={12} className="text-bg" variant="solid" />}
                        </div>
                      </div>
                      <span className="text-xs text-fg-muted leading-relaxed">{t.fields.consent}</span>
                    </label>
                    {errors.consent && <p className="text-danger text-xs mt-1 pl-8">{errors.consent}</p>}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full py-4 text-base flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        {t.processing}
                      </>
                    ) : (
                      <>
                        <Icon name="DocumentMagnifyingGlassIcon" size={20} />
                        {t.cta}
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-fg-subtle">{t.note}</p>
                </form>
              )}
            </div>
          </div>

          {/* Right sidebar — 2 cols */}
          <div className="lg:col-span-2 space-y-5">
            {/* Why Free */}
            <div className="scroll-reveal scroll-reveal-delay-1 glass-card rounded-4xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(245,166,35,0.12)', border: '1px solid rgba(245,166,35,0.2)' }}>
                  <Icon name="QuestionMarkCircleIcon" size={20} className="text-accent" />
                </div>
                <h4 className="text-base font-bold text-fg">{t.whyFree.title}</h4>
              </div>
              <p className="text-sm text-fg-muted leading-relaxed">{t.whyFree.desc}</p>
            </div>

            {/* What you'll get */}
            <div className="scroll-reveal scroll-reveal-delay-2 glass-card rounded-4xl p-6">
              <h4 className="text-sm font-bold text-fg-muted uppercase tracking-wider mb-4">
                {lang === 'en' ? "What you'll receive" : 'आपको क्या मिलेगा'}
              </h4>
              <div className="space-y-3">
                {(lang === 'en'
                  ? ['Credit Score (300–900)', 'Payment History Analysis', 'Credit Utilization Ratio', 'Loan Account Breakdown', 'Personalised Improvement Tips', 'PDF Report Download']
                  : ['क्रेडिट स्कोर (300–900)', 'भुगतान इतिहास विश्लेषण', 'क्रेडिट उपयोग अनुपात', 'लोन खाता विवरण', 'व्यक्तिगत सुधार सुझाव', 'PDF रिपोर्ट डाउनलोड']
                ).map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ background: 'rgba(0,212,170,0.15)' }}>
                      <Icon name="CheckIcon" size={11} className="text-primary" variant="solid" />
                    </div>
                    <span className="text-sm text-fg-muted">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Security chips */}
            <div className="scroll-reveal scroll-reveal-delay-3 flex flex-wrap gap-2">
              {(['256-bit SSL', 'ISO 27001', 'RBI Compliant', lang === 'en' ? 'No Data Selling' : 'डेटा नहीं बेचते'] as string[]).map((chip, i) => (
                <span key={i} className="tag tag-primary">{chip}</span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}