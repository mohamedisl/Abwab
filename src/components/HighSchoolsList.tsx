/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Landmark, Pin, GraduationCap, X, Award, CheckCircle2, Star, Calendar, ShieldCheck, HeartHandshake } from 'lucide-react';
import { HIGH_SCHOOLS } from '../data';
import { School } from '../types';

interface HighSchoolsListProps {
  selectedSchool: School | null;
  setSelectedSchool: (school: School | null) => void;
}

export default function HighSchoolsList({ selectedSchool, setSelectedSchool }: HighSchoolsListProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8" id="high-schools-portal">
      {/* Title & Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200 mb-3 shadow-inner">
          <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
          <span>مدارس النخبة بالجزائر - تكوين مهندسي الدولة والأساتذة</span>
        </span>
        <h2 className="text-3xl font-extrabold text-slate-900 font-display">دليل المدارس الوطنية العليا</h2>
        <p className="text-sm sm:text-base text-slate-500 mt-2">تعرّف على شروط الالتحاق بأهم المدارس الوطنية العليا الممتازة، تخصصاتها الحصرية ومزاياها المهنية الاستثنائية.</p>
      </div>

      {/* High Schools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="schools-grid">
        {HIGH_SCHOOLS.map((school) => (
          <div
            key={school.id}
            className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-lg transition-all text-right flex flex-col justify-between"
            id={`school-card-${school.id}`}
          >
            <div className="space-y-4">
              {/* Card Title & Location */}
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-800 text-[10px] font-bold">
                    {school.abbreviation}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-display">{school.name}</h3>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-100">
                  <Pin className="h-3.5 w-3.5 text-rose-500" />
                  <span>{school.location.split(' ')[0]}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium line-clamp-2">
                {school.description.split('\n')[0]}
              </p>

              {/* Mini specialties preview */}
              <div className="space-y-2">
                <span className="block text-xs font-bold text-slate-900">أبرز المسارات والتخصصات:</span>
                <div className="flex flex-wrap gap-1.5">
                  {school.specialties.map((spec, idx) => (
                    <span key={idx} className="text-[11px] font-semibold text-slate-600 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg">
                      ✨ {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer containing conditions and action button */}
            <div className="mt-6 pt-5 border-t border-slate-50 flex justify-between items-center">
              <div className="flex flex-col text-right">
                <span className="text-[10px] text-slate-400 font-medium">نظام الدراسة والمدة:</span>
                <span className="text-xs font-bold text-slate-800">{school.duration}</span>
              </div>

              <button
                onClick={() => setSelectedSchool(school)}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
              >
                <span>عرض التفاصيل</span>
                <GraduationCap className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* School Detail Modal */}
      <AnimatePresence>
        {selectedSchool && (
          <div 
            onClick={() => setSelectedSchool(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm animate-in fade-in duration-200 cursor-pointer" 
            id="school-detail-overlay"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="bg-white rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col text-right border border-slate-100 cursor-default"
              id="school-detail-modal"
            >
              {/* Header */}
              <div className="bg-slate-900 text-white p-6 relative flex justify-between items-start">
                <div className="space-y-1">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-bold">
                    دليل مدارس النخبة الجزائرية
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black font-display text-white">{selectedSchool.name}</h3>
                </div>
                <button
                  onClick={() => setSelectedSchool(null)}
                  className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all cursor-pointer"
                  id="close-school-modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-6 overflow-y-auto space-y-6">
                {/* Intro & Location */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-semibold block">الموقع الجغرافي:</span>
                    <span className="text-xs sm:text-sm font-bold text-slate-800 block">🏫 {selectedSchool.location}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-semibold block">مدة الدراسة والتكوين:</span>
                    <span className="text-xs sm:text-sm font-bold text-emerald-800 block">⏳ {selectedSchool.duration}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-semibold block">مستوى الملاءمة والطلب:</span>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mt-1">
                      طلب {selectedSchool.demandRate}
                    </span>
                  </div>
                </div>

                {/* About Section */}
                <div className="space-y-2">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <Landmark className="h-4 w-4 text-amber-500" />
                    <span>حول المدرسة العليا ومكانتها:</span>
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium whitespace-pre-line">
                    {selectedSchool.description}
                  </p>
                </div>

                {/* Admission criteria */}
                <div className="space-y-3 bg-amber-50/40 border border-amber-100/50 p-5 rounded-2xl">
                  <h4 className="font-bold text-amber-900 text-sm flex items-center gap-2 border-b border-amber-200/50 pb-2">
                    <ShieldCheck className="h-4 w-4 text-amber-700" />
                    <span>معايير القبول وشروط الالتحاق:</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium whitespace-pre-line">
                    {selectedSchool.admissionConditions}
                  </p>
                </div>

                {/* Full Specialties Catalog */}
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-2">
                    <GraduationCap className="h-4 w-4 text-emerald-600" />
                    <span>تخصصات ومسارات المدرسة الوطنية المتاحة بالتفصيل:</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedSchool.specialties.map((spec, idx) => (
                      <div key={idx} className="bg-white border border-slate-100/80 p-3.5 rounded-xl text-xs text-slate-700 font-semibold flex items-center gap-2.5 hover:border-amber-200 hover:shadow-sm transition-all">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Career Prospects */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-start gap-3">
                  <HeartHandshake className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">الميزة التنافسية للخريجين:</h5>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                      يتمتع خريجو المدارس الوطنية العليا بتقدير كبير في أسواق الشغل المحلية والدولية، مع وجود فرصة حصرية للتوظيف المباشر في بعض المدارس (مثل المدارس العليا للأساتذة ENS) وعلاقات وثيقة للمدارس التجارية والهندسية مع الشركات الرائدة لتسهيل التربصات والاندماج الفوري.
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setSelectedSchool(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs cursor-pointer shadow-sm"
                >
                  حسناً، فهمت
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
