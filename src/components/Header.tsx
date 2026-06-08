/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { GraduationCap, Calendar, Clock } from 'lucide-react';
import UniversityLogo from './UniversityLogo';

interface HeaderProps {
  currentDate: Date;
  isPlatformOpen: boolean;
  useSimulation: boolean;
  onToggleSimulation: () => void;
}

export default function Header({ currentDate, isPlatformOpen, useSimulation, onToggleSimulation }: HeaderProps) {
  const academicYear = "2026 / 2027";

  const formatArabicDate = (date: Date): string => {
    try {
      const options: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      };
      return date.toLocaleDateString('ar-DZ', options);
    } catch (e) {
      return date.toDateString();
    }
  };

  const arabicDate = formatArabicDate(currentDate);

  return (
    <header className="bg-white border-b border-gray-100 shadow-xs sticky top-0 z-50 transition-all duration-300" dir="rtl">
      {/* Top green national bar */}
      <div className="h-2 bg-gradient-to-r from-emerald-700 via-green-600 to-emerald-800" />
      
      {/* Official Republic Header banner - Compact */}
      <div className="bg-gray-50 border-b border-gray-100 py-1.5 px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs text-gray-500 font-sans">
          <span className="font-medium">الجمهورية الجزائرية الديمقراطية الشعبية</span>
          <span>وزارة التعليم العالي والبحث العلمي</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo & University Name */}
          <div className="flex items-center gap-4">
            {/* Official Logo of Kasdi Merbah University Ouargla */}
            <UniversityLogo className="w-16 h-16 sm:w-20 sm:h-20" />

            <div className="text-right">
              <span className="text-xs font-bold text-emerald-700 block tracking-wider font-mono">جامعة قاصدي مرباح ورقلة</span>
              <h1 className="text-lg sm:text-2xl font-bold text-gray-900 tracking-tight font-sans transition-colors duration-200">
                كلية الرياضيات وعلوم المادة
              </h1>
              <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-500">
                <GraduationCap className="w-3.5 h-3.5 text-amber-500" />
                <span>أقسام: الكيمياء・الفيزياء・الرياضيات・الجذع المشترك</span>
              </div>
            </div>
          </div>

          {/* Right badge information (Academic year, state, current dates) */}
          <div className="flex flex-wrap gap-2 sm:gap-4 justify-center md:justify-end items-center">
            
            {/* Academic Year Selector/Badge */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 flex items-center gap-2 text-slate-700">
              <Calendar className="w-4 h-4 text-emerald-600" />
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block leading-tight">التحضير للموسم</span>
                <span className="text-xs font-bold font-mono">{academicYear}</span>
              </div>
            </div>

            {/* Platform Status Badge */}
            {isPlatformOpen ? (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 rounded-xl px-3 py-1.5 flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <div className="text-right">
                  <span className="text-[10px] text-emerald-600 block leading-tight">فترة الرغبات المفتوحة</span>
                  <span className="text-xs font-bold">مفتوح للأساتذة حالياً</span>
                </div>
              </div>
            ) : (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-800 rounded-xl px-3 py-1.5 flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
                </span>
                <div className="text-right">
                  <span className="text-[10px] text-rose-500 block leading-tight font-bold">تأطير إداري مغلق</span>
                  <span className="text-xs font-bold">بوابة الأساتذة مغلقة</span>
                </div>
              </div>
            )}

            {/* Simulation Status Badge */}
            {useSimulation && (
              <span className="bg-indigo-600 text-white text-[10px] font-extrabold px-3 py-2 rounded-xl border border-indigo-400 animate-pulse">
                ⚙️ محاكاة نشطة
              </span>
            )}

          </div>

        </div>
      </div>
    </header>
  );
}
