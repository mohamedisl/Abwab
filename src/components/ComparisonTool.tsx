/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { GitCompare, BookOpen, AlertCircle, Sparkles, Check, CheckCircle, ArrowRightLeft } from 'lucide-react';
import { SPECIALIZATIONS } from '../data';
import { Specialization } from '../types';

interface ComparisonToolProps {
  preselectedSpecId: string | null;
  setPreselectedSpecId: (id: string | null) => void;
}

export default function ComparisonTool({ preselectedSpecId, setPreselectedSpecId }: ComparisonToolProps) {
  const [specAId, setSpecAId] = useState<string>('');
  const [specBId, setSpecBId] = useState<string>('');

  useEffect(() => {
    if (preselectedSpecId) {
      setSpecAId(preselectedSpecId);
      // Find an eligible default for specB that is different
      const nextSpec = SPECIALIZATIONS.find(s => s.id !== preselectedSpecId);
      if (nextSpec && !specBId) {
        setSpecBId(nextSpec.id);
      }
      // Reset the preselected so it doesn't lock future changes
      setPreselectedSpecId(null);
    }
  }, [preselectedSpecId]);

  // If defaults aren't set yet
  useEffect(() => {
    if (!specAId && SPECIALIZATIONS.length > 0) {
      setSpecAId(SPECIALIZATIONS[0].id);
    }
    if (!specBId && SPECIALIZATIONS.length > 1) {
      setSpecBId(SPECIALIZATIONS[1].id);
    }
  }, []);

  const specA = SPECIALIZATIONS.find(s => s.id === specAId);
  const specB = SPECIALIZATIONS.find(s => s.id === specBId);

  const getDifficultyBadge = (diff: string) => {
    switch (diff) {
      case 'سهل': return <span className="bg-green-50 text-green-700 px-2.5 py-1 rounded-lg border border-green-200 text-xs font-bold">{diff}</span>;
      case 'متوسط': return <span className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg border border-blue-200 text-xs font-bold">{diff}</span>;
      case 'صعب': return <span className="bg-orange-50 text-orange-700 px-2.5 py-1 rounded-lg border border-orange-200 text-xs font-bold">{diff}</span>;
      case 'تحدي عالٍ': return <span className="bg-rose-50 text-rose-700 px-2.5 py-1 rounded-lg border border-rose-200 text-xs font-bold">{diff}</span>;
      default: return null;
    }
  };

  const getDemandBadge = (rate: string) => {
    switch (rate) {
      case 'منخفض': return <span className="bg-slate-50 text-slate-500 px-2.5 py-1 rounded-lg text-xs font-bold">{rate}</span>;
      case 'متوسط': return <span className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg text-xs font-bold">{rate}</span>;
      case 'مرتفع': return <span className="bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-lg text-xs font-bold">{rate}</span>;
      case 'مرتفع جداً': return <span className="bg-emerald-100 text-emerald-900 px-2.5 py-1 rounded-lg text-xs font-black">🔥 {rate}</span>;
      default: return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" id="specialty-comparison">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="text-3xl font-extrabold text-slate-900 font-display">مقارن التخصصات الجامعية التفاعلي</h2>
        <p className="text-sm sm:text-base text-slate-500 mt-2">قارن بين أي تخصصين جامعيين جنباً إلى جنب لتتبين الفروق في مدة الدراسة، الصعوبة، شروط القبول، والآفاق الوظيفية لتتخذ القرار الأنسب.</p>
      </div>

      {/* Selector controls */}
      <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center bg-white p-5 rounded-3xl border border-slate-100 shadow-md mb-8" id="comparison-selectors">
        {/* Dropdown A */}
        <div className="md:col-span-5 space-y-1.5 text-right">
          <label className="text-xs font-bold text-slate-400">التخصص الأول (أ):</label>
          <select
            value={specAId}
            onChange={(e) => setSpecAId(e.target.value)}
            className="w-full p-3.5 border border-slate-200 rounded-2xl text-sm font-bold text-slate-800 outline-none focus:border-emerald-500 bg-slate-50/50 cursor-pointer"
            id="spec-a-dropdown"
          >
            {SPECIALIZATIONS.map(s => (
              <option key={s.id} value={s.id} disabled={s.id === specBId}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        {/* Arrow separator */}
        <div className="md:col-span-1 flex justify-center text-slate-300 py-2">
          <ArrowRightLeft className="h-6 w-6 text-emerald-600 rotate-90 md:rotate-0" />
        </div>

        {/* Dropdown B */}
        <div className="md:col-span-5 space-y-1.5 text-right">
          <label className="text-xs font-bold text-slate-400">التخصص الثاني (ب):</label>
          <select
            value={specBId}
            onChange={(e) => setSpecBId(e.target.value)}
            className="w-full p-3.5 border border-slate-200 rounded-2xl text-sm font-bold text-slate-800 outline-none focus:border-emerald-500 bg-slate-50/50 cursor-pointer"
            id="spec-b-dropdown"
          >
            {SPECIALIZATIONS.map(s => (
              <option key={s.id} value={s.id} disabled={s.id === specAId}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Matrix Table */}
      {specA && specB ? (
        <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-lg" id="comparison-table-wrapper">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white font-display border-b border-slate-800">
                  <th className="p-4 sm:p-5 text-sm font-extrabold w-1/4">وجه المقارنة</th>
                  <th className="p-4 sm:p-5 text-sm sm:text-base font-black text-emerald-400 w-3/8 border-r border-slate-800">{specA.name}</th>
                  <th className="p-4 sm:p-5 text-sm sm:text-base font-black text-teal-300 w-3/8 border-r border-slate-800">{specB.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-xs sm:text-sm text-slate-700">
                {/* 1. Category */}
                <tr>
                  <td className="p-4 bg-slate-50/50 font-bold text-slate-900">المجال والشعبة</td>
                  <td className="p-4 border-r border-slate-100">
                    <span className="bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-lg text-xs font-bold">
                      {specA.category === 'natural_science' && '🧪 علوم الطبيعة والحياة'}
                      {specA.category === 'engineering' && '⚙️ تكنولوجيا وهندسة'}
                      {specA.category === 'economics' && '📈 علوم اقتصاد وتسيير'}
                      {specA.category === 'literary' && '📚 علوم أدبية وإنسانية'}
                    </span>
                  </td>
                  <td className="p-4 border-r border-slate-100">
                    <span className="bg-teal-50 text-teal-800 px-2.5 py-1 rounded-lg text-xs font-bold">
                      {specB.category === 'natural_science' && '🧪 علوم الطبيعة والحياة'}
                      {specB.category === 'engineering' && '⚙️ تكنولوجيا وهندسة'}
                      {specB.category === 'economics' && '📈 علوم اقتصاد وتسيير'}
                      {specB.category === 'literary' && '📚 علوم أدبية وإنسانية'}
                    </span>
                  </td>
                </tr>

                {/* 2. Duration */}
                <tr>
                  <td className="p-4 bg-slate-50/50 font-bold text-slate-900">مدة الدراسة ونوع الشهادة</td>
                  <td className="p-4 border-r border-slate-100 font-semibold">{specA.studyDuration}</td>
                  <td className="p-4 border-r border-slate-100 font-semibold">{specB.studyDuration}</td>
                </tr>

                {/* 3. Min Score */}
                <tr>
                  <td className="p-4 bg-slate-50/50 font-bold text-slate-900">معدل القبول التقريبي</td>
                  <td className="p-4 border-r border-slate-100">
                    <span className="text-sm font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg">معدل ≥ {specA.minScoreRequired.toFixed(1)}</span>
                  </td>
                  <td className="p-4 border-r border-slate-100">
                    <span className="text-sm font-extrabold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-lg">معدل ≥ {specB.minScoreRequired.toFixed(1)}</span>
                  </td>
                </tr>

                {/* 4. Accepted Streams */}
                <tr>
                  <td className="p-4 bg-slate-50/50 font-bold text-slate-900">شعب البكالوريا المطلوبة</td>
                  <td className="p-4 border-r border-slate-100">
                    <div className="flex flex-wrap gap-1">
                      {specA.requiredStreams.map(s => (
                        <span key={s} className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded-md">{s}</span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4 border-r border-slate-100">
                    <div className="flex flex-wrap gap-1">
                      {specB.requiredStreams.map(s => (
                        <span key={s} className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded-md">{s}</span>
                      ))}
                    </div>
                  </td>
                </tr>

                {/* 5. Key Subjects */}
                <tr>
                  <td className="p-4 bg-slate-50/50 font-bold text-slate-900">أهم المواد المدروسة</td>
                  <td className="p-4 border-r border-slate-100">
                    <div className="flex flex-wrap gap-1">
                      {specA.keySubjects.map((s, i) => (
                        <span key={i} className="bg-slate-50 text-slate-600 text-xs border border-slate-100 px-2 py-1 rounded-lg">📚 {s}</span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4 border-r border-slate-100">
                    <div className="flex flex-wrap gap-1">
                      {specB.keySubjects.map((s, i) => (
                        <span key={i} className="bg-slate-50 text-slate-600 text-xs border border-slate-100 px-2 py-1 rounded-lg">📚 {s}</span>
                      ))}
                    </div>
                  </td>
                </tr>

                {/* 7. Demand Rate */}
                <tr>
                  <td className="p-4 bg-slate-50/50 font-bold text-slate-900">الطلب في سوق الشغل للخرجين</td>
                  <td className="p-4 border-r border-slate-100">{getDemandBadge(specA.demandRate)}</td>
                  <td className="p-4 border-r border-slate-100">{getDemandBadge(specB.demandRate)}</td>
                </tr>

                {/* 8. Top Universities */}
                <tr>
                  <td className="p-4 bg-slate-50/50 font-bold text-slate-900">أبرز المؤسسات والجامعات</td>
                  <td className="p-4 border-r border-slate-100">
                    <ul className="list-inside space-y-1">
                      {specA.topUniversities.slice(0, 3).map((u, i) => (
                        <li key={i} className="text-xs font-semibold text-slate-600 flex items-center gap-1">
                          <span>🏫</span> <span>{u}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="p-4 border-r border-slate-100">
                    <ul className="list-inside space-y-1">
                      {specB.topUniversities.slice(0, 3).map((u, i) => (
                        <li key={i} className="text-xs font-semibold text-slate-600 flex items-center gap-1">
                          <span>🏫</span> <span>{u}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>

                {/* 9. Careers */}
                <tr>
                  <td className="p-4 bg-slate-50/50 font-bold text-slate-900">الآفاق الوظيفية والمهنية</td>
                  <td className="p-4 border-r border-slate-100">
                    <ul className="space-y-1">
                      {specA.careerPaths.slice(0, 3).map((c, i) => (
                        <li key={i} className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                          <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="p-4 border-r border-slate-100">
                    <ul className="space-y-1">
                      {specB.careerPaths.slice(0, 3).map((c, i) => (
                        <li key={i} className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                          <Check className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-amber-50 border border-amber-200/50 text-amber-900 rounded-2xl p-5 text-center text-sm font-semibold flex items-center gap-2 justify-center">
          <AlertCircle className="h-5 w-5 text-amber-700" />
          <span>يرجى اختيار تخصصين مختلفين لبدء المقارنة الفورية.</span>
        </div>
      )}
    </div>
  );
}
