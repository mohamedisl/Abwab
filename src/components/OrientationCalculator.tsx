/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, CheckCircle2, AlertTriangle, ArrowLeft, RefreshCw, Star, Info, GraduationCap, Flame, Briefcase } from 'lucide-react';
import { SPECIALIZATIONS, HIGH_SCHOOLS } from '../data';
import { Specialization, School, BacStream } from '../types';

interface OrientationCalculatorProps {
  onSelectSpecialty: (spec: Specialization) => void;
  onSelectSchool: (school: School) => void;
}

type Interest = 
  | 'tech' 
  | 'health' 
  | 'business' 
  | 'languages' 
  | 'law' 
  | 'psychology' 
  | 'architecture' 
  | 'education';

export default function OrientationCalculator({ onSelectSpecialty, onSelectSchool }: OrientationCalculatorProps) {
  const [stream, setStream] = useState<BacStream>('علوم تجريبية');
  const [score, setScore] = useState<number>(14.5);
  const [interest, setInterest] = useState<Interest>('tech');
  const [isCalculated, setIsCalculated] = useState(false);
  const [calculatedResults, setCalculatedResults] = useState<{
    guaranteedSpecs: Specialization[];
    stretchSpecs: Specialization[];
    recommendedSchools: School[];
  }>({ guaranteedSpecs: [], stretchSpecs: [], recommendedSchools: [] });

  const streams: BacStream[] = [
    'علوم تجريبية',
    'رياضيات',
    'تقني رياضي',
    'تسيير واقتصاد',
    'آداب وفلسفة',
    'لغات أجنبية'
  ];

  const interests = [
    { id: 'tech', label: 'التكنولوجيا، البرمجة والهندسة', desc: 'شغف بالحواسيب والابتكارات الهندسية' },
    { id: 'health', label: 'الطب والصحة والعلوم الحيوية', desc: 'حب رعاية الآخرين وأبحاث الأحياء' },
    { id: 'business', label: 'إدارة الأعمال، المالية والريادة', desc: 'طموح التخطيط والتجارة والاستثمار' },
    { id: 'languages', label: 'اللغات، الترجمة والصحافة', desc: 'القدرة على التعبير والتواصل الفعال' },
    { id: 'law', label: 'القانون والعلوم السياسية والعدل', desc: 'حب موازنة الحقوق والتحليل والتشريع' },
    { id: 'psychology', label: 'علم النفس والعمل الاجتماعي والتربوي', desc: 'الرغبة في فهم النفس وعلاج النطق' },
    { id: 'architecture', label: 'العمارة والتصميم الإبداعي', desc: 'دمج الرسم والجماليات بالهندسة الفراغية' },
    { id: 'education', label: 'التعليم والتربية وتكوين الأجيال', desc: 'شغف بمشاركة العلوم والتدريس للآخرين' }
  ];

  const handleCalculate = () => {
    // 1. Filter Specializations by Stream compatibility
    const compatibleSpecs = SPECIALIZATIONS.filter(spec => 
      spec.requiredStreams.includes(stream)
    );

    // 2. Classify by score compatibility
    // Guaranteed: Score >= minScoreRequired
    // Stretch: Score is within 1.2 point below minScoreRequired (ambitious but possible)
    const guaranteedSpecs = compatibleSpecs.filter(spec => score >= spec.minScoreRequired);
    const stretchSpecs = compatibleSpecs.filter(spec => score < spec.minScoreRequired && score >= (spec.minScoreRequired - 1.2));

    // 3. Score based on selected Interest to sort them
    const sortByCategoryPreference = (a: Specialization, b: Specialization) => {
      const getPriority = (spec: Specialization) => {
        if (interest === 'tech' && spec.category === 'engineering') return 3;
        if (interest === 'health' && spec.category === 'natural_science') return 3;
        if (interest === 'business' && spec.category === 'economics') return 3;
        if (interest === 'languages' && spec.id === 'translation') return 3;
        if (interest === 'languages' && spec.id === 'journalism_media') return 2;
        if (interest === 'law' && spec.id === 'law') return 3;
        if (interest === 'psychology' && spec.id === 'psychology') return 3;
        if (interest === 'architecture' && spec.id === 'architecture') return 3;
        return 0; // Default or secondary
      };

      return getPriority(b) - getPriority(a);
    };

    const sortedGuaranteed = [...guaranteedSpecs].sort(sortByCategoryPreference);
    const sortedStretch = [...stretchSpecs].sort(sortByCategoryPreference);

    // 4. Recommend Elite Schools
    // Filtering schools by matched profile
    const recommendedSchools = HIGH_SCHOOLS.filter(school => {
      // Check if any of school's description/name/specialties align with stream and score
      const isEligibleByStream = 
        (stream === 'علوم تجريبية' || stream === 'رياضيات' || stream === 'تقني رياضي') && 
        (school.id === 'esi_algiers' || school.id === 'enp_algiers' || school.id === 'ens_algiers') ||
        (stream === 'تسيير واقتصاد' && school.id === 'esc_esaa') ||
        (stream === 'آداب وفلسفة' || stream === 'لغات أجنبية') && (school.id === 'ens_algiers');

      const isEligibleByScore = score >= 13.0; // Generally high schools require higher scores

      return isEligibleByStream && isEligibleByScore;
    });

    setCalculatedResults({
      guaranteedSpecs: sortedGuaranteed,
      stretchSpecs: sortedStretch,
      recommendedSchools: recommendedSchools
    });
    setIsCalculated(true);

    // Scroll to results cleanly
    setTimeout(() => {
      const el = document.getElementById('orientation-results');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleReset = () => {
    setIsCalculated(false);
    setScore(14.5);
    setStream('علوم تجريبية');
    setInterest('tech');
  };

  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-xl max-w-5xl mx-auto" id="orientation-calculator">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
        <div className="bg-emerald-100 text-emerald-800 p-2.5 rounded-xl">
          <Calculator className="h-6 w-6 text-emerald-700" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 font-display">مستشار التوجيه الجامعي الذكي</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">أدخل معطيات البكالوريا والاهتمامات وسيقوم محاكينا باقتراح التخصصات المناسبة لك</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Form Controls - 5 columns on desktop */}
        <div className="md:col-span-5 space-y-6">
          {/* 1. Original Bac Stream */}
          <div>
            <label className="block text-sm font-bold text-slate-900 mb-2">1. الشعبة الأصلية في البكالوريا:</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-2" id="stream-selector">
              {streams.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStream(s)}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all text-center cursor-pointer ${
                    stream === s
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-100'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Baccalaureate Average Score */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-bold text-slate-900">2. معدل البكالوريا العام (أو الموزون):</label>
              <div className="bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-xl text-lg font-black text-emerald-700 font-mono">
                {score.toFixed(2)}/20
              </div>
            </div>

            <div className="space-y-3">
              <input
                type="range"
                min="10"
                max="20"
                step="0.05"
                value={score}
                onChange={(e) => setScore(parseFloat(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                id="score-slider"
              />
              <div className="flex justify-between text-xs text-slate-400 font-mono">
                <span>10.00 (مقبول)</span>
                <span>15.00 (جيد جداً)</span>
                <span>20.00 (ممتاز)</span>
              </div>
            </div>

            {/* Direct Input Field for high precision */}
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">أو اكتب المعدل بدقة:</span>
              <input
                type="number"
                min="10.00"
                max="20.00"
                step="0.01"
                value={score}
                onChange={(e) => {
                  let val = parseFloat(e.target.value);
                  if (isNaN(val)) val = 10;
                  if (val > 20) val = 20;
                  setScore(val);
                }}
                className="w-24 px-2.5 py-1.5 border border-slate-200 rounded-lg text-sm text-center font-bold text-slate-800 outline-none focus:border-emerald-500 font-mono"
                id="score-exact-input"
              />
            </div>
          </div>

          {/* 3. Interests Selection */}
          <div>
            <label className="block text-sm font-bold text-slate-900 mb-2">3. ما هو شغفك واهتمامك الأبرز؟</label>
            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1" id="interest-selector">
              {interests.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setInterest(item.id as Interest)}
                  className={`w-full text-right p-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all flex items-start gap-3 cursor-pointer ${
                    interest === item.id
                      ? 'bg-emerald-50/50 border-emerald-500 text-emerald-950 shadow-inner'
                      : 'bg-white border-slate-100 text-slate-700 hover:border-slate-200 hover:bg-slate-50/50'
                  }`}
                >
                  <div className={`mt-1.5 h-3.5 w-3.5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    interest === item.id ? 'border-emerald-600 bg-emerald-600' : 'border-slate-300 bg-white'
                  }`}>
                    {interest === item.id && <div className="h-1 w-1 rounded-full bg-white" />}
                  </div>
                  <div>
                    <div className="font-bold">{item.label}</div>
                    <div className="text-slate-400 font-medium text-[11px] mt-0.5">{item.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Simulate Action Button */}
          <button
            onClick={handleCalculate}
            className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-lg shadow-emerald-100 hover:shadow-emerald-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
            id="calculate-btn"
          >
            <RefreshCw className="h-5 w-5 animate-spin-hover" />
            <span>إجراء محاكاة التوجيه والتوافق</span>
          </button>
        </div>

        {/* Informative Intro / Results Display - 7 columns */}
        <div className="md:col-span-7 bg-slate-50/50 border border-slate-100 rounded-3xl p-4 sm:p-6 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {!isCalculated ? (
              <motion.div
                key="welcome-panel"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center p-6 space-y-6"
                id="matcher-welcome"
              >
                <div className="h-20 w-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 shadow-inner">
                  <GraduationCap className="h-10 w-10 text-emerald-700" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 font-display">ابدأ خطوتك نحو غدك</h3>
                  <p className="text-sm text-slate-500 max-w-sm leading-relaxed mx-auto">
                    حدد شعبتك الحالية ومعدلك المحصل عليه والقطاع الذي يثير فضولك وشغفك، ثم اضغط على زر المحاكاة للحصول على توجيه دقيق وخيارات مقترحة تناسب طموحاتك ومعدلك!
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 w-full max-w-sm pt-4 border-t border-slate-200/50">
                  <div className="bg-white p-3 rounded-xl border border-slate-100 text-right">
                    <span className="block text-emerald-600 font-bold text-xs">مطابقة ذكية</span>
                    <span className="text-[11px] text-slate-400">حسب مقاعد ومعدلات الوزارة المقررة</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-100 text-right">
                    <span className="block text-emerald-600 font-bold text-xs">فرص النخبة</span>
                    <span className="text-[11px] text-slate-400">بما فيها المدارس الوطنية العليا</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="results-panel"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
                id="orientation-results"
              >
                {/* Header of results */}
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-slate-800">
                    نتائج المحاكاة لـ: <span className="text-emerald-700 font-extrabold">بـكـالـوريـا {stream} ({score.toFixed(2)})</span>
                  </span>
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-900 font-bold cursor-pointer"
                    id="reset-matcher-btn"
                  >
                    <RefreshCw className="h-3 w-3" />
                    <span>إعادة الضبط</span>
                  </button>
                </div>

                {/* Match Summary Indicator */}
                <div className="bg-gradient-to-l from-emerald-800 to-teal-950 text-white p-5 rounded-2xl shadow-md space-y-2 relative overflow-hidden">
                  <div className="absolute top-0 left-0 -mt-4 -ml-4 w-16 h-16 bg-white/10 rounded-full blur-lg" />
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-300 fill-yellow-300" />
                    <span className="text-sm font-extrabold text-teal-200">تحليل الملاءمة والفرص للتخصصات</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium">
                    تم العثور على <span className="font-bold text-emerald-300">{calculatedResults.guaranteedSpecs.length}</span> تخصصاً مضموناً متاحاً لمعدلك الحالي وشعبتك، مع وجود <span className="font-bold text-amber-300">{calculatedResults.stretchSpecs.length}</span> تخصصاً إضافياً طموحاً يحتاج لمنافسة خفيفة.
                  </p>
                </div>

                {/* 1. Elite High Schools Recommendations if any */}
                {calculatedResults.recommendedSchools.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-50 p-2 rounded-lg">
                      <Flame className="h-4 w-4" />
                      <span>مدارس النخبة المقترحة المناسبة لملفك الجامعي:</span>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5">
                      {calculatedResults.recommendedSchools.slice(0, 2).map(school => (
                        <div
                          key={school.id}
                          className="bg-white border border-amber-100/70 rounded-xl p-3.5 hover:border-amber-200 hover:shadow-sm transition-all text-right relative flex justify-between items-center group"
                        >
                          <div>
                            <span className="inline-block px-2 py-0.5 rounded-md bg-amber-100/60 text-amber-800 text-[10px] font-bold mb-1">
                              مدرسة وطنية عليا
                            </span>
                            <h4 className="font-bold text-slate-900 text-sm">{school.name}</h4>
                            <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{school.description}</p>
                          </div>
                          <button
                            onClick={() => onSelectSchool(school)}
                            className="bg-slate-50 hover:bg-amber-50 text-slate-600 hover:text-amber-800 p-2 rounded-lg transition-colors cursor-pointer"
                            title="مشاهدة تفاصيل المدرسة"
                          >
                            <ArrowLeft className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. Guaranteed Specializations */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900 px-1">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>تخصصات تناسب معدلك ومضمونة مبدئياً:</span>
                  </div>

                  {calculatedResults.guaranteedSpecs.length === 0 ? (
                    <div className="bg-white rounded-xl p-4 text-center border text-xs text-slate-400">
                      لا توجد تخصصات مضمونة متاحة لمعدل {score.toFixed(2)} في شعبة {stream}. جرب رفع المعدل للاطلاع على المزيد.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {calculatedResults.guaranteedSpecs.slice(0, 4).map((spec) => (
                        <div
                          key={spec.id}
                          className="bg-white border border-slate-100 rounded-xl p-3.5 hover:border-emerald-300 hover:shadow-sm transition-all text-right flex flex-col justify-between h-36"
                        >
                          <div>
                            <div className="flex justify-between items-start gap-1">
                              <span className="text-[10px] font-bold text-slate-400">{spec.studyDuration.split(' ')[0]} سنوات</span>
                              <span className="inline-block px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-[9px] font-bold">
                                مضمونة • {spec.minScoreRequired.toFixed(1)}
                              </span>
                            </div>
                            <h4 className="font-bold text-slate-900 text-sm mt-1.5 line-clamp-1">{spec.name}</h4>
                            <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{spec.description}</p>
                          </div>
                          <div className="flex justify-between items-center pt-2 mt-2 border-t border-slate-50">
                            <span className="text-[9px] font-semibold text-emerald-600 bg-emerald-50/50 px-1.5 py-0.5 rounded-md">
                              طلب سوق العمل: {spec.demandRate}
                            </span>
                            <button
                              onClick={() => onSelectSpecialty(spec)}
                              className="text-[10px] font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 cursor-pointer"
                            >
                              <span>التفاصيل</span>
                              <ArrowLeft className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 3. Stretch Specializations */}
                {calculatedResults.stretchSpecs.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900 px-1">
                      <AlertTriangle className="h-4 w-4 text-amber-500" />
                      <span>تخصصات قريبة من معدلك (تتطلب منافسة أو معدل موزون):</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {calculatedResults.stretchSpecs.slice(0, 2).map((spec) => (
                        <div
                          key={spec.id}
                          className="bg-white border border-slate-100 rounded-xl p-3.5 hover:border-amber-300 hover:shadow-sm transition-all text-right flex flex-col justify-between h-36"
                        >
                          <div>
                            <div className="flex justify-between items-start gap-1">
                              <span className="text-[10px] font-bold text-slate-400">{spec.studyDuration.split(' ')[0]} سنوات</span>
                              <span className="inline-block px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-800 text-[9px] font-bold">
                                طموحة • {spec.minScoreRequired.toFixed(1)}
                              </span>
                            </div>
                            <h4 className="font-bold text-slate-900 text-sm mt-1.5 line-clamp-1">{spec.name}</h4>
                            <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{spec.description}</p>
                          </div>
                          <div className="flex justify-between items-center pt-2 mt-2 border-t border-slate-50">
                            <span className="text-[9px] font-semibold text-slate-400">الفرق: -{(spec.minScoreRequired - score).toFixed(2)}</span>
                            <button
                              onClick={() => onSelectSpecialty(spec)}
                              className="text-[10px] font-bold text-amber-700 hover:text-amber-800 flex items-center gap-0.5 cursor-pointer"
                            >
                              <span>التفاصيل</span>
                              <ArrowLeft className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
