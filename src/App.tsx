/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { TeacherSelection, Subject } from './types';
import { PREPOPULATED_SELECTIONS, DEPARTMENTS, SUBJECTS } from './data';
import Header from './components/Header';
import StatsDashboard from './components/StatsDashboard';
import InteractiveForm from './components/InteractiveForm';
import SelectionsTable from './components/SelectionsTable';
import PrintSlip from './components/PrintSlip';
import DeptHeadDashboard from './components/DeptHeadDashboard';
import HelpModal from './components/HelpModal';
import FacultySlideshow from './components/FacultySlideshow';
import { 
  ClipboardList, PieChart, PenTool, LayoutDashboard, ShieldCheck,
  HelpCircle, Sparkles, Building2, CheckCircle, Flame, Mail, Award, X,
  Database, Download, Upload, Smartphone, Laptop, Printer, Lock, Clock
} from 'lucide-react';

export default function App() {
  // Help Modal State
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Show Backup, Security and Devices control panel
  const [showBackupSync, setShowBackupSync] = useState(false);

  // Simulation state for testing time constraints
  const [useSimulation, setUseSimulation] = useState<boolean>(() => {
    return localStorage.getItem('university_use_simulation_v5') === 'true';
  });

  const [simulatedDateStr, setSimulatedDateStr] = useState<string>(() => {
    return localStorage.getItem('university_simulated_date_v5') || '2026-06-25'; // June 25th (Closed) by default for testing
  });

  // Calculate current effective date based on active simulation toggle
  const getEffectiveDate = (): Date => {
    if (useSimulation) {
      return new Date(simulatedDateStr);
    }
    return new Date();
  };

  const effectiveDate = getEffectiveDate();
  const currentMonth = effectiveDate.getMonth(); // 5 is June
  const currentDay = effectiveDate.getDate();

  // Platform is open from June 1st to June 20th inclusive
  const isPlatformOpen = currentMonth === 5 && currentDay >= 1 && currentDay <= 20;

  // Persist simulation states across sessions
  useEffect(() => {
    localStorage.setItem('university_use_simulation_v5', useSimulation.toString());
  }, [useSimulation]);

  useEffect(() => {
    localStorage.setItem('university_simulated_date_v5', simulatedDateStr);
  }, [simulatedDateStr]);

  // Main Selection Storage State with Local Storage persistence
  const [selections, setSelections] = useState<TeacherSelection[]>(() => {
    const saved = localStorage.getItem('university_selections_v5');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error reading selections from local storage", e);
      }
    }
    return PREPOPULATED_SELECTIONS;
  });

  // Dynamic Subjects list with Local Storage persistence
  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem('university_subjects_v5');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error reading subjects from local storage", e);
      }
    }
    return SUBJECTS;
  });

  // Load data from the full-stack server-side database
  const loadDataFromBackend = async () => {
    try {
      const selectionsRes = await fetch('/api/selections');
      if (selectionsRes.ok) {
        const data = await selectionsRes.json();
        setSelections(data);
        localStorage.setItem('university_selections_v5', JSON.stringify(data));
      }
    } catch (e) {
      console.warn('Backend selections sync currently offline, using localStorage:', e);
    }

    try {
      const subjectsRes = await fetch('/api/subjects');
      if (subjectsRes.ok) {
        const data = await subjectsRes.json();
        setSubjects(data);
        localStorage.setItem('university_subjects_v5', JSON.stringify(data));
      }
    } catch (e) {
      console.warn('Backend subjects sync currently offline, using localStorage:', e);
    }
  };

  // Initial backend load
  useEffect(() => {
    loadDataFromBackend();
    // Poll the backend database every 4 seconds to ensure multi-user reactive live synchronization!
    const interval = setInterval(loadDataFromBackend, 4000);
    return () => clearInterval(interval);
  }, []);

  // Synchronize Selections with local storage
  useEffect(() => {
    localStorage.setItem('university_selections_v5', JSON.stringify(selections));
  }, [selections]);

  // Synchronize Subjects with local storage
  useEffect(() => {
    localStorage.setItem('university_subjects_v5', JSON.stringify(subjects));
  }, [subjects]);
  
  // Tab control: 'form' | 'table' | 'stats' | 'dept_head'
  const [activeTab, setActiveTab] = useState<'form' | 'table' | 'stats' | 'dept_head'>('form');

  // Print slip state
  const [activePrintSlip, setActivePrintSlip] = useState<TeacherSelection | null>(null);

  // Success message alert state
  const [successInfo, setSuccessInfo] = useState<{ teacherName: string; count: number } | null>(null);

  // Add selections handler (fired when form submitted)
  const handleAddSelections = async (newItems: Omit<TeacherSelection, 'id' | 'createdAt'>[]) => {
    if (!isPlatformOpen) {
      alert("❌ خطأ بيداغوجي: النظام مغلق حالياً لاستقبال الرغبات نظراً لانتهاء الفترة السنوية (1 جوان - 20 جوان) المحددة للأساتذة.");
      return;
    }

    // Prepare locally for instant rendering
    const firstItem = newItems[0];
    const teacherEmail = firstItem ? firstItem.teacherEmail : '';

    const formatted: TeacherSelection[] = newItems.map((item, idx) => ({
      ...item,
      id: `custom_sel_${Math.random().toString(36).substr(2, 9)}_${idx}`,
      createdAt: new Date().toISOString(),
      status: 'pending' // Defaults to pending
    }));

    // Update state instantly for speed
    if (teacherEmail) {
      setSelections(prev => {
        const filtered = prev.filter(sel => sel.teacherEmail.trim().toLowerCase() !== teacherEmail.trim().toLowerCase());
        return [...formatted, ...filtered];
      });
    } else {
      setSelections(prev => [...formatted, ...prev]);
    }

    // Safely sync to the backend
    try {
      const res = await fetch('/api/selections', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ selections: newItems })
      });
      if (res.ok) {
        await loadDataFromBackend();
      }
    } catch (e) {
      console.warn('Backend POST failed. Selection saved to offline local storage fallback.', e);
    }
  };

  const handleSelectionSuccess = (summary: { name: string; count: number }) => {
    setSuccessInfo(summary);
    setActiveTab('table'); // Auto route teacher to list so they see their submission
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  const handleDeleteSelection = async (id: string) => {
    // Update local state instantly for responsiveness
    setSelections(prev => prev.filter(sel => sel.id !== id));

    const token = sessionStorage.getItem('dept_head_session_token');
    try {
      const res = await fetch(`/api/selections/${id}`, {
        method: 'DELETE',
        headers: token ? { 'Authorization': token } : {}
      });
      if (res.ok) {
        await loadDataFromBackend();
      }
    } catch (e) {
      console.warn('Backend DELETE failed, relying on offline local cache:', e);
    }
  };

  // Update Status decision handler
  const handleUpdateSelectionStatus = async (id: string, status: 'approved' | 'rejected' | 'pending') => {
    // Responsive local representation
    setSelections(prev => prev.map(sel => {
      if (sel.id === id) {
        return { ...sel, status };
      }
      return sel;
    }));

    const token = sessionStorage.getItem('dept_head_session_token');
    try {
      const res = await fetch(`/api/selections/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': token } : {})
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        await loadDataFromBackend();
      }
    } catch (e) {
      console.warn('Backend status update postponed, using offline local state:', e);
    }
  };

  // Add customized subjects dynamically
  const handleAddSubject = async (newSubject: Subject) => {
    setSubjects(prev => [newSubject, ...prev]);

    const token = sessionStorage.getItem('dept_head_session_token');
    try {
      const res = await fetch('/api/subjects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': token } : {})
        },
        body: JSON.stringify(newSubject)
      });
      if (res.ok) {
        await loadDataFromBackend();
      }
    } catch (e) {
      console.warn('Backend subject addition skipped, using offline local state:', e);
    }
  };

  // Restore state backups
  const handleImportBackup = (restoredSels: TeacherSelection[], restoredSubjs: Subject[]) => {
    setSelections(restoredSels);
    if (restoredSubjs && restoredSubjs.length > 0) {
      setSubjects(restoredSubjs);
    }
  };

  const handleExportBackup = () => {
    const backupJson = {
      version: 'university_v5_backup',
      exportedAt: new Date().toISOString(),
      selections: selections,
      subjects: subjects
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupJson, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `سجل_رغبات_الكلية_الاحتياطي_${new Date().toISOString().split('T')[0]}.json`);
    dlAnchorElem.click();
  };

  const handlePublicImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files.length > 0) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (parsed && Array.isArray(parsed.selections)) {
            const restoredSels = parsed.selections as TeacherSelection[];
            const restoredSubjs = (parsed.subjects && Array.isArray(parsed.subjects)) ? parsed.subjects as Subject[] : subjects;
            handleImportBackup(restoredSels, restoredSubjs);
            alert(`✅ تم بنجاح استيراد ${restoredSels.length} بطاقة رغبة بيداغوجية بنجاح!`);
          } else {
            alert("❌ خطأ: بنية الملف غير صالحة. يرجى اختيار ملف نسخة احتياطية صالح.");
          }
        } catch (err) {
          alert("❌ حدث خطأ أثناء قراءة الملف.");
        }
      };
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 via-slate-100 to-slate-200/60 text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900" dir="rtl">
      
      {/* University Header */}
      <Header 
        currentDate={effectiveDate}
        isPlatformOpen={isPlatformOpen}
        useSimulation={useSimulation}
        onToggleSimulation={() => setUseSimulation(p => !p)}
      />

      {/* Hero Banner Intro */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        
        {/* Welcome Block - Premium Spectacular Visual */}
        <section className="bg-gradient-to-r from-emerald-950 via-teal-900 to-indigo-950 rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden shadow-xl border border-emerald-500/10 premium-card-glow">
          
          {/* Neon Glow orbs and mesh layout */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl -translate-y-16 translate-x-16 animate-pulse" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl translate-y-20 -translate-x-10" />
          <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-indigo-505/10 rounded-full blur-3xl -translate-y-1/2" />
          
          {/* Modern visual grid decoration */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] opacity-60" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-right">
            <div className="max-w-3xl space-y-4">
              <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-500/20 to-emerald-500/20 border border-emerald-400/40 px-3.5 py-1.5 rounded-full text-xs font-bold text-emerald-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
                <span>نظام البث والجدولة البيداغوجية لقسم الكلية</span>
              </span>
              
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight bg-gradient-to-l from-white via-slate-100 to-emerald-300 bg-clip-text text-transparent">
                البوابة الرقمية لاختيار مواد وحصص التدريس
              </h2>
              
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans max-w-2xl font-light">
                منصة رقمية بيداغوجية تفاعلية حديثة مخصصة لأساتذة كلية الرياضيات وعلوم المادة بجامعة ورقلة لتسجيل رغبات المقاييس وحساب النصاب القانوني بكل دقة وموثوقية وتوافق فوري مع الأقسام.
              </p>
            </div>

            {/* Infinite Random Faculty Gallery Slideshow */}
            <FacultySlideshow />
          </div>
        </section>

        {/* Dynamic Date Simulator Widget (For seamless testing of the June 1 - June 20 restriction) */}
        <section className="bg-gradient-to-r from-slate-900 via-slate-950 to-indigo-950 rounded-3xl p-5 text-white shadow-xl border border-indigo-500/20 text-right space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div>
              <h3 className="text-sm font-bold text-indigo-300 flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-400 animate-pulse" />
                <span>لوحة التحكم الافتراضية ومحاكاة تواريخ غلق وفتح المنصة 📆</span>
              </h3>
              <p className="text-[11px] text-slate-300 mt-1 max-w-3xl leading-relaxed">
                بطلب منكم، تم برمجة حظر استخدام بوابة الرغبات للأساتذة خارج الفترة من **1 جوان إلى 20 جوان من كل عام**. استخدم هذه الغرفة لتعديل تاريخ النظام الفوري وبث الغلق والفتح الذاتي لتصفية الأمور بنجاح!
              </p>
            </div>
            
            <button 
              onClick={() => setUseSimulation(prev => !prev)}
              className={`text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer transition-all border shrink-0 ${
                useSimulation 
                  ? 'bg-emerald-600 border-emerald-500 text-white shadow-md shadow-emerald-600/20' 
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              {useSimulation ? '🟢 محاكاة التواريخ نشطة' : '⚫ تفعيل محاكاة التواريخ'}
            </button>
          </div>

          {useSimulation && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-3.5 border-t border-slate-800/80 items-center">
              <div className="md:col-span-4 flex items-center gap-2">
                <label className="text-xs font-bold text-slate-400 whitespace-nowrap">التاريخ الحالي الافتراضي:</label>
                <input 
                  type="date"
                  value={simulatedDateStr}
                  onChange={(e) => setSimulatedDateStr(e.target.value)}
                  className="bg-slate-900 hover:bg-slate-850 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-indigo-500 w-full font-mono text-center cursor-pointer"
                />
              </div>

              <div className="md:col-span-8 flex flex-wrap gap-2 justify-start md:justify-end">
                <button
                  type="button"
                  onClick={() => setSimulatedDateStr('2026-06-05')}
                  className={`text-[10.5px] font-bold px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                    simulatedDateStr === '2026-06-05' 
                      ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400' 
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900'
                  }`}
                >
                  🔓 فترة مفتوحة (مثال: 5 جوان - المنصة مفتوحة للأساتذة)
                </button>

                <button
                  type="button"
                  onClick={() => setSimulatedDateStr('2026-06-25')}
                  className={`text-[10.5px] font-bold px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                    simulatedDateStr === '2026-06-25' 
                      ? 'bg-rose-600/20 border-rose-500 text-rose-400' 
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900'
                  }`}
                >
                  🔒 فترة مغلقة للتثبيت (مثال: 25 جوان - مغلق تلقائياً للأساتذة)
                </button>

                <button
                  type="button"
                  onClick={() => setSimulatedDateStr('2026-10-15')}
                  className={`text-[10.5px] font-bold px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                    simulatedDateStr === '2026-10-15' 
                      ? 'bg-rose-600/20 border-rose-500 text-rose-400' 
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900'
                  }`}
                >
                  🍁 خارج الموسم (مثال: 15 أكتوبر - مغلق تلقائياً للأساتذة)
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Dynamic Success Toast */}
        {successInfo && (
          <div className="bg-white border-r-4 border-emerald-500 rounded-r-xl rounded-l-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-fade-in shadow-md premium-card-glow text-right">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 flex-shrink-0 mt-0.5">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-emerald-950">لقد تم تثبيت رغباتك البيداغوجية بنجاح!</h4>
                <p className="text-xs text-emerald-700 mt-1">
                  شكراً لك أستاذ <strong>{successInfo.teacherName}</strong>. تم تسجيل بطاقة رغباتك وضمها إلى السجل البيداغوجي العام المعتمد.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 self-end md:self-auto w-full md:w-auto justify-end">
              {(() => {
                const targetSel = selections.find(s => s.teacherName === successInfo.teacherName);
                if (targetSel) {
                  return (
                    <button
                      onClick={() => {
                        setActivePrintSlip(targetSel);
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 px-3.5 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-sm transition-colors"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>🖨️ طباعة وتنزيل الاستمارة الآن</span>
                    </button>
                  );
                }
                return null;
              })()}
              <button 
                onClick={() => setSuccessInfo(null)}
                className="text-slate-400 hover:text-slate-700 transition-colors p-2 cursor-pointer bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200"
                title="إغلاق التنبيه"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tab switcher bar - Ultra Modern & Premium styling */}
        <section className="flex flex-col md:flex-row border-b border-gray-200/80 gap-3 pb-1.5 print:hidden justify-between items-start md:items-center">
          
          <div className="flex gap-2 p-1 bg-slate-200/50 rounded-2xl w-full md:w-auto overflow-x-auto no-scrollbar">
            <button
              onClick={() => {
                setActiveTab('form');
                setSuccessInfo(null);
              }}
              className={`py-2.5 px-5 text-xs font-bold rounded-xl flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'form' 
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/10' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <PenTool className="w-4 h-4" />
              <span>تسجيل رغبة بيداغوجية جديدة</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('table');
                setSuccessInfo(null);
              }}
              className={`py-2.5 px-5 text-xs font-bold rounded-xl flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'table' 
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/10' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>سجل الرغبات المسجلة بـ الكلية</span>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-mono font-bold ${
                activeTab === 'table' ? 'bg-emerald-900/40 text-emerald-100' : 'bg-slate-200 text-slate-700'
              }`}>
                {selections.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('stats')}
              className={`py-2.5 px-5 text-xs font-bold rounded-xl flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'stats' 
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/10' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <PieChart className="w-4 h-4" />
              <span>لوحة الإحصائيات الفورية والفرز</span>
            </button>

            <button
              onClick={() => setActiveTab('dept_head')}
              className={`py-2.5 px-5 text-xs font-bold rounded-xl flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'dept_head' 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/15' 
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/20'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>فضاء إدارة الأقسام والعمادة</span>
            </button>
          </div>

        </section>

        {/* Expandable Data Backup and iOS PWA Installation Center */}
        {showBackupSync && (
          <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-indigo-950 text-white rounded-3xl p-6 shadow-xl border border-slate-800 space-y-6 transition-all animate-fade-in relative overflow-hidden">
            <div className="absolute top-0 right-1/4 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-10 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex justify-between items-start border-b border-slate-800 pb-4">
              <div className="text-right">
                <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
                  <Database className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span>مركز أمان البيانات وتثبيت تطبيق الهاتف المستقل (PWA)</span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-1">تأمين بطاقات الرغبة البيداغوجية والحلول الذكية لتنزيل وتثبيت التطبيق على جهازك دون حاجة للمتجر</p>
              </div>
              <button 
                onClick={() => setShowBackupSync(false)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer bg-slate-800 hover:bg-slate-755 p-1.5 rounded-xl"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Col 1: Backup & Loss Prevention */}
              <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-800/80 space-y-4">
                <h4 className="text-xs font-bold text-amber-400 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>1. أمان بطاقات رغباتي والنسخ الاحتياطي الفوري</span>
                </h4>
                <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                  من أهم الانتقادات هي فقدان البيانات عند مسح متصفحك. لتجاوز ذلك، قمنا ببناء معيار تفاعلي لحفظ نسخة احتياطية من اختياراتك ومقاييسك كملف بيداغوجي مستقل لتتمكن من نقله أو استعادته على أي جهاز آخر بلحظات:
                </p>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                  <button
                    onClick={handleExportBackup}
                    className="flex-1 bg-gradient-to-l from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-bold py-2.5 px-3 rounded-xl text-[11px] flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm shadow-emerald-500/15"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>تصدير نسخة احتياطية (.json)</span>
                  </button>

                  <label className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold py-2.5 px-3 rounded-xl text-[11px] flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs text-center">
                    <Upload className="w-3.5 h-3.5" />
                    <span>استيراد واستعادة البيانات</span>
                    <input 
                      type="file" 
                      accept=".json" 
                      onChange={handlePublicImportBackup} 
                      className="hidden" 
                    />
                  </label>
                </div>
                <div className="text-[10px] text-emerald-400 flex items-center justify-center gap-1.5 bg-emerald-500/5 p-2 rounded-lg border border-emerald-500/10 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>الحالة الأمنية: البيانات آمنة محلّياً في المتصفح 🔒</span>
                </div>
              </div>

              {/* Col 2: Apple App Store Alternative (PWA) */}
              <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-800/80 space-y-4">
                <h4 className="text-xs font-bold text-sky-400 flex items-center gap-2">
                  <Smartphone className="w-4 h-4" />
                  <span>2. الحصول على تطبيق الهواتف والألواح (Apple Store Alternative)</span>
                </h4>
                <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                  هل ترغب في الحصول على التطبيق من الـ App Store؟ بما أن هذه المنصة وطنية داخلية، يدعم هذا النظام تقنية <strong>Progressive Web App (PWA)</strong> التي تتيح لك تحميل وتثبيت التطبيق على جهازك بلحظات دون تكاليف:
                </p>

                <div className="space-y-2.5 bg-slate-950 p-4 rounded-xl text-[10.5px] leading-relaxed font-sans border border-slate-800/80 text-right">
                  <div className="flex items-start gap-1.5">
                    <span className="bg-emerald-900/60 text-emerald-300 text-[10px] px-2 py-0.5 rounded-md font-bold shrink-0">iOS / Apple / iPad</span>
                    <span className="text-slate-400">افتح الرابط عبر <strong>متصفح Safari</strong>، اضغط على أيقونة <strong>المشاركة (Share)</strong> ثم اختر <strong>"إضافة إلى الشاشة الرئيسية" (Add to Home Screen)</strong> ليتثبت كتطبيق أصلي مستقل.</span>
                  </div>
                  <div className="flex items-start gap-1.5 border-t border-slate-900 pt-2.5 mt-2.5">
                    <span className="bg-blue-900/60 text-blue-300 text-[10px] px-2 py-0.5 rounded-md font-bold shrink-0">Android / Samsung / Chrome</span>
                    <span className="text-slate-400">افتح الرابط عبر <strong>متصفح Chrome</strong> واضغط على خيارات القائمة العليا ثم اختر <strong>"تثبيت التطبيق" (Install App / Add Page)</strong>.</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Primary View container with simple transitions */}
        <div className="transition-all duration-300">
          
          {/* 1. Registration view */}
          {activeTab === 'form' && (
            !isPlatformOpen ? (
              <div className="bg-white rounded-3xl p-8 sm:p-12 text-center border border-gray-150 shadow-md max-w-2xl mx-auto space-y-6 transition-all duration-300">
                <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center text-rose-505 mx-auto border border-rose-100 shadow-2xs">
                  <Lock className="w-7 h-7 text-rose-600" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-gray-900">بوابة تسجيل الرغبات البيداغوجية مغلقة حالياً 🔒</h3>
                  <p className="text-xs text-rose-700 bg-rose-50 border border-rose-100 px-4 py-2 rounded-xl inline-block font-bold">
                    فترة التسجيل السنوية للأساتذة: من 1 جوان إلى غاية 20 جوان فقط
                  </p>
                </div>

                <p className="text-xs text-gray-500 leading-relaxed max-w-md mx-auto">
                  يرجى العلم بأن تسجيل بطاقات رغبات المقاييس وحصص التدريس بجامعة ورقلة غير متاح حالياً خارج النافذة المحددة بقرار بيداغوجي. لقد أغلقت المنصة لتبدأ عملية تصفية وفرز الرغبات ودراسة النصاب مع ممثلي الشعب.
                </p>

                <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-right text-xs text-slate-700 space-y-2.5">
                  <div className="font-bold border-b border-slate-200/60 pb-2 flex justify-between">
                    <span>⚙️ بيانات النظام والتواريخ:</span>
                    <span className="text-green-700 font-bold flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse inline-block" />
                      <span>الإدارة نشطة (جاهزة للتصفية)</span>
                    </span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-400">تاريخ النظام الحالي المعتمد:</span>
                    <strong className="font-mono text-slate-800">
                      {effectiveDate.toLocaleDateString('ar-DZ', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </strong>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-400">الحالة العامة لبوابة الأساتذة:</span>
                    <span className="text-rose-600 font-bold">❌ مغلقة مؤقتاً بالصيانة الزمنية الدورية</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-400">فضاء الإدارة والعمادة:</span>
                    <span className="text-indigo-600 font-bold">🟢 مفتوح ومتاح بالكامل للمعالجة والدراسة</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={() => setActiveTab('dept_head')}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-5 rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>الدخول كمسؤول إدارة (لتصفية الأمور) ↩</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('table')}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-bold py-2.5 px-5 rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <ClipboardList className="w-4 h-4" />
                    <span>معاينة سجل الرغبات الحالي (عرض فقط)</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-100 shadow-2xs">
                  <div className="text-right">
                    <h3 className="text-sm font-bold text-gray-800">تقديم بطاقة رغبة بيداغوجية جديدة</h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">يرجى ملء وتحديد حصص ومقاييس التدريس المفضلة للموسم المقبل</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('table')}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-705 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>الرجوع إلى سجل الرغبات ↩</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-6 items-start print:hidden">
                  {/* Form Area in Full Width */}
                  <div>
                    <InteractiveForm 
                      selections={selections}
                      onAddSelection={handleAddSelections}
                      onSuccess={handleSelectionSuccess}
                      subjects={subjects}
                    />
                  </div>
                </div>
              </div>
            )
          )}
          
          {/* 2. Public Active Registry table view */}
          {activeTab === 'table' && (
            <div className="print:hidden">
              <SelectionsTable 
                selections={selections}
                onDeleteSelection={handleDeleteSelection}
                onSelectPrintSlip={setActivePrintSlip}
                subjects={subjects}
                isLocked={!isPlatformOpen}
              />
            </div>
          )}

          {/* 3. Analytics dashboard stats view */}
          {activeTab === 'stats' && (
            <div className="space-y-6 print:hidden">
              <StatsDashboard selections={selections} />
            </div>
          )}

          {/* 4. Department Head Panel */}
          {activeTab === 'dept_head' && (
            <div>
              <DeptHeadDashboard 
                selections={selections}
                onUpdateSelectionStatus={handleUpdateSelectionStatus}
                 onDeleteSelection={handleDeleteSelection}
                subjects={subjects}
                onAddSubject={handleAddSubject}
                onImportBackup={handleImportBackup}
              />
            </div>
          )}

        </div>

      </main>

      {/* Printing Modal Overlay layer (triggered when user clicks slip) */}
      <PrintSlip 
        selection={activePrintSlip}
        onClose={() => setActivePrintSlip(null)}
        subjects={subjects}
        allSelections={selections}
      />

      {/* Help Modal */}
      <HelpModal 
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
      />

      {/* Styled academic Footer */}
      <footer className="bg-slate-950 text-slate-400 text-center font-sans py-8 border-t border-slate-900 mt-16 print:hidden" dir="rtl">
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <p className="text-xs text-slate-300 font-bold">جامعة قاصدي مرباح ورقلة - الجزائر</p>
          <p className="text-[11px] text-slate-500">كلية الرياضيات وعلوم المادة © {new Date().getFullYear()} - نظام المعالجة الرقمية لتنسيق الأقسام البيداغوجية</p>
          <div className="flex justify-center gap-4 text-[10px] text-slate-600 pt-2 border-t border-slate-900/40">
            <span>قسم الكيمياء</span>
            <span>・</span>
            <span>قسم الفيزياء</span>
            <span>・</span>
            <span>قسم الرياضيات</span>
            <span>・</span>
            <span>جذع مشترك علوم المادة</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
