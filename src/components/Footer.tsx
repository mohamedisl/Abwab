/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { GraduationCap, Landmark, ExternalLink, Mail, Github, Heart } from 'lucide-react';

interface FooterProps {
  setView: (view: string) => void;
}

export default function Footer({ setView }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-20 border-t border-slate-800" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          
          {/* Brand Info - 5 columns */}
          <div className="md:col-span-5 space-y-4 text-right">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-600 text-white p-2 rounded-xl">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-white font-display">بوابتي الجامعية | الأبواب المفتوحة</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              منصة تفاعلية وإرشادية مستقلة مخصصة لمرافقة وتوجيه حاملي شهادة البكالوريا الجدد في الجزائر لموسم 2026 للاطلاع على التخصصات الجامعية والمدارس العليا وتوجيههم بسهولة واقتدار.
            </p>
          </div>

          {/* Quick links - 3 columns */}
          <div className="md:col-span-3 space-y-3 text-right">
            <h4 className="text-sm font-bold text-white font-display">أقسام المنصة الافتراضية</h4>
            <ul className="space-y-2 text-xs">
              {['home', 'specialties', 'schools', 'compare', 'tips'].map((view) => (
                <li key={view}>
                  <button
                    onClick={() => setView(view)}
                    className="hover:text-emerald-400 transition-colors cursor-pointer"
                  >
                    {view === 'home' && 'الرئيسية ودليل التوجيه'}
                    {view === 'specialties' && 'تصفح التخصصات الجامعية'}
                    {view === 'schools' && 'دليل المدارس الوطنية العليا'}
                    {view === 'compare' && 'مقارن التخصصات التفاعلي'}
                    {view === 'tips' && 'مراحل التسجيل والأسئلة الشائعة'}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Official resources - 4 columns */}
          <div className="md:col-span-4 space-y-3 text-right">
            <h4 className="text-sm font-bold text-white font-display">روابط ومصادر رسمية هامة</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://www.mesrs.dz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>وزارة التعليم العالي والبحث العلمي</span>
                </a>
              </li>
              <li>
                <a
                  href="https://progres.mesrs.dz/webetu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>موقع التسجيلات الجامعية (PROGRES)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://bac.onec.dz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>الديوان الوطني للامتحانات والمسابقات (ONEC)</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2026 بوابتي الجامعية. كل الحقوق محفوظة لطلبة البكالوريا الأفاضل.</p>
          <p className="flex items-center gap-1.5">
            <span>تم التطوير من قبل محمد نوري</span>
            <a
              href="https://www.facebook.com/share/1CroKSotxc/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-blue-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 1.878-.287 1.789h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
              </svg>
              <span>تواصل معي</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
