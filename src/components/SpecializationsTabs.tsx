/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Award, Compass, GraduationCap, X, Star, Calendar, ArrowLeft, Layers, CheckCircle2, ChevronDown, GitCompare } from 'lucide-react';
import { SPECIALIZATIONS } from '../data';
import { Specialization, Category, BacStream } from '../types';

interface SpecializationsTabsProps {
  selectedSpecialty: Specialization | null;
  setSelectedSpecialty: (spec: Specialization | null) => void;
  onCompareSelect: (specId: string) => void;
}

export default function SpecializationsTabs({ selectedSpecialty, setSelectedSpecialty, onCompareSelect }: SpecializationsTabsProps) {
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');

  const categories = [
    { id: 'all', label: 'جميع المجالات', icon: '🌐', desc: 'تصفح كل التخصصات والشعب المتوفرة في الدليل' },
    { id: 'natural_science', label: 'علوم الطبيعة ومجالاتها', icon: '🧪', desc: 'الطب، الصيدلة، العلوم الحيوية والزراعية' },
    { id: 'engineering', label: 'الشعب الهندسية والتكنولوجية', icon: '⚙️', desc: 'الإعلام الآلي، العمارة، الطيران والهندسة المدنية' },
    { id: 'economics', label: 'العلوم الاقتصادية والتسيير', icon: '📈', desc: 'إدارة الأعمال، المالية، التجارة والتسويق' },
    { id: 'literary', label: 'العلوم الأدبية والإنسانية', icon: '📚', desc: 'الحقوق، الترجمة، علم النفس والصحافة والإعلام' }
  ];

  const filteredSpecs = activeCategory === 'all'
    ? SPECIALIZATIONS
    : SPECIALIZATIONS.filter(spec => spec.category === activeCategory);

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'سهل': return 'bg-green-50 text-green-700 border-green-200';
      case 'متوسط': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'صعب': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'تحدي عالٍ': return 'bg-rose-50 text-rose-700 border-rose-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getDemandColor = (rate: string) => {
    switch (rate) {
      case 'منخفض': return 'bg-slate-50 text-slate-500';
      case 'متوسط': return 'bg-blue-50 text-blue-700';
      case 'مرتفع': return 'bg-emerald-50 text-emerald-800';
      case 'مرتفع جداً': return 'bg-emerald-100 text-emerald-950 font-bold';
      default: return 'bg-slate-50 text-slate-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" id="specializations-explorer">
      {/* Title & Desc */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="text-3xl font-extrabold text-slate-900 font-display">تصفح التخصصات الجامعية بالتفصيل</h2>
        <p className="text-sm sm:text-base text-slate-500 mt-2">مجموعة منتقاة ومنظمة لأبرز مسارات الدراسة العادية ونظام LMD، شروطها ومستقبلها المهني.</p>
      </div>

      {/* Categories Tabs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 mb-10" id="category-tabs">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as Category | 'all')}
              className={`p-4 rounded-2xl border text-right transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                isActive
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-100'
                  : 'bg-white border-slate-100 text-slate-700 hover:border-slate-300 hover:bg-slate-50/50'
              }`}
              id={`cat-tab-${cat.id}`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{cat.icon}</span>
                <div>
                  <h3 className={`font-bold text-sm sm:text-base ${isActive ? 'text-white' : 'text-slate-900'}`}>{cat.label}</h3>
                  <p className={`text-[10px] mt-0.5 ${isActive ? 'text-emerald-100' : 'text-slate-400'}`}>{cat.desc}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Grid of Specializations for selected category */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" id="specialties-grid">
        <AnimatePresence mode="popLayout">
          {filteredSpecs.map((spec) => (
            <motion.div
              layout
              key={spec.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-white border border-slate-100/80 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-slate-200 transition-all text-right flex flex-col justify-between h-[280px]"
              id={`spec-card-${spec.id}`}
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-xs font-semibold text-slate-400 font-mono">مدة الدراسة: {spec.studyDuration.split(' ')[0]} سنوات</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 font-display line-clamp-1">{spec.name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{spec.description.split('\n')[0]}</p>
                
                {/* Accepted streams badges */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {spec.requiredStreams.map(st => (
                    <span key={st} className="text-[9px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                      {st}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-50 mt-4">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 font-medium">معدل القبول التقريبي:</span>
                  <span className="text-xs font-bold text-slate-900">معدل ≥ {spec.minScoreRequired.toFixed(1)}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onCompareSelect(spec.id)}
                    className="p-2 text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors border border-transparent hover:border-emerald-100 cursor-pointer"
                    title="مقارنة هذا التخصص"
                  >
                    <GitCompare className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setSelectedSpecialty(spec)}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1 cursor-pointer shadow-sm"
                  >
                    <span>عرض التفاصيل</span>
                    <ArrowLeft className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Specialty Detail Drawer/Modal */}
      <AnimatePresence>
        {selectedSpecialty && (
          <div 
            onClick={() => setSelectedSpecialty(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm animate-in fade-in duration-200 cursor-pointer" 
            id="spec-detail-overlay"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="bg-white rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col text-right border border-slate-100 cursor-default"
              id="spec-detail-modal"
            >
              {/* Modal Header */}
              <div className="bg-slate-900 text-white p-6 relative flex justify-between items-start">
                <div className="space-y-1">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
                    بوابة التخصصات بالتفصيل
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black font-display text-white">{selectedSpecialty.name}</h3>
                </div>
                <button
                  onClick={() => setSelectedSpecialty(null)}
                  className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all cursor-pointer"
                  id="close-spec-modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Content (Scrollable) */}
              <div className="p-6 overflow-y-auto space-y-6">
                {/* Intro Desc */}
                <div className="space-y-2">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <Compass className="h-4 w-4 text-emerald-600" />
                    <span>نبذة عن التخصص:</span>
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium whitespace-pre-line">
                    {selectedSpecialty.description}
                  </p>
                </div>

                {/* Grid of Key Info Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="p-3 bg-white rounded-xl border border-slate-100/50">
                    <span className="block text-[10px] text-slate-400 font-semibold">مدة الدراسة:</span>
                    <span className="text-xs font-bold text-slate-800 block mt-1">{selectedSpecialty.studyDuration}</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-100/50">
                    <span className="block text-[10px] text-slate-400 font-semibold">معدل القبول المرجعي:</span>
                    <span className="text-xs font-bold text-emerald-700 block mt-1">معدل ≥ {selectedSpecialty.minScoreRequired.toFixed(1)}</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-100/50">
                    <span className="block text-[10px] text-slate-400 font-semibold">فرص العمل وسوقه:</span>
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold mt-1 ${getDemandColor(selectedSpecialty.demandRate)}`}>
                      طلب {selectedSpecialty.demandRate}
                    </span>
                  </div>
                </div>

                {/* Split grid: career paths & Key Subjects */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Career paths */}
                  <div className="space-y-3 bg-slate-50/40 border border-slate-100 p-4 rounded-2xl">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-2">
                      <Calendar className="h-4 w-4 text-emerald-600" />
                      <span>الآفاق المهنية (فرص التوظيف والعمل):</span>
                    </h4>
                    <ul className="space-y-2">
                      {selectedSpecialty.careerPaths.map((path, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 font-medium">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{path}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Key subjects */}
                  <div className="space-y-3 bg-slate-50/40 border border-slate-100 p-4 rounded-2xl">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-2">
                      <Layers className="h-4 w-4 text-emerald-600" />
                      <span>المواد الأساسية المدروسة:</span>
                    </h4>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {selectedSpecialty.keySubjects.map((sub, idx) => (
                        <span key={idx} className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-sm">
                          📚 {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Top Institutions in Algeria */}
                <div className="space-y-3 bg-slate-50/40 border border-slate-100 p-4 rounded-2xl">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-2">
                    <GraduationCap className="h-4 w-4 text-emerald-600" />
                    <span>أبرز المؤسسات والجامعات التي توفر التخصص بالجزائر:</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedSpecialty.topUniversities.map((uni, idx) => (
                      <div key={idx} className="bg-white border border-slate-100 p-2.5 rounded-xl text-xs text-slate-700 font-semibold flex items-center gap-2">
                        <span className="text-emerald-600 font-bold">🏫</span>
                        <span>{uni}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer Actions */}
              <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-between items-center">
                <button
                  onClick={() => {
                    onCompareSelect(selectedSpecialty.id);
                    setSelectedSpecialty(null);
                  }}
                  className="flex items-center gap-1.5 text-xs text-emerald-700 hover:text-emerald-800 font-bold border border-emerald-200/60 bg-emerald-50 px-4 py-2.5 rounded-xl transition-all hover:bg-emerald-100/50 cursor-pointer"
                >
                  <GitCompare className="h-4 w-4" />
                  <span>قارن هذا التخصص مع تخصص آخر</span>
                </button>
                <button
                  onClick={() => setSelectedSpecialty(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs cursor-pointer shadow-sm"
                >
                  إغلاق النافذة
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
