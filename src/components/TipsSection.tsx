/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles, BookOpen, Clock, ShieldCheck, HeartHandshake, Award } from 'lucide-react';
import { FAQS } from '../data';
import { FAQItem } from '../types';

export default function TipsSection() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [faqFilter, setFaqFilter] = useState<'all' | 'registrations' | 'choices' | 'system'>('all');

  const steps = [
    {
      num: '١',
      title: 'استلام الكشوف والرقم السري',
      desc: 'بعد إعلان نتائج البكالوريا، تستلم شهادة النجاح المؤقتة التي تحتوي على المعدل العام وبها رقمك السري اللازم لفتح منصة التسجيلات.'
    },
    {
      num: '٢',
      title: 'ملء بطاقة الرغبات الإلكترونية',
      desc: 'الدخول لموقع (PROGRES) لتسجيل رغباتك المتسلسلة (بين 6 إلى 10 تخصصات مسموح لك بها حسب معدلك الموزون وشعتبك).'
    },
    {
      num: '٣',
      title: 'المعالجة الآلية والتوجيه',
      desc: 'تقوم خوارزمية الوزارة بمعالجة رغبات جميع الطلبة على المستوى الوطني وتوجيهك لأعلى رغبة تتطابق مع معدلك والمقاعد المتاحة.'
    },
    {
      num: '٤',
      title: 'التحويلات وتأكيد الرغبة',
      desc: 'بعد ظهور نتائج التوجيه الأولي، يمكنك تأكيد التوجيه أو تقديم طلب تحويل جامعي إلكتروني إذا كنت تستوفي شروط المعدل المطلوب.'
    },
    {
      num: '٥',
      title: 'التسجيل النهائي والرسوم',
      desc: 'دفع الرسوم الجامعية إلكترونياً عبر البطاقة الذهبية، وتحميل كرت الطالب وبذلك تصبح طالباً جامعياً رسمياً للعام الجديد!'
    }
  ];

  const filteredFaqs = faqFilter === 'all' 
    ? FAQS 
    : FAQS.filter(faq => faq.category === faqFilter);

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8" id="tips-and-faqs">
      {/* Step Progress Road */}
      <div className="bg-gradient-to-l from-slate-900 to-slate-950 text-white rounded-3xl p-6 md:p-8 shadow-xl mb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-24 h-24 bg-white/5 rounded-full blur-xl" />
        
        <div className="flex items-center gap-3 mb-8">
          <Clock className="h-6 w-6 text-emerald-400" />
          <div>
            <h3 className="text-xl sm:text-2xl font-black font-display text-white">مراحل التسجيل الجامعي الخمسة لدفعة 2026</h3>
            <p className="text-xs text-slate-400 mt-0.5">خطوات متسلسلة للنجاح في تحويل تفوقك في البكالوريا إلى مقعد جامعي مثالي</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative" id="registration-steps-timeline">
          {/* Subtle connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-10 right-10 h-0.5 bg-slate-800 z-0" />

          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center md:items-start text-center md:text-right space-y-3 group">
              <div className="h-10 w-10 rounded-full bg-emerald-600 border-4 border-slate-900 text-white font-extrabold flex items-center justify-center text-sm font-mono shadow-md group-hover:bg-emerald-500 group-hover:scale-105 transition-all">
                {step.num}
              </div>
              <div>
                <h4 className="font-bold text-sm sm:text-base text-white group-hover:text-emerald-300 transition-colors">{step.title}</h4>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* FAQs Accordion - 8 columns */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-display flex items-center gap-2">
              <HelpCircle className="h-6 w-6 text-emerald-600" />
              <span>الأسئلة الأكثر شيوعاً لطلبة البكالوريا</span>
            </h3>

            {/* Filter tags */}
            <div className="flex flex-wrap gap-1.5" id="faq-category-filters">
              {[
                { id: 'all', label: 'الكل' },
                { id: 'registrations', label: 'التسجيلات' },
                { id: 'choices', label: 'بطاقة الرغبات' },
                { id: 'system', label: 'حساب المعدل والنظام' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setFaqFilter(item.id as any);
                    setOpenFaqIdx(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    faqFilter === item.id
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-white border border-slate-100 hover:border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Accordion List */}
          <div className="space-y-3" id="faqs-accordion">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-100 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-right p-4 sm:p-5 flex justify-between items-center gap-4 hover:bg-slate-50/50 transition-colors cursor-pointer"
                    id={`faq-btn-${idx}`}
                  >
                    <span className="font-bold text-sm sm:text-base text-slate-900 font-display leading-snug">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-emerald-600 shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="border-t border-slate-100 bg-slate-50/30 overflow-hidden"
                      >
                        <div className="p-4 sm:p-5 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium whitespace-pre-line text-right">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Side Tips Cards - 4 columns */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-xl font-bold text-slate-900 font-display flex items-center gap-2 border-b border-slate-100 pb-2">
            <Sparkles className="h-5 w-5 text-emerald-600" />
            <span>نصائح ذهبية للتوجيه الجامعي</span>
          </h3>

          <div className="space-y-4" id="golden-tips-list">
            <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm text-right space-y-2">
              <div className="h-8 w-8 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 mb-1">
                <Award className="h-4 w-4 text-emerald-700" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">اختر بناء على قدراتك وشغفك أولاً</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                تجنب اختيار التخصص فقط لإرضاء "الرأي العام" أو من أجل مسمى رنان. النجاح والتميز والوظيفة تصنعها رغبتك وطاقتك في المذاكرة والابتكار ضمن هذا المجال.
              </p>
            </div>

            <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm text-right space-y-2">
              <div className="h-8 w-8 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 mb-1">
                <ShieldCheck className="h-4 w-4 text-emerald-700" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">لا تتجاهل المنشورات الرسمية للوزارة</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                تأكد دائماً من قراءة المنشور الوزاري (بوابة حائز بكالوريا 2026) والاطلاع على التخصصات المتاحة جغرافياً ومعدلات القبول الموزونة الدقيقة لكل تخصص وشعبة قبل التسجيل.
              </p>
            </div>

            <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm text-right space-y-2">
              <div className="h-8 w-8 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 mb-1">
                <HeartHandshake className="h-4 w-4 text-emerald-700" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">ركّز على تخصصات الذكاء الاصطناعي والرقمنة</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                العالم يسير بسرعة نحو الرقمنة الشاملة. تخصصات التكنولوجيا والإحصاء التطبيقي والمالية الحديثة والتسويق الرقمي توفر ميزة تنافسية ممتازة لآفاق سوق الشغل المستقبلية.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
