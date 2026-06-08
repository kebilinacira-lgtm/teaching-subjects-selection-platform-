/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { DepartmentId, Subject, Specialty } from '../types';
import { DEPARTMENTS, SPECIALTIES } from '../data';
import { 
  X, BookOpen, Search, Filter, Check, HelpCircle, AlertCircle, 
  Clock, Award, Layers, Sparkles, CheckCircle2 
} from 'lucide-react';

interface CanvasViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  departmentId: DepartmentId;
  activeSpecialtyId: string;
  subjects: Subject[];
  onConfirm: () => void;
  hasConfirmed: boolean;
}

export default function CanvasViewerModal({
  isOpen,
  onClose,
  departmentId,
  activeSpecialtyId,
  subjects,
  onConfirm,
  hasConfirmed
}: CanvasViewerModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecTab, setSelectedSpecTab] = useState(activeSpecialtyId || 'all');
  const [semesterFilter, setSemesterFilter] = useState<'all' | 'S1' | 'S2'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  
  // Local state to track checkbox confirmation inside the modal
  const [localConfirmed, setLocalConfirmed] = useState(hasConfirmed);

  // Sync state if prop changes
  React.useEffect(() => {
    setLocalConfirmed(hasConfirmed);
  }, [hasConfirmed, isOpen]);

  if (!isOpen) return null;

  // Filter specialties that belong to this department
  const deptSpecialties = SPECIALTIES.filter(s => s.departmentId === departmentId);
  const activeDept = DEPARTMENTS.find(d => d.id === departmentId);

  // Filter and search subjects
  const filteredSubjects = useMemo(() => {
    return subjects.filter(sub => {
      // Must match department
      if (sub.departmentId !== departmentId) return false;

      // Filter by specialty tab
      if (selectedSpecTab !== 'all' && sub.specialtyId !== selectedSpecTab) return false;

      // Filter by semester
      if (semesterFilter === 'S1' && !(sub.semester.includes('الأول') || sub.semester.includes('S1'))) return false;
      if (semesterFilter === 'S2' && !(sub.semester.includes('الثاني') || sub.semester.includes('S2'))) return false;

      // Filter by category
      if (categoryFilter !== 'all' && sub.category !== categoryFilter) return false;

      // Search match (name or translation)
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = sub.name.toLowerCase().includes(query);
        const matchesId = sub.id.toLowerCase().includes(query);
        return matchesName || matchesId;
      }

      return true;
    });
  }, [subjects, departmentId, selectedSpecTab, semesterFilter, categoryFilter, searchQuery]);

  const handleConfirmClick = () => {
    setLocalConfirmed(true);
    onConfirm();
    onClose();
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'fondamentale':
        return { label: 'أساسية - Fondamentale', color: 'bg-rose-50 text-rose-700 border-rose-200' };
      case 'methodologie':
        return { label: 'منهجية - Méthodologique', color: 'bg-sky-50 text-sky-700 border-sky-200' };
      case 'decouvert':
        return { label: 'استكشافية - Découverte', color: 'bg-amber-50 text-amber-700 border-amber-200' };
      case 'transversal':
        return { label: 'أفقية - Transversale', color: 'bg-purple-50 text-purple-700 border-purple-200' };
      default:
        return { label: cat, color: 'bg-slate-50 text-slate-700 border-slate-200' };
    }
  };

  return (
    <div className="fixed inset-0 z-[110] overflow-y-auto" aria-labelledby="canvas-modal-title" role="dialog" aria-modal="true">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        
        {/* Background Overlay */}
        <div 
          className="fixed inset-0 bg-slate-900/80 transition-opacity backdrop-blur-xs" 
          aria-hidden="true"
          onClick={onClose}
        />

        {/* Modal centering trick */}
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        {/* Modal Panel content */}
        <div 
          className="inline-block align-bottom bg-white rounded-3xl text-right overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full border border-slate-100"
          dir="rtl"
        >
          {/* Header section with branding */}
          <div className="bg-gradient-to-l from-emerald-800 to-green-950 px-6 py-5 text-white flex justify-between items-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -z-1" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-lime-400/10 rounded-full blur-2xl -z-1" />

            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-amber-400 border border-white/10 shadow-inner">
                <BookOpen className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold tracking-wide" id="canvas-modal-title">
                  الوثيقة المرجعية الرسمية: كانفا {activeDept?.name || 'القسم'}
                </h3>
                <p className="text-[10px] text-white/75 font-sans mt-0.5">
                  منشور بيداغوجي رقمي متحرك معتمد للعام الجامعي الجاري - كلية الرياضيات وعلوم المادة
                </p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all p-1.5 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
            
            {/* Context/Warning callout */}
            <div className="bg-emerald-50/50 border border-emerald-150 p-3 rounded-2xl flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-emerald-700 mt-1 shrink-0" />
              <div className="text-[11px] leading-relaxed text-emerald-950 font-sans">
                <strong className="text-emerald-900 block font-bold mb-0.5">مذكرة بيداغوجية هامة للأساتذة:</strong>
                تخضع هذه القوائم والمسميات بشكل مباشر لمقررات الوزارة الوصية واللجان البيداغوجية الوطنية المشتركة. لقد قمنا كفريق فني لجامعة ورقلة بربط وتحديث الكانفا بنظام التحكم والتوزيع التلقائي لحظر أي أخطاء متعلقة بالفئات أو المعاملات أو الخرق القانوني للتغطية الشاملة للأقسام.
              </div>
            </div>

            {/* Quick Interactive filters bar */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 grid grid-cols-1 md:grid-cols-4 gap-3">
              
              {/* Search input */}
              <div className="relative">
                <label className="text-[10px] text-gray-500 block mb-1 font-semibold">بحث عن مقياس:</label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="اكتب اسم المقياس أو الكود..."
                    className="w-full bg-white text-xs border border-slate-200 py-1.5 pr-8 pl-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 font-sans"
                  />
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute top-2.5 right-2.5" />
                </div>
              </div>

              {/* Specialty filter */}
              <div>
                <label className="text-[10px] text-gray-500 block mb-1 font-semibold">التخصص / الشعبة المنهجية:</label>
                <select
                  value={selectedSpecTab}
                  onChange={(e) => setSelectedSpecTab(e.target.value)}
                  className="w-full bg-white text-xs border border-slate-200 p-1.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
                >
                  <option value="all">كل التخصصات والمستويات</option>
                  {deptSpecialties.map(spec => (
                    <option key={spec.id} value={spec.id}>{spec.name}</option>
                  ))}
                </select>
              </div>

              {/* Semester FILTER */}
              <div>
                <label className="text-[10px] text-gray-500 block mb-1 font-semibold">تصفية حسب السداسي:</label>
                <div className="grid grid-cols-3 gap-1 bg-white p-1 rounded-xl border border-slate-200">
                  <button
                    onClick={() => setSemesterFilter('all')}
                    className={`text-[10px] py-1 rounded-lg text-center transition-all cursor-pointer ${semesterFilter === 'all' ? 'bg-emerald-700 text-white font-bold shadow-xs' : 'text-slate-600 hover:bg-slate-100'}`}
                  >
                    الكل
                  </button>
                  <button
                    onClick={() => setSemesterFilter('S1')}
                    className={`text-[10px] py-1 rounded-lg text-center transition-all cursor-pointer ${semesterFilter === 'S1' ? 'bg-emerald-700 text-white font-bold shadow-xs' : 'text-slate-600 hover:bg-slate-100'}`}
                  >
                    S1 الأول
                  </button>
                  <button
                    onClick={() => setSemesterFilter('S2')}
                    className={`text-[10px] py-1 rounded-lg text-center transition-all cursor-pointer ${semesterFilter === 'S2' ? 'bg-emerald-700 text-white font-bold shadow-xs' : 'text-slate-600 hover:bg-slate-100'}`}
                  >
                    S2 الثاني
                  </button>
                </div>
              </div>

              {/* Category FILTER */}
              <div>
                <label className="text-[10px] text-gray-500 block mb-1 font-semibold">فئة المقياس البيداغوجي:</label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full bg-white text-xs border border-slate-200 p-1.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
                >
                  <option value="all">كل الفئات والمواد</option>
                  <option value="fondamentale">أساسية - Fondamentale</option>
                  <option value="methodologie">منهجية - Méthodologique</option>
                  <option value="decouvert">استكشافية - Découverte</option>
                  <option value="transversal">أفقية - Transversale</option>
                </select>
              </div>

            </div>

            {/* Canvas Main Output Table Listing */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
              <table className="w-full text-right border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100/80 border-b border-slate-200 font-bold text-slate-700">
                    <th className="p-3">اسم المقياس وعنوانه بالفرنسية/العربية</th>
                    <th className="p-3">التخصص البيداغوجي</th>
                    <th className="p-3">الفئة والتصنيف</th>
                    <th className="p-3 text-center">السداسي</th>
                    <th className="p-3 text-center">الحجم الأسبوعي</th>
                    <th className="p-3 text-center">الصيغ المسموحة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 select-none">
                  {filteredSubjects.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-10 text-center text-gray-400 font-sans">
                        <AlertCircle className="w-6 h-6 mx-auto mb-2 text-gray-300" />
                        <span>لا توجد مقاييس بيداغوجية مطابقة لخيارات الفرز الحالية. يرجى تصفير البحث أو التحديدات لرؤية باقي الكانفا.</span>
                      </td>
                    </tr>
                  ) : (
                    filteredSubjects.map(sub => {
                      const spec = SPECIALTIES.find(s => s.id === sub.specialtyId);
                      const catInfo = getCategoryLabel(sub.category);
                      return (
                        <tr key={sub.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-3 font-semibold text-slate-800 font-sans leading-relaxed">
                            {sub.name}
                            <span className="block text-[9px] text-slate-400 font-mono mt-0.5">ID: {sub.id}</span>
                          </td>
                          <td className="p-3 text-slate-600">
                            <span className="bg-slate-100 text-[10px] px-2 py-0.5 rounded-md font-sans">
                              {spec?.name.split('-')[0]}
                            </span>
                            <span className="block text-[8px] text-gray-400 font-semibold">{spec?.level}</span>
                          </td>
                          <td className="p-3">
                            <span className={`inline-block text-[10px] border px-2 py-0.5 rounded-lg shrink-0 font-medium ${catInfo.color}`}>
                              {catInfo.label}
                            </span>
                          </td>
                          <td className="p-3 text-center text-slate-600 font-sans whitespace-nowrap">
                            {(sub.semester.includes('الأول') || sub.semester.includes('S1')) ? 'السداسي الأول' : 'السداسي الثاني'}
                          </td>
                          <td className="p-3 text-center text-slate-500 font-mono font-semibold whitespace-nowrap">
                            {sub.hours || 'غير محدد'}
                          </td>
                          <td className="p-3 text-center whitespace-nowrap">
                            <div className="flex gap-1 justify-center">
                              {sub.allowedTypes.map(st => (
                                <span key={st} className="uppercase bg-slate-100 border border-slate-200 text-slate-700 font-bold text-[9px] px-1 rounded-md">
                                  {st === 'cours' ? 'مدرج' : st === 'td' ? 'توجيهي' : 'تطبيقي'}
                                </span>
                              ))}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Total counts indicator on search */}
            <div className="text-left text-[10px] text-gray-400 font-sans">
              يتم عرض <strong>{filteredSubjects.length}</strong> مقياس بيداغوجي من أصل <strong>{subjects.filter(s => s.departmentId === departmentId).length}</strong> في كانفا شعب قسم {activeDept?.name || 'القسم'} بالكامل.
            </div>

          </div>

          {/* Warning and Confirm inside Modal */}
          <div className="bg-slate-50 px-6 py-5 border-t border-slate-200 space-y-4">
            
            <div className="flex items-start gap-2.5">
              <input
                type="checkbox"
                id="modal-verify-checkbox"
                checked={localConfirmed}
                onChange={(e) => setLocalConfirmed(e.target.checked)}
                className="mt-1 transition-all rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer h-4 py-4"
              />
              <label 
                htmlFor="modal-verify-checkbox" 
                className="text-xs font-bold text-slate-800 leading-relaxed cursor-pointer select-none"
              >
                بموجب هذا، أشهد بلقائي وإطلاعي التام على مسميات ومواد كانفا الكلية للأقسام للعام الحالي وتطابق رغبات إسناد ساعات التدريس المقترحة مع متطلبات الكلية بمسؤولية كاملة.
              </label>
            </div>

            <div className="flex justify-between items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="bg-slate-200 hover:bg-slate-350 text-slate-700 hover:text-slate-800 text-xs px-4 py-2 rounded-xl font-bold transition-all cursor-pointer"
              >
                إغلاق مؤقت
              </button>

              <button
                type="button"
                disabled={!localConfirmed}
                onClick={handleConfirmClick}
                className={`text-white text-xs px-6 py-2.5 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer ${localConfirmed ? 'bg-emerald-700 hover:bg-emerald-800 shadow-md hover:shadow-lg' : 'bg-gray-300 text-gray-400 cursor-not-allowed'}`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>تأكيد الإطلاع واعتماد المطابقة</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
