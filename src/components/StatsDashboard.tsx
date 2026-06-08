/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TeacherSelection } from '../types';
import { DEPARTMENTS, SPECIALTIES, SUBJECTS } from '../data';
import { Atom, Binary, FlaskConical, Layers, Users, ClipboardCheck, AlertCircle, PieChart } from 'lucide-react';

interface StatsDashboardProps {
  selections: TeacherSelection[];
}

export default function StatsDashboard({ selections }: StatsDashboardProps) {
  // 1. Total Selections
  const totalSelections = selections.length;

  // 2. Count by Department
  const countByDept = (deptId: string) => {
    return selections.filter(s => s.departmentId === deptId).length;
  };

  // 3. Class type stats (Cours, TD, TP)
  let coursCount = 0;
  let tdCount = 0;
  let tpCount = 0;

  selections.forEach(sel => {
    if (sel.sessionTypes.includes('cours')) coursCount++;
    if (sel.sessionTypes.includes('td')) tdCount++;
    if (sel.sessionTypes.includes('tp')) tpCount++;
  });

  // Calculate percentages
  const totalSessionsCount = coursCount + tdCount + tpCount || 1;
  const coursPct = Math.round((coursCount / totalSessionsCount) * 100);
  const tdPct = Math.round((tdCount / totalSessionsCount) * 100);
  const tpPct = Math.round((tpCount / totalSessionsCount) * 100);

  // Department icon getter
  const getDeptIcon = (id: string, size = "w-5 h-5") => {
    switch (id) {
      case 'common_core': return <Layers className={`${size}`} />;
      case 'math': return <Binary className={`${size}`} />;
      case 'physics': return <Atom className={`${size}`} />;
      case 'chemistry': return <FlaskConical className={`${size}`} />;
      default: return <PieChart className={`${size}`} />;
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Title */}
      <div className="flex items-center gap-2 mb-2">
        <PieChart className="w-5 h-5 text-emerald-600" />
        <h2 className="text-lg font-bold text-gray-800 font-sans">إحصائيات المخطط التوجيهي الحالي للكلية</h2>
      </div>

      {/* Grid of Key Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        
        {/* Total Selections Card */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs flex items-center justify-between transition-all hover:shadow-md hover:border-emerald-100">
          <div className="text-right">
            <span className="text-xs text-gray-400 font-medium block">إجمالي اختيارات الأساتذة</span>
            <span className="text-3xl font-extrabold text-slate-900 font-mono mt-1 block">
              {totalSelections} <span className="text-xs font-normal text-gray-400">رغبة مسجلة</span>
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-2xs">
            <ClipboardCheck className="w-6 h-6" />
          </div>
        </div>

        {/* Unique Teachers Count */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs flex items-center justify-between transition-all hover:shadow-md hover:border-emerald-100">
          <div className="text-right">
            <span className="text-xs text-gray-400 font-medium block">الأساتذة المشاركون</span>
            <span className="text-3xl font-extrabold text-slate-900 font-mono mt-1 block">
              {new Set(selections.map(s => s.teacherEmail)).size} <span className="text-xs font-normal text-gray-400">أستاذ</span>
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-2xs">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* TP Needed Alert Card */}
        <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100 shadow-xs flex items-center justify-between sm:col-span-2 lg:col-span-1 transition-all">
          <div className="text-right">
            <span className="text-xs text-amber-800 font-semibold block">ملاحظة التدقيق الإداري</span>
            <p className="text-xs text-amber-700/90 font-medium mt-1 leading-relaxed">
              عجز طفيف في حجز الحصص التطبيقية (TP) لقسم الفيزياء مقارنة بحصص المحاضرات (Cours). يرجى تحفيز حجز الأعمال التطبيقية.
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex-shrink-0 flex items-center justify-center shadow-2xs">
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Grid of details, charts and shares */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Department Distribution Chart */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs lg:col-span-7">
          <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span>توزيع الرغبات بحسب الأقسام</span>
            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-sans">تحديث فوري</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            
            {/* 1. Circle view (Concentric SVG chart) to make it clear and intuitive */}
            <div className="sm:col-span-5 flex flex-col items-center justify-center relative">
              <svg width="180" height="180" viewBox="0 0 180 180" className="transform -rotate-90">
                {/* Math Ring */}
                <circle
                  cx="90" cy="90" r="72"
                  fill="transparent"
                  className="stroke-emerald-100"
                  strokeWidth="8"
                />
                <circle
                  cx="90" cy="90" r="72"
                  fill="transparent"
                  className="stroke-emerald-600 transition-all duration-700 ease-in-out"
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 72}`}
                  strokeDashoffset={`${2 * Math.PI * 72 * (1 - (totalSelections > 0 ? (countByDept('math') / totalSelections) : 0))}`}
                  strokeLinecap="round"
                />

                {/* Physics Ring */}
                <circle
                  cx="90" cy="90" r="54"
                  fill="transparent"
                  className="stroke-blue-100"
                  strokeWidth="8"
                />
                <circle
                  cx="90" cy="90" r="54"
                  fill="transparent"
                  className="stroke-blue-600 transition-all duration-700 ease-in-out"
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 54}`}
                  strokeDashoffset={`${2 * Math.PI * 54 * (1 - (totalSelections > 0 ? (countByDept('physics') / totalSelections) : 0))}`}
                  strokeLinecap="round"
                />

                {/* Chemistry Ring */}
                <circle
                  cx="90" cy="90" r="36"
                  fill="transparent"
                  className="stroke-pink-100"
                  strokeWidth="8"
                />
                <circle
                  cx="90" cy="90" r="36"
                  fill="transparent"
                  className="stroke-pink-600 transition-all duration-700 ease-in-out"
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 36}`}
                  strokeDashoffset={`${2 * Math.PI * 36 * (1 - (totalSelections > 0 ? (countByDept('chemistry') / totalSelections) : 0))}`}
                  strokeLinecap="round"
                />

                {/* Common Core Ring */}
                <circle
                  cx="90" cy="90" r="18"
                  fill="transparent"
                  className="stroke-amber-100"
                  strokeWidth="8"
                />
                <circle
                  cx="90" cy="90" r="18"
                  fill="transparent"
                  className="stroke-amber-500 transition-all duration-700 ease-in-out"
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 18}`}
                  strokeDashoffset={`${2 * Math.PI * 18 * (1 - (totalSelections > 0 ? (countByDept('common_core') / totalSelections) : 0))}`}
                  strokeLinecap="round"
                />
              </svg>

              {/* Center legend badge */}
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-[10px] text-gray-400 font-bold">الإجمالي</span>
                <span className="text-[17px] font-black text-slate-800 font-mono mt-0.5">{totalSelections}</span>
              </div>
            </div>

            {/* 2. Adjacent Data details listing */}
            <div className="sm:col-span-7 space-y-3.5">
              {DEPARTMENTS.map(dept => {
                const count = countByDept(dept.id);
                const pct = totalSelections > 0 ? Math.round((count / totalSelections) * 100) : 0;
                
                // Color badges matching rings classes
                const getDotColor = (id: string) => {
                  if (id === 'math') return 'bg-emerald-600';
                  if (id === 'physics') return 'bg-blue-600';
                  if (id === 'chemistry') return 'bg-pink-600';
                  return 'bg-amber-500';
                };

                return (
                  <div key={dept.id} className="flex justify-between items-center text-xs pb-1.5 border-b border-slate-50">
                    <div className="flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full ${getDotColor(dept.id)}`} />
                      <span className="font-bold text-gray-700">{dept.name}</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-slate-500">{count} رغبة بيداغوجية</span>
                      <span className="text-sm font-black text-slate-900">({pct}%)</span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* Session Type Coverage Chart */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs lg:col-span-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-800 mb-1 flex items-center gap-2">
              <span>تغطية أنواع الحصص (Session Format)</span>
            </h3>
            <p className="text-xs text-gray-400 mb-4">كثافة الحجز بحسب صيغة الدرس المعتمدة</p>

            <div className="space-y-5">
              
              {/* Cours */}
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="font-semibold text-gray-700">المحاضرات (Cours)</span>
                  <span className="font-mono text-emerald-700 font-bold">{coursCount} حصة ({coursPct}%)</span>
                </div>
                <div className="w-full bg-slate-50 h-2 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                    style={{ width: `${coursPct}%` }}
                  />
                </div>
              </div>

              {/* TD */}
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="font-semibold text-gray-700">الأعمال التوجيهية (TD)</span>
                  <span className="font-mono text-blue-700 font-bold">{tdCount} حصة ({tdPct}%)</span>
                </div>
                <div className="w-full bg-slate-50 h-2 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 rounded-full transition-all duration-500"
                    style={{ width: `${tdPct}%` }}
                  />
                </div>
              </div>

              {/* TP */}
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="font-semibold text-gray-700">الأعمال التطبيقية (TP)</span>
                  <span className="font-mono text-pink-700 font-bold">{tpCount} حصة ({tpPct}%)</span>
                </div>
                <div className="w-full bg-slate-50 h-2 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-pink-600 rounded-full transition-all duration-500"
                    style={{ width: `${tpPct}%` }}
                  />
                </div>
              </div>

            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-50 flex items-start gap-2 bg-slate-50/50 p-2.5 rounded-xl">
            <span className="text-xs text-gray-500 leading-relaxed text-right">
              📢 <strong>إحصائية:</strong> المقاييس العلمية المشتركة تتطلب توفير الأساتذة لتأطير الأعمال التطبيقية بمخابر الكلية لضمان تحضير الموسم المقبل بنسق تصاعدي.
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
