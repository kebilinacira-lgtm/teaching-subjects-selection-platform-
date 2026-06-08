/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { TeacherSelection, DepartmentId, Subject } from '../types';
import { DEPARTMENTS, SPECIALTIES, GRADES } from '../data';
import { 
  Search, Filter, Layers, Binary, Atom, FlaskConical, 
  Trash2, Mail, Award, Clock, FileSpreadsheet, Printer, ExternalLink, CalendarDays, CheckCircle, XCircle, HelpingHand,
  Lock
} from 'lucide-react';

interface SelectionsTableProps {
  selections: TeacherSelection[];
  onDeleteSelection: (id: string) => void;
  onSelectPrintSlip: (selection: TeacherSelection) => void;
  subjects: Subject[];
  isLocked?: boolean;
}

export default function SelectionsTable({ 
  selections, 
  onDeleteSelection, 
  onSelectPrintSlip, 
  subjects,
  isLocked = false
}: SelectionsTableProps) {
  // Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<DepartmentId | 'all'>('all');
  const [selectedGradeFilter, setSelectedGradeFilter] = useState<string>('all');

  // Filter selection list
  const filteredSelections = useMemo(() => {
    return selections.filter(sel => {
      // 1. Search name or subject name
      const query = searchTerm.toLowerCase().trim();
      const subjectName = subjects.find(s => s.id === sel.subjectId)?.name.toLowerCase() || '';
      const matchSearch = !query || 
        sel.teacherName.toLowerCase().includes(query) || 
        sel.teacherEmail.toLowerCase().includes(query) ||
        subjectName.includes(query);

      // 2. Filter Department
      const matchDept = selectedDeptFilter === 'all' || sel.departmentId === selectedDeptFilter;

      // 3. Filter Grade
      const matchGrade = selectedGradeFilter === 'all' || sel.teacherGrade === selectedGradeFilter;

      return matchSearch && matchDept && matchGrade;
    });
  }, [selections, searchTerm, selectedDeptFilter, selectedGradeFilter, subjects]);

  // Translate Grade values
  const getGradeLabel = (value: string) => {
    return GRADES.find(g => g.value === value)?.label.split('(')[0] || value;
  };

  // Get department badges styling
  const getDeptStyles = (id: string) => {
    const dept = DEPARTMENTS.find(d => d.id === id);
    if (!dept) return { bg: 'bg-slate-100 text-slate-700', label: id };
    return {
      bg: dept.badgeColor,
      label: dept.name,
      color: dept.color
    };
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden" dir="rtl">
      
      {/* Table Header Filter controls */}
      <div className="p-5 border-b border-slate-50 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="text-right">
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-600 rounded-xs" />
              <span>سجل رغبات أساتذة الكلية البيداغوجية</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">جدول يوضح الاختيارات المسجلة والتحقق من الازدواجية والتكامل</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] bg-slate-100 text-slate-700 font-bold px-2.5 py-1.5 rounded-lg font-mono">
              إجمالي المعروض: {filteredSelections.length} من {selections.length}
            </span>
          </div>
        </div>

        {/* Input Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pb-2">
          
          {/* Search bar */}
          <div className="sm:col-span-6 relative">
            <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث باسم الأستاذ، البريد الإلكتروني أو اسم المادة..."
              className="w-full bg-slate-50 border border-slate-200 pr-10 pl-4 py-2 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>

          {/* Department filter select */}
          <div className="sm:col-span-3">
            <select
              value={selectedDeptFilter}
              onChange={(e) => setSelectedDeptFilter(e.target.value as DepartmentId | 'all')}
              className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 text-gray-600 font-bold"
            >
              <option value="all">كل الأقسام والمشترك</option>
              {DEPARTMENTS.map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>

          {/* Rank filter select */}
          <div className="sm:col-span-3">
            <select
              value={selectedGradeFilter}
              onChange={(e) => setSelectedGradeFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 text-gray-600 font-bold"
            >
              <option value="all">كل الرتب العلمية والمناصب</option>
              {GRADES.map(g => (
                <option key={g.value} value={g.value}>{g.label.split('(')[0]}</option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Actual Data Table & Mobile Cards */}
      <div>
        {filteredSelections.length === 0 ? (
          <div className="py-12 px-4 text-center text-gray-400">
            <p className="text-xs">لم يتم العثور على أي رغبة بيداغوجية توافق فلاتر البحث الحالية.</p>
            <p className="text-[10px] text-gray-400/80 mt-1">تأكد من كتابة أحرف صحيحة أو قم بإلغاء بعض مرشحات التصفية البصرية.</p>
          </div>
        ) : (
          <div>
            
            {/* 1. Mobile Cards Feed (Visible on phones and tablets) */}
            <div className="block md:hidden p-4 space-y-4 bg-slate-50/50">
              {filteredSelections.map((sel) => {
                const sub = subjects.find(s => s.id === sel.subjectId);
                const spec = SPECIALTIES.find(s => s.id === sel.specialtyId);
                const deptStyle = getDeptStyles(sel.departmentId);

                return (
                  <div key={sel.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-2xs space-y-3 relative overflow-hidden">
                    {/* Top colored line matching department badge */}
                    <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-emerald-500/20 to-teal-500/20" />
                    
                    {/* Teacher Header Info */}
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <div className="font-bold text-slate-800 text-xs flex flex-wrap items-center gap-1.5">
                          <span>{sel.teacherName}</span>
                          <span className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-md font-bold">
                            {getGradeLabel(sel.teacherGrade)}
                          </span>
                        </div>
                        <div className="text-[9px] text-slate-400 font-mono mt-0.5 flex flex-wrap items-center gap-1.5">
                          <span>{sel.teacherEmail}</span>
                          {sel.teacherPhone && (
                            <>
                              <span className="text-slate-200">|</span>
                              <span className="text-emerald-700 font-bold">☏ {sel.teacherPhone}</span>
                            </>
                          )}
                        </div>
                      </div>
                      
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md border ${deptStyle.bg}`}>
                        {deptStyle.label}
                      </span>
                    </div>

                    {/* Requested Subject Block */}
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5">
                      <div className="text-xs font-bold text-slate-800">
                        {sub?.name || 'مقياس غير معروف'}
                      </div>
                      <div className="flex justify-between items-center text-[10px] text-slate-400">
                        <span>تخصص: {spec?.name.replace(/ليسانس|ماستر/g, '').trim()}</span>
                        <span className="font-bold text-slate-500">[{sub?.semester || 'غير محدد'}]</span>
                      </div>
                    </div>

                    {/* Meta Specs (Class formats + Date) */}
                    <div className="flex justify-between items-center text-[10px] text-slate-500 pt-1 border-t border-dashed border-slate-100">
                      <div className="flex gap-1 flex-wrap">
                        {sel.sessionTypes.map(type => (
                          <span 
                            key={type} 
                            className={`px-1.5 py-0.5 rounded text-[8px] font-extrabold ${
                              type === 'cours' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                              type === 'td' ? 'bg-blue-50 text-blue-700 border border-blue-100' : 
                              'bg-pink-50 text-pink-700 border border-pink-100'
                            }`}
                          >
                            {type.toUpperCase()}
                          </span>
                        ))}
                      </div>

                      <span className="font-mono text-[9px] text-slate-400">
                        {new Date(sel.createdAt).toLocaleDateString('ar-DZ', {
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                    </div>

                    {/* Decision and Actions bar */}
                    <div className="flex justify-between items-center pt-2 gap-3">
                      <div>
                        {sel.status === 'approved' && (
                          <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-full text-[9px] font-bold">
                            مقبول ✅
                          </span>
                        )}
                        {sel.status === 'rejected' && (
                          <span className="bg-red-50 text-red-700 border border-red-100 px-2 py-0.5 rounded-full text-[9px] font-bold">
                            مرفوض ❌
                          </span>
                        )}
                        {(!sel.status || sel.status === 'pending') && (
                          <span className="bg-amber-50 text-amber-700 border border-amber-100 px-2 py-0.5 rounded-full text-[9px] font-bold">
                            معالجة ⏳
                          </span>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => onSelectPrintSlip(sel)}
                          className="py-1.5 px-3 rounded-lg border border-emerald-200 text-emerald-700 bg-emerald-50/50 hover:bg-emerald-100 transition-colors flex items-center gap-1 text-[10px] font-bold cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>الاستمارة</span>
                        </button>

                        {isLocked ? (
                          <span className="p-2 border border-slate-100 bg-slate-50 rounded-lg text-slate-400 text-[10px] flex items-center gap-1" title="مغلق">
                            <Lock className="w-3 h-3 text-slate-400" />
                            <span>مغلق</span>
                          </span>
                        ) : (
                          <button
                            onClick={() => {
                              if (confirm(`هل أنت متأكد من رغبتك في حذف هذا الاختيار للأستاذ ${sel.teacherName}؟`)) {
                                onDeleteSelection(sel.id);
                              }
                            }}
                            className="p-1 px-2 rounded-lg border border-red-100 text-red-600 bg-red-50/30 hover:bg-red-50 transition-colors"
                            title="حذف الرغبة"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* 2. Desktop Dense Table view (Visible on Medium screens and above) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 text-slate-400 text-[11px] font-bold border-b border-slate-100">
                    <th className="p-4">الأستاذ المرشح</th>
                    <th className="p-4">القسم والفرع</th>
                    <th className="p-4">المقياس المطلوب بيداغوجياً</th>
                    <th className="p-4 text-center">نوع الحصص</th>
                    <th className="p-4">تاريخ التسجيل</th>
                    <th className="p-4 text-center">تحكيم القسم</th>
                    <th className="p-4 text-center">الاستمارة البيداغوجية</th>
                    <th className="p-4 text-center">إلغاء (جلسة)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredSelections.map((sel) => {
                    const sub = subjects.find(s => s.id === sel.subjectId);
                    const spec = SPECIALTIES.find(s => s.id === sel.specialtyId);
                    const deptStyle = getDeptStyles(sel.departmentId);

                    return (
                      <tr key={sel.id} className="hover:bg-slate-50/50 transition-colors">
                        
                        {/* Teacher Identity */}
                        <td className="p-4">
                          <div>
                            <div className="font-bold text-gray-800 flex items-center gap-1">
                              <span>{sel.teacherName}</span>
                              <span className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-md font-bold">
                                {getGradeLabel(sel.teacherGrade)}
                              </span>
                            </div>
                            <div className="text-[10px] text-slate-400 font-mono mt-0.5 flex flex-wrap items-center gap-1.5">
                              <span>{sel.teacherEmail}</span>
                              {sel.teacherPhone && (
                                <>
                                  <span className="text-slate-200">|</span>
                                  <span className="text-emerald-700 font-semibold">☏ {sel.teacherPhone}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* Department */}
                        <td className="p-4">
                          <span className={`text-[10px] font-bold px-2 py-1 rounded-lg border ${deptStyle.bg}`}>
                            {deptStyle.label}
                          </span>
                        </td>

                        {/* Requested Subject */}
                        <td className="p-4">
                          <div>
                            <strong className="text-gray-800 font-sans block">{sub?.name || 'مقياس محذوف'}</strong>
                            <span className="text-[10px] text-gray-400 block mt-0.5">
                              تخصص: {spec?.name.replace(/ليسانس|ماستر/g, '').trim()}・[{sub?.semester || 'غير محدد'}]
                            </span>
                          </div>
                        </td>

                        {/* Session types */}
                        <td className="p-4 text-center">
                          <div className="flex gap-1 justify-center flex-wrap">
                            {sel.sessionTypes.map(type => (
                              <span 
                                key={type} 
                                className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold ${
                                  type === 'cours' ? 'bg-emerald-50 border border-emerald-100 text-emerald-700' :
                                  type === 'td' ? 'bg-blue-50 border border-blue-100 text-blue-700' : 
                                  'bg-pink-50 border border-pink-100 text-pink-700'
                                }`}
                              >
                                {type.toUpperCase()}
                              </span>
                            ))}
                          </div>
                        </td>

                        {/* Created at date */}
                        <td className="p-4 text-slate-500 font-mono text-[10px]">
                          {new Date(sel.createdAt).toLocaleDateString('ar-DZ', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </td>

                        {/* Department action decision */}
                        <td className="p-4 text-center">
                          {sel.status === 'approved' && (
                            <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
                              مقبول ✅
                            </span>
                          )}
                          {sel.status === 'rejected' && (
                            <span className="bg-red-50 text-red-700 border border-red-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
                              مرفوض ❌
                            </span>
                          )}
                          {(!sel.status || sel.status === 'pending') && (
                            <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
                              قيد المعالجة ⏳
                            </span>
                          )}
                        </td>

                        {/* Official print slip button */}
                        <td className="p-4 text-center">
                          <button
                            onClick={() => onSelectPrintSlip(sel)}
                            className="p-1 px-2.5 rounded-lg border border-emerald-200 text-emerald-700 bg-emerald-50/50 hover:bg-emerald-100 transition-colors flex items-center gap-1 mx-auto text-[10px] font-bold cursor-pointer"
                            title="طبع استمارة الرغبات"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            <span>الاستمارة</span>
                          </button>
                        </td>

                        {/* Quick deleting action for convenience */}
                        <td className="p-4 text-center">
                          {isLocked ? (
                            <div className="flex justify-center" title="الموقع مغلق حالياً للتعديل">
                              <Lock className="w-4 h-4 text-slate-350" />
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                if (confirm(`هل أنت متأكد من رغبتك في حذف هذا المقياس من بطاقة رغبات الأستاذ ${sel.teacherName}؟`)) {
                                  onDeleteSelection(sel.id);
                                }
                              }}
                              className="text-gray-400 hover:text-red-650 p-1.5 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                              title="سحب الاختيار"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

          </div>
        )}
      </div>

    </div>
  );
}
