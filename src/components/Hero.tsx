/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Search, Sparkles, BookOpen, Landmark, Award, BookMarked, ArrowLeft, X } from 'lucide-react';
import { SPECIALIZATIONS, HIGH_SCHOOLS } from '../data';
import { Specialization, School } from '../types';

interface HeroProps {
  setView: (view: string) => void;
  setSelectedSpecialty: (spec: Specialization | null) => void;
  setSelectedSchool: (school: School | null) => void;
}

export default function Hero({ setView, setSelectedSpecialty, setSelectedSchool }: HeroProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{
    specialties: Specialization[];
    schools: School[];
  }>({ specialties: [], schools: [] });
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const normalizeArabic = (text: string): string => {
    if (!text) return '';
    return text
      .toLowerCase()
      .replace(/[أإآا]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/[ىي]/g, 'ي')
      .replace(/[\u064B-\u065F]/g, '') // remove Arabic diacritics
      .trim();
  };

  const matchQuery = (textFields: string[], queryWords: string[]): boolean => {
    const normalizedTarget = normalizeArabic(textFields.join(' '));
    return queryWords.every((word) => normalizedTarget.includes(word));
  };

  const performSearch = (val: string) => {
    const normalizedVal = val.trim();
    if (normalizedVal === '') {
      setSearchResults({ specialties: [], schools: [] });
      return;
    }

    const queryWords = normalizeArabic(normalizedVal)
      .split(/\s+/)
      .filter((word) => word.length > 0);

    if (queryWords.length === 0) {
      setSearchResults({ specialties: [], schools: [] });
      return;
    }

    const filteredSpecs = SPECIALIZATIONS.filter((s) => {
      const specialtyFields = [
        s.name,
        s.description,
        s.studyDuration,
        ...s.requiredStreams,
        ...s.careerPaths,
        ...s.topUniversities,
        ...s.keySubjects,
        s.difficulty,
        s.demandRate,
      ];
      return matchQuery(specialtyFields, queryWords);
    });

    const filteredSchools = HIGH_SCHOOLS.filter((s) => {
      const schoolFields = [
        s.name,
        s.abbreviation,
        s.location,
        s.description,
        s.admissionConditions,
        s.duration,
        ...s.specialties,
        s.demandRate,
      ];
      return matchQuery(schoolFields, queryWords);
    });

    setSearchResults({
      specialties: filteredSpecs.slice(0, 4),
      schools: filteredSchools.slice(0, 3),
    });
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    setSearchQuery(rawValue);
    performSearch(rawValue);
    setIsOpen(true);
  };

  const handleSelectSpecialty = (spec: Specialization) => {
    setSelectedSpecialty(spec);
    setView('specialties');
    setSearchQuery('');
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSchool = (school: School) => {
    setSelectedSchool(school);
    setView('schools');
    setSearchQuery('');
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative overflow-hidden bg-slate-900 text-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 shadow-2xl rounded-3xl mx-4 my-6" id="hero-section">
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="relative max-w-5xl mx-auto text-center">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs sm:text-sm font-semibold mb-6 shadow-inner"
        >
          <Sparkles className="h-4 w-4 text-emerald-400" />
          <span>الأبواب المفتوحة للجامعات </span>
        </motion.div>

        {/* Hero Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight md:leading-snug font-display"
        >
          بوابتك نحو التوجيه <span className="text-transparent bg-clip-text bg-gradient-to-l from-emerald-400 to-teal-300">الجامعي الصحيح</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
        >
          مبروك نجاحك في شهادة البكالوريا! ندعوك للتصفح التفاعلي في مختلف التخصصات والمدارس العليا الجزائرية، واكتشاف المسارات المهنية المتطابقة مع مهاراتك وشعتبك لتصنع مستقبلك بثقة واقتدار.
        </motion.p>

        {/* Global Dynamic Search Engine */}
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 max-w-2xl mx-auto relative"
          id="global-search-container"
        >
          <div className="relative flex items-center bg-white rounded-2xl shadow-xl p-1 text-slate-800">
            <div className="flex items-center pr-4 text-slate-400">
              <Search className="h-5 w-5 text-emerald-600" />
            </div>
            <input
              type="text"
              placeholder="ابحث عن تخصص (مثال: طب، إعلام آلي...) أو مدرسة عليا..."
              value={searchQuery}
              onChange={handleSearch}
              onFocus={() => setIsOpen(true)}
              className="w-full pr-3 pl-4 py-3 bg-transparent outline-none text-slate-900 placeholder:text-slate-400 font-medium text-base sm:text-lg"
              id="hero-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSearchResults({ specialties: [], schools: [] });
                  setIsOpen(false);
                }}
                className="p-2 ml-2 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-slate-600 transition-colors focus:outline-none cursor-pointer flex items-center justify-center"
                aria-label="مسح البحث"
                id="clear-search-button"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Search Dropdown Results */}
          {isOpen && searchQuery && (
            <div className="absolute right-0 left-0 mt-3 bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-40 text-right animate-in fade-in slide-in-from-top-2 duration-200">
              {searchResults.specialties.length === 0 && searchResults.schools.length === 0 ? (
                <div className="p-6 text-center text-slate-500 font-medium">
                  لا توجد نتائج تطابق "{searchQuery}"، جرب كلمات مفتاحية أخرى مثل: "إدارة"، "صحة"، "مهندس".
                </div>
              ) : (
                <div className="max-h-[420px] overflow-y-auto divide-y divide-slate-100">
                  {/* Specialties Section */}
                  {searchResults.specialties.length > 0 && (
                    <div className="p-3">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 rounded-lg mb-2">
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>التخصصات الجامعية المقترحة</span>
                      </div>
                      <div className="space-y-1">
                        {searchResults.specialties.map((spec) => (
                          <button
                            key={spec.id}
                            type="button"
                            onClick={() => handleSelectSpecialty(spec)}
                            className="w-full text-right px-3 py-2.5 hover:bg-slate-50 rounded-xl transition-colors flex items-center justify-between group cursor-pointer"
                          >
                            <div>
                              <div className="font-semibold text-slate-950 group-hover:text-emerald-700 transition-colors">
                                {spec.name}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                                {spec.description}
                              </div>
                            </div>
                            <ArrowLeft className="h-4 w-4 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-[-4px] transition-all" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Schools Section */}
                  {searchResults.schools.length > 0 && (
                    <div className="p-3">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-amber-700 bg-amber-50 rounded-lg mb-2">
                        <Landmark className="h-3.5 w-3.5" />
                        <span>المدارس الوطنية العليا النخبوية</span>
                      </div>
                      <div className="space-y-1">
                        {searchResults.schools.map((school) => (
                          <button
                            key={school.id}
                            type="button"
                            onClick={() => handleSelectSchool(school)}
                            className="w-full text-right px-3 py-2.5 hover:bg-slate-50 rounded-xl transition-colors flex items-center justify-between group cursor-pointer"
                          >
                            <div>
                              <div className="font-semibold text-slate-950 group-hover:text-amber-700 transition-colors">
                                {school.name} ({school.abbreviation})
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                                {school.location} • {school.description}
                              </div>
                            </div>
                            <ArrowLeft className="h-4 w-4 text-slate-300 group-hover:text-amber-600 group-hover:translate-x-[-4px] transition-all" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </motion.div>

        {/* Quick Search Recommendation Tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-4 flex flex-wrap justify-center items-center gap-2 text-xs sm:text-sm text-slate-400"
        >
          <span className="font-medium text-slate-300">مثال على البحث السريع:</span>
          {['الطب', 'إعلام آلي', 'مدرسة المعمارية', 'محاسبة', 'مترجم محلف'].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setSearchQuery(tag);
                performSearch(tag);
                setIsOpen(true);
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-slate-300 border border-slate-700/50 hover:text-white transition-colors cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {/* Polished Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto mt-16 pt-10 border-t border-slate-800"
          id="stats-grid"
        >
          <div className="text-center">
            <div className="inline-flex p-2.5 bg-emerald-500/10 rounded-2xl text-emerald-400 mb-3">
              <BookMarked className="h-6 w-6" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white">4 شعب</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-1">تصنيفات ومجالات رئيسية</div>
          </div>
          <div className="text-center">
            <div className="inline-flex p-2.5 bg-emerald-500/10 rounded-2xl text-emerald-400 mb-3">
              <BookOpen className="h-6 w-6" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white">{SPECIALIZATIONS.length} تخصصاً</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-1">دليل جامعي شامل ومفصل</div>
          </div>
          <div className="text-center">
            <div className="inline-flex p-2.5 bg-emerald-500/10 rounded-2xl text-emerald-400 mb-3">
              <Landmark className="h-6 w-6" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white">{HIGH_SCHOOLS.length} مدارس نخبوية</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-1">أعرق المدارس الوطنية العليا</div>
          </div>
          <div className="text-center">
            <div className="inline-flex p-2.5 bg-emerald-500/10 rounded-2xl text-emerald-400 mb-3">
              <Award className="h-6 w-6" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white">100% موثق</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-1">مطابق لشروط وزارة التعليم العالي</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
