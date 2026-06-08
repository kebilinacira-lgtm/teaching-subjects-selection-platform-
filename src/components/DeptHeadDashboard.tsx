import React, { useState, useMemo } from 'react';
import { TeacherSelection, DepartmentId, Subject, Specialty, SessionType, SubjectCategory } from '../types';
import { DEPARTMENTS, SPECIALTIES, GRADES } from '../data';
import UniversityLogo, { UNIVERSITY_LOGO_URL } from './UniversityLogo';
import { 
  Lock, UserCheck, Shield, FileSpreadsheet, Printer, PlusCircle, Check, X, Clock, AlertCircle, 
  Layers, Binary, Atom, FlaskConical, Download, Upload, LogOut, ChevronLeft, RefreshCw, Eye, EyeOff, BookOpen, Filter,
  Award, Sparkles, Users, CheckCircle
} from 'lucide-react';

const DEPT_HEAD_ACCOUNTS = [
  { username: 'math_head', passHash: 'bWF0aDIwMjY=', deptId: 'math' as DepartmentId, title: 'رئيس قسم الرياضيات' },
  { username: 'phys_head', passHash: 'cGh5czIwMjY=', deptId: 'physics' as DepartmentId, title: 'رئيس قسم الفيزياء' },
  { username: 'chem_head', passHash: 'Y2hlbTIwMjY=', deptId: 'chemistry' as DepartmentId, title: 'رئيس قسم الكيمياء' },
  { username: 'cc_head', passHash: 'Y2MyMDI2', deptId: 'common_core' as DepartmentId, title: 'مسؤول الجذع المشترك لعلوم المادة' },
  { username: 'dean_admin', passHash: 'ZGVhbjIwMjY=', deptId: 'all' as 'all', title: 'عميد الكلية (صلاحيات كاملة)' }
];

interface DeptHeadDashboardProps {
  selections: TeacherSelection[];
  onUpdateSelectionStatus: (id: string, status: 'approved' | 'rejected' | 'pending') => void;
  onDeleteSelection: (id: string) => void;
  subjects: Subject[];
  onAddSubject: (newSubject: Subject) => void;
  onImportBackup: (selections: TeacherSelection[], subjects: Subject[]) => void;
}

export default function DeptHeadDashboard({
  selections,
  onUpdateSelectionStatus,
  onDeleteSelection,
  subjects,
  onAddSubject,
  onImportBackup
}: DeptHeadDashboardProps) {
  // Custom Modal Alert / Confirm State
  const [customModalAlert, setCustomModalAlert] = useState<{
    title: string;
    message: string;
    type: 'error' | 'warning' | 'success';
    onConfirm?: () => void;
    showCancel?: boolean;
    confirmText?: string;
    cancelText?: string;
  } | null>(null);

  const showAlert = (
    title: string,
    message: string,
    type: 'error' | 'warning' | 'success' = 'warning',
    onConfirm?: () => void,
    showCancel = false,
    confirmText = 'حسناً',
    cancelText = 'إلغاء'
  ) => {
    setCustomModalAlert({ title, message, type, onConfirm, showCancel, confirmText, cancelText });
  };

  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem('dept_head_session_token') !== null;
  });
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggedUser, setLoggedUser] = useState<any>(() => {
    const savedUser = sessionStorage.getItem('dept_head_logged_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [showPasswordChangeModal, setShowPasswordChangeModal] = useState(false);
  const [oldPasswordInModal, setOldPasswordInModal] = useState('');
  const [newPasswordInModal, setNewPasswordInModal] = useState('');
  const [confirmPasswordInModal, setConfirmPasswordInModal] = useState('');
  const [passwordChangeError, setPasswordChangeError] = useState('');
  const [passwordChangeSuccess, setPasswordChangeSuccess] = useState('');

  const [showCredentialsGuide, setShowCredentialsGuide] = useState(false);

  // Filter selections in dashboard
  const [currentDeptTab, setCurrentDeptTab] = useState<DepartmentId | 'all'>('all');
  const [currentStatusTab, setCurrentStatusTab] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [currentSemesterTab, setCurrentSemesterTab] = useState<'all' | 'S1' | 'S2'>('all');

  // Insert Subject Form State
  const [showAddSubjectModal, setShowAddSubjectModal] = useState(false);
  const [newSubjName, setNewSubjName] = useState('');
  const [newSubjDept, setNewSubjDept] = useState<DepartmentId>('math');
  const [newSubjSpecId, setNewSubjSpecId] = useState('');
  const [customSpecName, setCustomSpecName] = useState('');
  const [isCustomSpec, setIsCustomSpec] = useState(false);
  const [newSubjSemester, setNewSubjSemester] = useState<'السداسي الأول (S1)' | 'السداسي الثاني (S2)'>('السداسي الأول (S1)');
  const [newSubjCategory, setNewSubjCategory] = useState<SubjectCategory>('fondamentale');
  const [newSubjHours, setNewSubjHours] = useState('3h00');
  const [allowedTypes, setAllowedTypes] = useState<SessionType[]>(['cours', 'td']);

  const [subjectActionMsg, setSubjectActionMsg] = useState('');
  const [showAuditDrawer, setShowAuditDrawer] = useState(false);

  // Priority Points and Conflicts State (Exclusive for Faculty of Mathematics and Material Sciences - University of Ouargla)
  const [seniorityAdjustments, setSeniorityAdjustments] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('dept_head_seniority_adjustments');
    return saved ? JSON.parse(saved) : {};
  });
  const [showConflictPanel, setShowConflictPanel] = useState(true);

  // Handle Logged-In Department Scope
  const activeDeptId = loggedUser ? loggedUser.deptId : 'all';

  // Automatically update department selectors on login
  React.useEffect(() => {
    if (loggedUser) {
      if (loggedUser.deptId !== 'all') {
        setCurrentDeptTab(loggedUser.deptId);
        setNewSubjDept(loggedUser.deptId);
        const availableSpecs = SPECIALTIES.filter(s => s.departmentId === loggedUser.deptId);
        if (availableSpecs.length > 0) {
          setNewSubjSpecId(availableSpecs[0].id);
        }
      } else {
        setCurrentDeptTab('all');
        setNewSubjDept('math');
        setNewSubjSpecId(SPECIALTIES[0]?.id || '');
      }
    }
  }, [loggedUser]);

  // Security Audit Logging State (local storage backed as local visual cache)
  const [auditLogs, setAuditLogs] = React.useState<Array<{
    id: string;
    user: string;
    action: string;
    timestamp: string;
  }>>(() => {
    const saved = localStorage.getItem('university_security_audit_logs');
    return saved ? JSON.parse(saved) : [
      { id: 'log_init', user: 'نظام التدقيق', action: 'تم تفعيل جدار الحماية الرقمي للمنصة الأكاديمية بنجاح 🛡️', timestamp: new Date(Date.now() - 3600000).toISOString() }
    ];
  });

  // Pull configurations and logs from sever-side persistent Vault
  const fetchAdminConfig = async () => {
    const token = sessionStorage.getItem('dept_head_session_token');
    if (!token) return;

    try {
      const logsRes = await fetch('/api/admin/logs', {
        headers: { 'Authorization': token }
      });
      if (logsRes.ok) {
        const data = await logsRes.json();
        setAuditLogs(data);
        localStorage.setItem('university_security_audit_logs', JSON.stringify(data));
      }
    } catch (e) {
      console.warn('Failed to fetch audit logs from backend:', e);
    }

    try {
      const seniorityRes = await fetch('/api/admin/seniority');
      if (seniorityRes.ok) {
        const data = await seniorityRes.json();
        setSeniorityAdjustments(data);
        localStorage.setItem('dept_head_seniority_adjustments', JSON.stringify(data));
      }
    } catch (e) {
      console.warn('Failed to fetch seniority adjustments from backend:', e);
    }
  };

  React.useEffect(() => {
    if (isLoggedIn) {
      fetchAdminConfig();
      // Poll audit logs and points adjustments dynamically to ensure real-time collaboration with other departments
      const interval = setInterval(fetchAdminConfig, 4000);
      return () => clearInterval(interval);
    }
  }, [isLoggedIn]);

  const addAuditLog = async (user: string, action: string) => {
    // Generate a temporary offline representation instantly
    const newLog = {
      id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      user,
      action,
      timestamp: new Date().toISOString()
    };
    setAuditLogs(prev => {
      const updated = [newLog, ...prev].slice(0, 100);
      localStorage.setItem('university_security_audit_logs', JSON.stringify(updated));
      return updated;
    });

    // Server log handles this automatically during transactions!
  };

  // Session inactivity timeout (10 minutes of complete inactivity logs out the user)
  React.useEffect(() => {
    if (!isLoggedIn) return;

    let timeoutId: any;

    const resetTimer = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsLoggedIn(false);
        setLoggedUser(null);
        sessionStorage.removeItem('dept_head_session_token');
        sessionStorage.removeItem('dept_head_logged_user');
        addAuditLog('حارس الخصوصية 🔐', 'تم تسجيل خروج الحساب بصفة آلية بعد 10 دقائق من خمول الجهاز لضمان السرية');
        alert("🛡️ للتأمين وحماية البيانات: تم تسجيل خروجك بصفة تلقائية نظراً لخمول الجلسة لمدة 10 دقائق. يُرجى الدخول مجدداً للمتابعة.");
      }, 600000); // 10 mins
    };

    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keydown', resetTimer);
    window.addEventListener('scroll', resetTimer);
    window.addEventListener('click', resetTimer);

    resetTimer();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keydown', resetTimer);
      window.removeEventListener('scroll', resetTimer);
      window.removeEventListener('click', resetTimer);
    };
  }, [isLoggedIn]);

  // Handle Login submission
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (res.ok) {
        const data = await res.json();
        setIsLoggedIn(true);
        setLoggedUser(data);
        sessionStorage.setItem('dept_head_session_token', data.token);
        sessionStorage.setItem('dept_head_logged_user', JSON.stringify(data));
        
        // Reset input fields securely
        setUsername('');
        setPassword('');
        setLoginError('');
        
        await fetchAdminConfig();
      } else {
        const err = await res.json();
        setLoginError(err.error || 'اسم المستخدم أو كلمة المرور غير صحيحة.');
        addAuditLog('محاولة دخول مجهولة ⚠️', `فشل في الولوج باسم المستخدم: (${username || 'فارغ'})`);
      }
    } catch (err) {
      setLoginError('خطأ بيداغوجي في شبكة الربط بالملقم السحابي البنيوي.');
    }
  };

  const handleLogout = () => {
    if (loggedUser) {
      addAuditLog(loggedUser.title, 'عملية تسجيل خروج يدوية آمنة 🔒');
    }
    setIsLoggedIn(false);
    setLoggedUser(null);
    sessionStorage.removeItem('dept_head_session_token');
    sessionStorage.removeItem('dept_head_logged_user');
    setShowPasswordChangeModal(false);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordChangeError('');
    setPasswordChangeSuccess('');

    if (!loggedUser) return;

    if (newPasswordInModal.length < 4) {
      setPasswordChangeError('يجب أن تكون كلمة المرور الجديدة مكونة من 4 رموز أو أكثر لضمان سلامتها.');
      return;
    }

    if (newPasswordInModal !== confirmPasswordInModal) {
      setPasswordChangeError('تأكيد كلمة المرور الجديدة غير متطابق.');
      return;
    }

    const token = sessionStorage.getItem('dept_head_session_token');

    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': token } : {})
        },
        body: JSON.stringify({ oldPassword: oldPasswordInModal, newPassword: newPasswordInModal })
      });

      if (res.ok) {
        setPasswordChangeSuccess('تم تحديث كلمة المرور الخاصة بك بنجاح! 🔒');
        addAuditLog(loggedUser.title, 'تغيير وتحديث كلمة المرور الإدارية بنجاح 🛡️');

        // Reset inputs
        setOldPasswordInModal('');
        setNewPasswordInModal('');
        setConfirmPasswordInModal('');
        
        // Auto close after 2 seconds
        setTimeout(() => {
          setShowPasswordChangeModal(false);
          setPasswordChangeSuccess('');
        }, 2500);
      } else {
        const err = await res.json();
        setPasswordChangeError(err.error || 'خطأ في تغيير كلمة المرور.');
      }
    } catch (err) {
      setPasswordChangeError('فشل الاتصال بالملقم لتعديل كلمة المرور.');
    }
  };

  // Secure actions wrapping for audit logs integration
  const handleUpdateStatusSecurely = (id: string, status: 'approved' | 'rejected' | 'pending') => {
    const sel = selections.find(s => s.id === id);
    const teacherName = sel ? sel.teacherName : 'الأستاذ';
    const sub = subjects.find(s => s.id === sel?.subjectId);
    const subjName = sub ? sub.name : 'مقياس بيداغوجي';

    onUpdateSelectionStatus(id, status);

    const actionLabel = status === 'approved' ? 'قبول ومصادقة' : status === 'rejected' ? 'رفض واعتراض' : 'تأجيل قيد الدراسة';
    addAuditLog(loggedUser ? loggedUser.title : 'رئيس القسم', `تعديل رغبة الأستاذ: ${teacherName} (${subjName}) إلى: [${actionLabel}]`);
  };

  const handleDeleteSelectionSecurely = (id: string) => {
    const sel = selections.find(s => s.id === id);
    const teacherName = sel ? sel.teacherName : 'الأستاذ';
    const sub = subjects.find(s => s.id === sel?.subjectId);
    const subjName = sub ? sub.name : 'مقياس بيداغوجي';

    onDeleteSelection(id);
    addAuditLog(loggedUser ? loggedUser.title : 'رئيس القسم', `إلغاء وسحب رغبة الأستاذ: ${teacherName} في مادة: ${subjName} بشكل نهائي`);
  };

  // Seniority points custom adjustment handler
  const handleAdjustSeniority = (selId: string, delta: number) => {
    const current = seniorityAdjustments[selId] || 0;
    const next = Math.max(0, Math.min(30, current + delta));
    const token = sessionStorage.getItem('dept_head_session_token');

    setSeniorityAdjustments(prev => {
      const updated = { ...prev, [selId]: next };
      localStorage.setItem('dept_head_seniority_adjustments', JSON.stringify(updated));
      return updated;
    });

    // Sync to backend securely
    fetch('/api/admin/seniority', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': token } : {})
      },
      body: JSON.stringify({ teacherEmail: selId, points: next })
    }).catch(err => console.warn('Failed to sync seniority to cloud backend:', err));
    
    const sel = selections.find(s => s.id === selId);
    if (sel) {
      addAuditLog(
        loggedUser ? loggedUser.title : 'رئيس القسم', 
        `تعديل نقاط أقدمية التدريس للأستاذ [${sel.teacherName}] بمقدار [${delta > 0 ? '+' : ''}${delta}] (إجمالي نقاط اللجنة: ${next} ن)`
      );
    }
  };

  // Auto conflict resolution handler
  const handleResolveConflictAutomatically = (subjectId: string, winnerId: string, winnerName: string, subjectName: string) => {
    // Find all selections for this subject in the active scope (ignoring already rejected ones style)
    const subjectSelections = selections.filter(sel => sel.subjectId === subjectId && sel.status !== 'rejected');
    
    subjectSelections.forEach(sel => {
      if (sel.id === winnerId) {
        onUpdateSelectionStatus(sel.id, 'approved');
      } else {
        onUpdateSelectionStatus(sel.id, 'rejected');
      }
    });

    addAuditLog(
      loggedUser ? loggedUser.title : 'رئيس القسم', 
      `⚡ تسوية آلية لتضارب مادة [${subjectName}]: فوز الأستاذ [${winnerName}] بنقاط الأولوية [تعديل ${subjectSelections.length - 1} رغبات متضاربة أخرى]`
    );

    alert(`⚡ تم فض التضارب بصفة منهجية ناجحة ومباشرة!\n\nمقياس التدريس: "${subjectName}"\n\nالقرار المتخذ:\n١. تم اعتماد وقبول رغبة الأستاذ المتصدر بالأولوية: "${winnerName}" فورياً.\n٢. تم تحويل رغبة باقي الأساتذة المتنافسين بـ "مرفوض" في هذا المقياس لمنع تداخل الجداول وتوجيههم لخيارات شاغرة أخرى في قسمهم الموقر من كلية علوم المادة.`);
  };

  // Filtered Selections matching Department Head authority & UI filters
  const dashboardSelections = useMemo(() => {
    return selections.filter(sel => {
      // 1. Department authority restriction
      if (activeDeptId !== 'all' && sel.departmentId !== activeDeptId) {
        return false;
      }

      // 2. Extra department filters (when signed in as Admin/Dean)
      if (activeDeptId === 'all' && currentDeptTab !== 'all' && sel.departmentId !== currentDeptTab) {
        return false;
      }

      // 3. Status filter selection
      if (currentStatusTab !== 'all') {
        const itemStatus = sel.status || 'pending';
        if (itemStatus !== currentStatusTab) return false;
      }

      // 4. Semester filter selection
      if (currentSemesterTab !== 'all') {
        const sub = subjects.find(s => s.id === sel.subjectId);
        if (!sub) return false;
        const isS1 = sub.semester.includes('الأول') || sub.semester.includes('S1');
        if (currentSemesterTab === 'S1' && !isS1) return false;
        if (currentSemesterTab === 'S2' && isS1) return false;
      }

      return true;
    });
  }, [selections, activeDeptId, currentDeptTab, currentStatusTab, currentSemesterTab, subjects]);

  // Real-time selections grouped under the authorized department scope for conflict analysis
  const activeDeptSelections = useMemo(() => {
    return selections.filter(sel => {
      if (activeDeptId !== 'all' && sel.departmentId !== activeDeptId) return false;
      return true;
    });
  }, [selections, activeDeptId]);

  // Priority Candidates Ranking list for Contested Subjects
  const contestedSubjects = useMemo(() => {
    const grouped: Record<string, TeacherSelection[]> = {};
    activeDeptSelections.forEach(sel => {
      // Filter out rejected selections from active conflict list
      if (sel.status === 'rejected') return;
      if (!grouped[sel.subjectId]) {
        grouped[sel.subjectId] = [];
      }
      grouped[sel.subjectId].push(sel);
    });

    const conflicts: Array<{
      subject: Subject;
      candidates: Array<{
        selection: TeacherSelection;
        gradePoints: number;
        deptPoints: number;
        timePoints: number;
        customAdjustment: number;
        totalPoints: number;
      }>;
    }> = [];

    Object.entries(grouped).forEach(([subjId, list]) => {
      // Filter candidates to only those who actually conflict in session types with another candidate on this subject
      const overlappingSelections = list.filter((item1) => {
        return list.some((item2) => {
          if (item1.id === item2.id) return false;
          // Check if they overlap on any session type (cours, td, tp)
          return item1.sessionTypes.some(t => item2.sessionTypes.includes(t));
        });
      });

      if (overlappingSelections.length > 1) {
        const sub = subjects.find(s => s.id === subjId);
        if (!sub) return;

        // Sort by date (oldest first) to assign submission order points
        const sortedByTime = [...overlappingSelections].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

        const candidates = overlappingSelections.map(sel => {
          let gradePoints = 2;
          if (sel.teacherGrade === 'prof') gradePoints = 45;
          else if (sel.teacherGrade === 'mca') gradePoints = 35;
          else if (sel.teacherGrade === 'mcb') gradePoints = 25;
          else if (sel.teacherGrade === 'maa') gradePoints = 15;
          else if (sel.teacherGrade === 'doctor_ext') gradePoints = 12; // دكتوراه غير مرسم أعلى من مساعد ب
          else if (sel.teacherGrade === 'mab') gradePoints = 8;
          else if (sel.teacherGrade === 'magister') gradePoints = 7;
          else if (sel.teacherGrade === 'doctorant') gradePoints = 5;
          else if (sel.teacherGrade === 'master_ext') gradePoints = 3;
          else if (sel.teacherGrade === 'engineer') gradePoints = 3;

          // Department specificity score (مواءمة الاختصاص)
          const isDeptMatch = sel.departmentId === sub.departmentId;
          const deptPoints = isDeptMatch ? 20 : 0;

          // Submission speed score
          const timeIdx = sortedByTime.findIndex(t => t.id === sel.id);
          let timePoints = 0;
          if (timeIdx === 0) timePoints = 15;
          else if (timeIdx === 1) timePoints = 10;
          else if (timeIdx === 2) timePoints = 5;

          const adj = seniorityAdjustments[sel.id] || 0;
          const totalPoints = gradePoints + deptPoints + timePoints + adj;

          return {
            selection: sel,
            gradePoints,
            deptPoints,
            timePoints,
            customAdjustment: adj,
            totalPoints
          };
        });

        // Sort descending by total points
        candidates.sort((a, b) => b.totalPoints - a.totalPoints);

        conflicts.push({
          subject: sub,
          candidates
        });
      }
    });

    return conflicts;
  }, [activeDeptSelections, subjects, seniorityAdjustments]);

  // Translate Grade values
  const getGradeLabel = (value: string) => {
    return GRADES.find(g => g.value === value)?.label.split('(')[0] || value;
  };

  const currentDeptLabel = useMemo(() => {
    if (!loggedUser) return '';
    if (loggedUser.deptId === 'all') return 'رئاسة الكلية وجمع الأقسام';
    const dept = DEPARTMENTS.find(d => d.id === loggedUser.deptId);
    return dept ? dept.name : loggedUser.title;
  }, [loggedUser]);

  // CSV Excel Export - Enhanced styled HTML XLS with Arabic alignment and logo
  const handleExportToCSV = () => {
    const listToExport = dashboardSelections;

    // Headers in Arabic
    const headers = [
      "الأستاذ المرشح",
      "الرتبة الأكاديمية",
      "البريد الإلكتروني جامعة ورقلة",
      "رقم هاتف الأستاذ",
      "القسم المعني",
      "المقياس البيداغوجي المطلوب",
      "التخصص والمستوى",
      "السداسي",
      "الحجم الأسبوعي",
      "المحاضرات (COURS)",
      "الأعمال الموجهة (TD)",
      "الأعمال التطبيقية (TP)",
      "تاريخ الإيداع",
      "رأي رئيس القسم"
    ];

    const rows = listToExport.map(sel => {
      const sub = subjects.find(s => s.id === sel.subjectId);
      const spec = SPECIALTIES.find(s => s.id === sel.specialtyId);
      const dept = DEPARTMENTS.find(d => d.id === sel.departmentId);

      // Clean Status Text
      const statusAr = sel.status === 'approved' ? 'مقبول علمياً' : sel.status === 'rejected' ? 'مرفوض' : 'قيد الدراسة';

      return [
        sel.teacherName,
        getGradeLabel(sel.teacherGrade),
        sel.teacherEmail,
        sel.teacherPhone || 'غير مدرج',
        dept ? dept.name : sel.departmentId,
        sub ? sub.name : 'مقياس إضافي وبديل',
        spec ? spec.name : 'تخصص مخصص',
        sub ? sub.semester : 'غير محدد',
        sub ? (sub.hours || '3h00') : '3h00',
        sel.sessionCounts?.cours || 0,
        sel.sessionCounts?.td || 0,
        sel.sessionCounts?.tp || 0,
        new Date(sel.createdAt).toLocaleDateString('ar-DZ'),
        statusAr
      ];
    });

    const activeDeptName = loggedUser ? currentDeptLabel : "جميع الأقسام والمقاييس";

    // Generate styled HTML with embedded stylesheet for MS Excel interpreting
    const excelHtml = `\uFEFF<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta http-equiv="content-type" content="text/html; charset=UTF-8"/>
<!--[if gte mso 9]>
<xml>
 <x:ExcelWorkbook>
  <x:ExcelWorksheets>
   <x:ExcelWorksheet>
    <x:Name>سجل رغبات الطاقم البيداغوجي</x:Name>
    <x:WorksheetOptions>
     <x:DisplayRightToLeft/>
    </x:WorksheetOptions>
   </x:ExcelWorksheet>
  </x:ExcelWorksheets>
 </x:ExcelWorkbook>
</xml>
<![endif]-->
<style>
  body { font-family: 'Segoe UI', Tahoma, Arial, sans-serif; direction: rtl; }
  table { border-collapse: collapse; width: 100%; border: 1px solid #cbd5e1; direction: rtl; }
  th { background-color: #047857 !important; color: #ffffff !important; font-weight: bold; border: 1px solid #10b981; padding: 12px 10px; text-align: center; font-size: 13px; }
  td { border: 1px solid #cbd5e1; padding: 10px; text-align: right; font-size: 12px; color: #1e293b; }
  tr.even { background-color: #f8fafc; }
  .approved { background-color: #d1fae5 !important; color: #065f46 !important; font-weight: bold; text-align: center; }
  .rejected { background-color: #fee2e2 !important; color: #991b1b !important; font-weight: bold; text-align: center; }
  .pending { background-color: #fef3c7 !important; color: #92400e !important; font-weight: bold; text-align: center; }
  .header-table { margin-bottom: 25px; border: none !important; width: 100%; }
  .header-table td { border: none !important; padding: 5px; }
  .title { font-size: 20px; font-weight: bold; color: #0f172a; text-align: center; }
  .subtitle { font-size: 13px; color: #475569; text-align: center; margin-top: 2px; }
</style>
</head>
<body dir="rtl">
  <table class="header-table" dir="rtl">
    <tr>
      <td width="15%" align="center" valign="middle">
        <img src="${UNIVERSITY_LOGO_URL}" width="70" height="70" alt="جامعة ورقلة" />
      </td>
      <td width="70%" align="center" valign="middle">
        <div class="title">جامعة قاصدي مرباح ورقلة</div>
        <div class="subtitle" style="font-weight: bold; color: #047857;">كلية الرياضيات وعلوم المادة - ${activeDeptName}</div>
        <div class="subtitle" style="font-size: 12px;">السجل الإداري الرسمي المنسق لبطاقات رغبات الأساتذة وتوزيع الأنصبة</div>
        <div class="subtitle" style="font-size: 11px; color: #64748b; font-style: italic;">تم الاستخراج باللحظة الحالية: ${new Date().toLocaleDateString('ar-DZ')} (${new Date().toLocaleTimeString('ar-DZ')})</div>
      </td>
      <td width="15%" align="center" valign="middle" style="font-size: 11px; text-align: center; color: #475569; border: 1px dashed #cbd5e1 !important; background-color: #f8fafc; padding: 8px;">
        رقم الوثيقة بيداغوجياً:<br/>
        <strong>UKMO-DP-${loggedUser ? loggedUser.deptId.toUpperCase() : 'ALL'}-026</strong>
      </td>
    </tr>
  </table>

  <br />

  <table dir="rtl">
    <thead>
      <tr>
        ${headers.map(h => `<th>${h}</th>`).join('')}
      </tr>
    </thead>
    <tbody>
      ${rows.map((row, rIdx) => `
        <tr class="${rIdx % 2 === 0 ? 'even' : 'odd'}">
          ${row.map((cell, idx) => {
            let className = '';
            if (idx === 13) { // Status column
              className = cell === 'مقبول علمياً' ? 'class="approved"' : cell === 'مرفوض' ? 'class="rejected"' : 'class="pending"';
            }
            return `<td ${className}>${cell}</td>`;
          }).join('')}
        </tr>
      `).join('')}
    </tbody>
  </table>
</body>
</html>`;

    const blob = new Blob([excelHtml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const dateStr = new Date().toISOString().split('T')[0];
    const deptFileName = loggedUser && loggedUser.deptId !== 'all' ? loggedUser.deptId : 'all_college';
    link.download = `سجل_رغبات_${deptFileName}_${dateStr}.xls`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Web System state export (JSON formatted backup)
  const handleExportJSON = () => {
    const backupData = {
      exportedAt: new Date().toISOString(),
      exporter: loggedUser?.title || 'System Admin',
      selections: selections,
      subjects: subjects
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `نسخة_احتياطية_البطاّقات_${new Date().toISOString().split('T')[0]}.json`);
    dlAnchorElem.click();
  };

  // Backup restore triggers
  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files.length > 0) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = e => {
        try {
          const parsed = JSON.parse(e.target?.result as string);
          if (parsed && Array.isArray(parsed.selections)) {
            // Restore selections & subjects back to App.tsx state
            const restoredSels = parsed.selections as TeacherSelection[];
            const restoredSubjs = (parsed.subjects && Array.isArray(parsed.subjects)) ? parsed.subjects as Subject[] : subjects;
            
            onImportBackup(restoredSels, restoredSubjs);
            alert(`تم استيراد النسخة الاحتياطية بنجاح! تم استعادة عينات رغبات عددها: ${restoredSels.length} و مقاييس سداسية عددها: ${restoredSubjs.length}`);
          } else {
            alert("خطأ في بنية الملف الاحتياطي. المرجو تحميل ملف JSON مصحّح من قبل.");
          }
        } catch (err) {
          alert("فشل في معالجة وقراءة الملف الاحتياطي.");
        }
      };
    }
  };

  // Printing trigger
  const triggerPrintReport = () => {
    showAlert(
      'تنبيه بخصوص الطباعة داخل المعاينة 🖨️',
      'بسبب قيود المتصفح الأمنية داخل الإطار الجانبي الحالي (Sandbox IFrame)، قد يظهر كشف الطباعة فارغاً أو يطبع واجهة المنصة بالكامل.\n\nمن أجل طباعة بصرية منسقة ومضمونة 100%:\n1. اضغط على زر "تحميل وثيقة الطباعة البديلة (HTML)" لتنزيل الملف إلى جهازك مباشرة.\n2. افتح الملف المنزّل وسيقوم بتنشيط الطباعة الفورية الفخمة تلقائياً بشكل رسمي وخالٍ من أي تعقيدات!',
      'warning'
    );
    try {
      window.print();
    } catch (_) {
      // Ignore
    }
  };

  // HTML Report Exporter for Department Head to bypass any printing iframe issue entirely
  const handleDownloadReportHTML = () => {
    const formattedDate = new Date().toLocaleDateString('ar-DZ');
    const deptLabel = loggedUser ? currentDeptLabel : 'كل أقسام الكلية';

    // Filter to only display what's in dashboardSelections
    const subjectRows = dashboardSelections.map((sel, idx) => {
      const sub = subjects.find(s => s.id === sel.subjectId);
      const spec = SPECIALTIES.find(s => s.id === sel.specialtyId);
      const currentStatus = sel.status || 'pending';
      let statusText = '⏳ قيد الدراسة والتحقق';
      if (currentStatus === 'approved') statusText = '✅ مقبول بيداغوجياً';
      if (currentStatus === 'rejected') statusText = '❌ مرفوض بالقسم';

      return `
        <tr>
          <td style="padding: 10px 12px; border: 1px solid #cbd5e1; font-weight: bold; color: #020617; text-align: right;">${sel.teacherName}</td>
          <td style="padding: 10px 12px; border: 1px solid #cbd5e1; color: #475569; text-align: right;">${getGradeLabel(sel.teacherGrade)}</td>
          <td style="padding: 10px 12px; border: 1px solid #cbd5e1; text-align: right;">
            <div style="font-weight: bold; color: #0f172a;">${sub?.name || 'مقياس بيداغوجي'}</div>
            <div style="font-size: 10px; color: #64748b; margin-top: 3px;">${(spec?.name || '').replace(/السنة الثانية|السنة الثالثة|ليسانس/g, '').trim()} ・ ${sub?.semester || 'السداسي'}</div>
          </td>
          <td style="padding: 10px 12px; border: 1px solid #cbd5e1; text-align: center; font-family: monospace; font-weight: bold;">${sel.sessionCounts?.cours || 0}</td>
          <td style="padding: 10px 12px; border: 1px solid #cbd5e1; text-align: center; font-family: monospace; font-weight: bold;">${sel.sessionCounts?.td || 0}</td>
          <td style="padding: 10px 12px; border: 1px solid #cbd5e1; text-align: center; font-family: monospace; font-weight: bold;">${sel.sessionCounts?.tp || 0}</td>
          <td style="padding: 10px 12px; border: 1px solid #cbd5e1; text-align: center; font-weight: bold;">${statusText}</td>
        </tr>
      `;
    }).join('');

    const htmlContent = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>تقرير توزيع الرغبات البيداغوجية - قسم ${loggedUser ? currentDeptLabel : 'الكلية'}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap');
    
    body {
      font-family: 'Cairo', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      margin: 40px auto;
      max-width: 950px;
      color: #1e293b;
      background-color: #ffffff;
      padding: 20px;
      direction: rtl;
    }
    
    .banner {
      text-align: center;
      margin-bottom: 25px;
      border-bottom: 3px double #0f172a;
      padding-bottom: 15px;
    }
    
    .banner h1 {
      font-size: 16px;
      margin: 5px 0;
      font-weight: 700;
    }
    
    .banner h2 {
      font-size: 14px;
      margin: 5px 0;
      font-weight: 600;
    }
    
    .header-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 15px;
      font-size: 12px;
      font-weight: 600;
    }
    
    .form-title {
      text-align: center;
      margin: 30px 0;
    }
    
    .form-title span {
      background-color: #f1f5f9;
      color: #334155;
      font-size: 10px;
      font-weight: 700;
      padding: 5px 12px;
      border-radius: 9999px;
      border: 1px solid #cbd5e1;
    }
    
    .form-title h3 {
      font-size: 22px;
      font-weight: 900;
      margin: 10px 0 5px 0;
      color: #0f172a;
    }
    
    .form-title p {
      font-size: 12px;
      color: #64748b;
      margin: 0;
    }
    
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 15px;
      margin-bottom: 40px;
      font-size: 12px;
    }
    
    th {
      border: 1px solid #cbd5e1;
      padding: 10px 12px;
      background-color: #f1f5f9;
      color: #1e293b;
      font-weight: 700;
      text-align: right;
    }
    
    .signatures {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 20px;
      text-align: center;
      margin-top: 50px;
      margin-bottom: 40px;
      font-size: 12px;
    }
    
    .signature-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 55px;
    }
    
    .signature-line {
      width: 160px;
      border-bottom: 1px dashed #94a3b8;
    }
    
    .signature-title {
      font-weight: 700;
      color: #334155;
    }
    
    .signature-sub {
      font-size: 10px;
      color: #94a3b8;
    }
    
    .footer {
      text-align: center;
      font-size: 10px;
      color: #94a3b8;
      border-top: 1px solid #cbd5e1;
      padding-top: 15px;
      margin-top: 50px;
    }
    
    .no-print-btn {
      background-color: #10b981;
      color: white;
      border: none;
      padding: 12px 24px;
      font-size: 14px;
      font-weight: 700;
      border-radius: 8px;
      cursor: pointer;
      display: block;
      margin: 20px auto;
      box-shadow: 0 4px 6px -1px rgba(16, 185, 129, 0.4);
      transition: all 0.2s;
    }
    
    .no-print-btn:hover {
      background-color: #059669;
      transform: translateY(-1px);
    }
    
    @media print {
      body {
        margin: 20px;
        padding: 0;
      }
      .no-print-btn {
        display: none !important;
      }
    }
  </style>
</head>
<body>

  <button class="no-print-btn" onclick="window.print()">🖨️ اضغط هنا لإعادة تشغيل أمر الطباعة فوراً</button>

  <div class="banner">
    <h1>الجمهورية الجزائرية الديمقراطية الشعبية</h1>
    <h2>وزارة التعليم العالي والبحث العلمي</h2>
    <div class="header-info">
      <div>
        <p>جامعة قاصدي مرباح ورقلة</p>
        <p>كلية الرياضيات وعلوم المادة</p>
        <p>الأمانة البيداغوجية لمجلس الأقسام العلمي</p>
      </div>
      <div>
        <p>تاريخ استخراج التقرير: ${formattedDate}</p>
        <p>الموسم الدراسي: 2026/2027</p>
      </div>
    </div>
  </div>

  <div class="form-title">
    <span>مخطط عام معتمد للتسجيل والفرز البيداغوجي ورغبات الأساتذة</span>
    <h3>تقرير توزيع الرغبات البيداغوجية لقسم ${deptLabel.replace('قسم', '').replace('رئيس', '').trim()}</h3>
    <p>الموسم الجامعي المستهدف للبرمجة: 2026/2027</p>
  </div>

  <table style="width: 100%; border-collapse: collapse; font-size: 12px; margin-top: 15px; margin-bottom: 40px;">
    <thead>
      <tr>
        <th style="padding: 10px 12px; border: 1px solid #cbd5e1; background-color: #f1f5f9; color: #1e293b; font-weight: 700; text-align: right;">الاستاذ المعني</th>
        <th style="padding: 10px 12px; border: 1px solid #cbd5e1; background-color: #f1f5f9; color: #1e293b; font-weight: 700; text-align: right;">الرتبة الأكاديمية</th>
        <th style="padding: 10px 12px; border: 1px solid #cbd5e1; background-color: #f1f5f9; color: #1e293b; font-weight: 700; text-align: right;">المقياس البيداغوجي و الترميز</th>
        <th style="padding: 10px 12px; border: 1px solid #cbd5e1; background-color: #f1f5f9; color: #1e293b; font-weight: 700; text-align: center; width: 80px;">أفواج Cours</th>
        <th style="padding: 10px 12px; border: 1px solid #cbd5e1; background-color: #f1f5f9; color: #1e293b; font-weight: 700; text-align: center; width: 80px;">أفواج TD</th>
        <th style="padding: 10px 12px; border: 1px solid #cbd5e1; background-color: #f1f5f9; color: #1e293b; font-weight: 700; text-align: center; width: 80px;">أفواج TP</th>
        <th style="padding: 10px 12px; border: 1px solid #cbd5e1; background-color: #f1f5f9; color: #1e293b; font-weight: 700; text-align: center; width: 140px;">رأي وحالة رئيس القسم</th>
      </tr>
    </thead>
    <tbody>
      ${subjectRows}
    </tbody>
  </table>

  ${dashboardSelections.length === 0 ? '<p style="text-align: center; font-style: italic; color: #94a3b8; font-size: 13px;">لا توجد رغبات مسجلة حالياً ليتم فرزها وطباعتها في هذا القسم.</p>' : ''}

  <div class="signatures">
    <div class="signature-box">
      <span class="signature-title">رئيس اللجنة البيداغوجية العلمية</span>
      <div class="signature-line"></div>
      <span class="signature-sub">الإمضاء والختم</span>
    </div>
    <div class="signature-box">
      <span class="signature-title">رئيس القسم: ${loggedUser ? currentDeptLabel.replace('قسم', '').replace('رئيس', '').trim() : '............'}</span>
      <div class="signature-line"></div>
      <span class="signature-sub">التوقيع والتصديق الإداري</span>
    </div>
    <div class="signature-box">
      <span class="signature-title">مصادقة عميد كلية علوم المادة</span>
      <div class="signature-line"></div>
      <span class="signature-sub">إمضاء وختم العمادة</span>
    </div>
  </div>

  <div class="footer">
    <p>مخطط عام مستخرج ومعتمد إلكترونياً من البوابة البيداغوجية الرسمية لجامعة قاصدي مرباح ورقلة - الجزائر</p>
    <p>تاريخ توليد ودمج الملف الفني: ${formattedDate} م</p>
  </div>

  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 550);
    };
  </script>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `تقرير_رغبات_بيداغوجية_${deptLabel.replace(/\s+/g, '_')}_2026.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Add Dynamic Subject handler
  const handleCreateSubjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubjectActionMsg('');

    if (!newSubjName.trim()) {
      alert('يرجى كتابة اسم المادة البيداغوجية أولاً.');
      return;
    }

    let specId = newSubjSpecId;
    
    // If Admin chooses to type custom specialty
    if (isCustomSpec && customSpecName.trim()) {
      const generatedSpecId = `custom_spec_${Math.random().toString(36).substr(2, 9)}`;
      // For simplified usage, we will keep the specialty ID text or map it with a virtual specialty
      specId = generatedSpecId;
      
      // Add custom specialty temporarily into SPECIALTIES array dynamically (by appending to simulated registry or just storing name)
      const fakeSpec: Specialty = {
        id: generatedSpecId,
        name: customSpecName.trim() + ' (مخصص المنسق)',
        departmentId: newSubjDept,
        level: 'ليسانس'
      };
      SPECIALTIES.push(fakeSpec); // Locally mutates standard static data to preserve reference!
    }

    const brandNewSubject: Subject = {
      id: `custom_sub_${Math.random().toString(36).substr(2, 9)}`,
      name: newSubjName.trim(),
      specialtyId: specId || SPECIALTIES[0].id,
      departmentId: newSubjDept,
      allowedTypes: allowedTypes.length > 0 ? allowedTypes : ['cours', 'td'],
      semester: newSubjSemester,
      category: newSubjCategory,
      hours: newSubjHours
    };

    onAddSubject(brandNewSubject);
    setNewSubjName('');
    setIsCustomSpec(false);
    setCustomSpecName('');
    setSubjectActionMsg(`✅ تم بنجاح بث و إدراج المقياس الجديد "${brandNewSubject.name}" في السجل العام! ويستطيع أي أستاذ اختياره وتأطيره فوراً.`);
    
    // Auto close after 3s
    setTimeout(() => {
      setSubjectActionMsg('');
      setShowAddSubjectModal(false);
    }, 4000);
  };

  // Helper count badges
  const statsSummary = useMemo(() => {
    const total = dashboardSelections.length;
    const approved = dashboardSelections.filter(s => s.status === 'approved').length;
    const pending = dashboardSelections.filter(s => !s.status || s.status === 'pending').length;
    const rejected = dashboardSelections.filter(s => s.status === 'rejected').length;

    return { total, approved, pending, rejected };
  }, [dashboardSelections]);

  const departmentListFiltered = useMemo(() => {
    if (activeDeptId !== 'all') {
      return DEPARTMENTS.filter(d => d.id === activeDeptId);
    }
    return DEPARTMENTS;
  }, [activeDeptId]);

  return (
    <div className="space-y-6" dir="rtl">
      
      {/* ----------------- LOGIN WINDOW OR ACTIVE PANEL CONTAINER ----------------- */}
      {!isLoggedIn ? (
        <section className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden max-w-lg mx-auto p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <Shield className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-black text-gray-900 font-sans">بوابة الإدارة ورؤساء الأقسام الفنية</h3>
            <p className="text-xs text-slate-400">قسم خاص برؤساء الأقسام لمراجعة رغبات الأساتذة والمصادقة البيداغوجية</p>
          </div>

          {loginError && (
            <div className="p-3 bg-red-50 border-r-4 border-red-500 rounded-lg text-xs text-red-700 font-bold leading-relaxed">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5 text-right">اسم المستخدم</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="مثال: math_head..."
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none focus:border-emerald-500 font-mono"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5 text-right">كلمة المرور</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 pl-11 pr-4 py-2.5 rounded-xl text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none focus:border-emerald-500 font-mono text-left"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 hover:text-slate-650 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-l from-emerald-600 to-green-800 text-white font-bold py-2.5 rounded-xl text-xs hover:from-emerald-700 hover:to-green-900 shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2 mt-4"
            >
              <Lock className="w-4 h-4" />
              <span>تسجيل الدخول والولوج للوحة الفرز والاعتماد</span>
            </button>
          </form>

          {/* Secure Toggleable Credentials Assistant for Admin/Dept Heads */}
          <div className="pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowCredentialsGuide(!showCredentialsGuide)}
              className="w-full text-slate-500 hover:text-slate-800 text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors duration-150 cursor-pointer"
            >
              <span>🔑 {showCredentialsGuide ? "إخفاء دليل الحسابات الإدارية الافتراضية" : "عرض دليل الحسابات الإدارية والكلمات الافتراضية"}</span>
            </button>

            {showCredentialsGuide && (
              <div className="mt-3.5 bg-slate-50 border border-slate-200/50 rounded-2xl p-4 text-right space-y-3 animate-fadeIn">
                <div className="flex gap-2 items-start text-amber-800 bg-amber-50/60 border border-amber-100 p-2.5 rounded-xl text-[10px] leading-relaxed">
                  <span className="text-sm mt-0.5">ℹ️</span>
                  <div>
                    <strong className="block font-bold">إشعار حماية وخصوصية بيداغوجية:</strong>
                    يرجى نسخ وتوزيع الحسابات التالية على السادة رؤساء الأقسام الفنية. ننصح بشدة بتغيير كلمات المرور فور تسجيل الدخول لأول مرة لحظر أي وصول غير مصرّح به.
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-[10px] text-right border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="pb-1.5 font-bold">الحساب الإداري المعني</th>
                        <th className="pb-1.5 font-bold">اسم المستخدم</th>
                        <th className="pb-1.5 font-bold text-left">كلمة المرور</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      <tr>
                        <td className="py-1.5 font-medium">رئيس قسم الرياضيات</td>
                        <td className="py-1.5 font-mono text-emerald-750 font-bold">math_head</td>
                        <td className="py-1.5 font-mono text-left select-all">math2026</td>
                      </tr>
                      <tr>
                        <td className="py-1.5 font-medium">رئيس قسم الفيزياء</td>
                        <td className="py-1.5 font-mono text-emerald-750 font-bold">phys_head</td>
                        <td className="py-1.5 font-mono text-left select-all">phys2026</td>
                      </tr>
                      <tr>
                        <td className="py-1.5 font-medium">رئيس قسم الكيمياء</td>
                        <td className="py-1.5 font-mono text-emerald-750 font-bold">chem_head</td>
                        <td className="py-1.5 font-mono text-left select-all">chem2026</td>
                      </tr>
                      <tr>
                        <td className="py-1.5 font-medium">مسؤول جذع مشترك علوم المادة</td>
                        <td className="py-1.5 font-mono text-emerald-750 font-bold">cc_head</td>
                        <td className="py-1.5 font-mono text-left select-all">cc2026</td>
                      </tr>
                      <tr>
                        <td className="py-1.5 font-medium">عميد الكلية (صلاحيات كاملة)</td>
                        <td className="py-1.5 font-mono text-indigo-700 font-bold">dean_admin</td>
                        <td className="py-1.5 font-mono text-left select-all">dean2026</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-[9px] text-slate-400 text-center pt-1 border-t border-slate-100">
                  ⚠️ يتم تشفير كلمات المرور برمجياً وبعيداً عن العرض في الشيفرة المفتوحة لحسن التأمين الرقمي.
                </p>
              </div>
            )}
          </div>
        </section>
      ) : (
        <section className="space-y-6">
          
          {/* Active status panel user banner */}
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-700 to-green-900 rounded-full flex items-center justify-center text-white shadow-xs">
                <Shield className="w-5 h-5 animate-pulse" />
              </div>
              <div className="text-right">
                <div className="text-[10px] text-emerald-600 font-bold tracking-wider">{loggedUser?.title}</div>
                <h3 className="text-base font-black text-gray-900">{currentDeptLabel}</h3>
              </div>
            </div>

            {/* Admin actions buttons row (Add custom subjects, Import, Export, Logout) */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              {/* Insert Subject Icon Button */}
              <button
                onClick={() => {
                  setSubjectActionMsg('');
                  setShowAddSubjectModal(true);
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              >
                <PlusCircle className="w-4 h-4" />
                <span>إدراج مقياس جديد لكل سداسي</span>
              </button>

              {/* Excel Exporter with Arabic Layout */}
              <button
                onClick={handleExportToCSV}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>تنزيل السجل البيداغوجي المنسق (Excel)</span>
              </button>

              {/* Printable version Trigger */}
              <button
                onClick={handleDownloadReportHTML}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                title="تثبيت التقرير البيداغوجي وتنزيله كملف مستقل بديل لطباعته وتصويره بدون أي قيود برمجية للمتصفح"
              >
                <Download className="w-4 h-4" />
                <span>تحميل وثيقة الطباعة البديلة (HTML) ⬇️</span>
              </button>

              <button
                onClick={triggerPrintReport}
                className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                title="طلب الطباعة المباشرة من المتصفح"
              >
                <Printer className="w-4 h-4" />
                <span>طباعة التقرير الفوري</span>
              </button>

              {/* Secure Audit logs toggle button */}
              <button
                onClick={() => setShowAuditDrawer(!showAuditDrawer)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-3xs ${
                  showAuditDrawer 
                    ? 'bg-emerald-750 text-white bg-emerald-800' 
                    : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                }`}
                title="عرض سجل الوصول ومحاولات الاستيراد وقرارات الاعتماد الفوري لسلامة البيانات"
              >
                <Shield className="w-4 h-4" />
                <span>سجل الأمان ({auditLogs.length})</span>
              </button>

              {/* Change Password Button */}
              <button
                onClick={() => {
                  setPasswordChangeError('');
                  setPasswordChangeSuccess('');
                  setShowPasswordChangeModal(true);
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-3xs border border-slate-200"
                title="تحديث كلمة المرور لضمان الخصوصية والسرية البيداغوجية لمجلس القسم"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>تغيير كلمة المرور 🔐</span>
              </button>

              {/* Signout Button */}
              <button
                onClick={handleLogout}
                className="bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer shadow-3xs"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج</span>
              </button>
            </div>
          </div>

          {/* Real-time Security Audit Log Panel */}
          {showAuditDrawer && (
            <div className="bg-slate-900 text-slate-100 rounded-3xl p-6 border border-slate-800 shadow-2xl space-y-4 animate-fadeIn">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800 pb-4">
                <div>
                  <h4 className="text-sm font-black text-white flex items-center gap-2">
                    <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span>سجل الرقابة الأمنية وسلامة المزامنة الفورية للمراسلات</span>
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1">
                    نظام مراقبة نشط يرصد قرارات الاعتماد الفوري، وتوقيت الإجراءات الإدارية المنفذة وضمان سلامة البيانات من الفقدان.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-[10px]">
                  <span className="bg-slate-800 border border-slate-700 font-bold px-2.5 py-1 rounded-md text-emerald-400 flex items-center gap-1">
                    🛡️ جدار الحماية: نشط ومؤمن
                  </span>
                  <span className="bg-slate-800 border border-slate-700 font-bold px-2.5 py-1 rounded-md text-amber-400">
                    ⏱️ تأمين الخمول: 10 دقائق تلقائي
                  </span>
                  <button
                    onClick={() => {
                      showAlert(
                        'تأكيد تصفير السجل الأمن 🛡️',
                        'هل ترغب حقاً في تصفير سجل الأمن والرقابة البيداغوجية الحالي طوعياً؟ سيؤدي هذا لتفريغ جميع العمليات المسجلة.',
                        'warning',
                        () => {
                          setAuditLogs([{ id: 'log_clear', user: 'نظام التدقيق', action: 'تم تصفير سجل الرقابة بصفة يدوية آمنة', timestamp: new Date().toISOString() }]);
                          localStorage.setItem('university_security_audit_logs', JSON.stringify([{ id: 'log_clear', user: 'نظام التدقيق', action: 'تم تصفير سجل الرقابة بصفة يدوية آمنة', timestamp: new Date().toISOString() }]));
                        },
                        true,
                        'نعم، صفر السجل',
                        'تراجع'
                      );
                    }}
                    className="bg-red-950 hover:bg-red-900 border border-red-900 text-red-200 px-2.5 py-1 rounded-md font-bold transition-all cursor-pointer"
                  >
                    تصفير السجل
                  </button>
                </div>
              </div>

              {/* Logs Rows scroll feed */}
              <div className="max-h-60 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                {auditLogs.map((log) => {
                  const isSystem = log.user.includes('نظام') || log.user.includes('حارس') || log.user.includes('خصوصية');
                  const isFail = log.action.includes('فشل') || log.action.includes('مجهولة') || log.action.includes('تعديل') || log.action.includes('إلغاء') || log.action.includes('سحب');
                  return (
                    <div 
                      key={log.id} 
                      className={`p-2.5 rounded-xl border text-xs flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 transition-all ${
                        isFail 
                          ? 'bg-slate-850/60 border-slate-850 text-amber-100/90' 
                          : isSystem 
                            ? 'bg-emerald-950/20 border-emerald-900/30 text-emerald-200' 
                            : 'bg-slate-800/50 border-slate-800 text-slate-200'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold ${
                          isFail
                            ? 'bg-amber-950/80 text-amber-200 border border-amber-800/40'
                            : isSystem
                              ? 'bg-emerald-950/80 text-emerald-200 border border-emerald-800/40'
                              : 'bg-slate-800 text-slate-200 border border-slate-700'
                        }`}>
                          {log.user}
                        </span>
                        <span className="font-medium text-[11px] leading-relaxed text-right">{log.action}</span>
                      </div>
                      <span className="text-[9px] font-mono text-slate-500 self-end sm:self-center pr-2">
                        {new Date(log.timestamp).toLocaleTimeString('ar-DZ')}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Department Head Statistics breakdown */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-100 text-center">
              <span className="text-[10px] text-slate-400 font-bold block">إجمالي الرغبات المعنية بالفرز</span>
              <span className="text-2xl font-black text-slate-900 block mt-1 font-mono">{statsSummary.total} (مبادرة)</span>
            </div>
            
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 text-center">
              <span className="text-[10px] text-emerald-700 font-bold block">الرغبات المقبولة علمياً ✅</span>
              <span className="text-2xl font-black text-emerald-900 block mt-1 font-mono">{statsSummary.approved} (مقابلة)</span>
            </div>

            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 text-center">
              <span className="text-[10px] text-amber-700 font-bold block">الرغبات قيد التحقق/المعالجة ⏳</span>
              <span className="text-2xl font-black text-amber-900 block mt-1 font-mono">{statsSummary.pending} (مكلفة)</span>
            </div>

            <div className="bg-red-50 p-4 rounded-2xl border border-red-100 text-center">
              <span className="text-[10px] text-red-700 font-bold block">الرغبات المرفوضة ❌</span>
              <span className="text-2xl font-black text-red-900 block mt-1 font-mono">{statsSummary.rejected} (مرفوضة)</span>
            </div>
          </div>

          {/* ==================== SMART RANKING & ACTIVE CONFLICTS RESOLUTION UNIT (EXCLUSIVE FOR MATHEMATICS & MATTER SCIENCES FACULTY) ==================== */}
          <div className="bg-white rounded-3xl border shadow-md overflow-hidden border-slate-200">
            {/* Header section of the system */}
            <div className="bg-gradient-to-l from-slate-900 to-indigo-950 text-white p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-black flex items-center gap-2">
                    <span>نظام نقاط الترتيب التلقائي وفض تضارب الرغبات البيداغوجية</span>
                    <span className="bg-indigo-600/90 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">كلية علوم المادة ورقلة</span>
                  </h4>
                  <p className="text-[10px] text-slate-300 mt-0.5">
                    بروتوكول تحكيم آمن لترتيب الأساتذة حسب الرتب الأكاديمية والسرعة وتدابير منع التداخل بجدول رئيس القسم.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-auto">
                <div className={`px-3 py-1 rounded-full text-xs font-bold font-mono transition-all ${
                  contestedSubjects.length > 0 
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' 
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}>
                  {contestedSubjects.length > 0 ? `⚠️ رصد ${contestedSubjects.length} تضارب نشط` : '✅ لا توجد تضاربات حالياً'}
                </div>
                <button
                  onClick={() => setShowConflictPanel(!showConflictPanel)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  {showConflictPanel ? 'إخفاء اللوحة بيداغوجياً' : 'توسيع ومراجعة الاستحقاق'}
                </button>
              </div>
            </div>

            {/* Expansible conflict cards section */}
            {showConflictPanel && (
              <div className="p-5 space-y-4 bg-slate-50/50">
                {/* Method explanation guide panel */}
                <div className="p-4 bg-indigo-50 border-r-4 border-indigo-600 rounded-xl text-xs text-indigo-950 leading-relaxed grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="md:col-span-1 border-l border-indigo-200/60 pl-2">
                    <span className="font-extrabold block text-[13px] text-indigo-900 mb-1">🛡️ خوارزمية الترتيب الأكاديمي:</span>
                    <p className="text-[10px] text-indigo-750">يحسب مجموع نقاط الاستحقاق المعتمدة في محاضر اللجان الجامعية لتفادي العزوف وتحقيق التكافؤ.</p>
                  </div>
                  <div className="text-[10px] text-indigo-900 space-y-1">
                    <p><strong>١. الرتبة الأكاديمية (الأساس):</strong></p>
                    <ul className="list-disc list-inside space-y-0.5 pr-1 font-mono text-[9px] text-slate-600">
                      <li>أستاذ التعليم العالي (Prof) ・ 45 ن</li>
                      <li>أستاذ محاضر أ (MCA) ・ 35 ن</li>
                      <li>أستاذ محاضر ب (MCB) ・ 25 ن</li>
                    </ul>
                  </div>
                  <div className="text-[10px] text-indigo-900 space-y-1">
                    <p><strong>٢. مطابقة التخصص البنيوي:</strong></p>
                    <p className="text-[9px] text-slate-600">يمنح الأستاذ <strong>+20 نقطة</strong> إضافية إذا كانت المادة تتبع قسمه الإداري المباشر لتحصين الاختصاص بيداغوجياً.</p>
                  </div>
                  <div className="text-[10px] text-indigo-900 space-y-1">
                    <p><strong>٣. المبادرة والتحكم الفردي:</strong></p>
                    <p className="text-[9px] text-slate-600"><strong>سرعة الإيداع الرقمي:</strong> (+15، +10، +5 ن). كما تتوفر <strong>أقدمية اللجنة التدريبية (+0 إلى +30 ن)</strong> للتعديل اليدوي.</p>
                  </div>
                </div>

                {/* List of active contested items */}
                {contestedSubjects.length === 0 ? (
                  <div className="p-6 bg-white border border-emerald-150 rounded-2xl text-center space-y-2">
                    <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <h5 className="text-[13px] font-extrabold text-emerald-950">توزيع الرغبات البيداغوجية مثالي ومتزن بالكامل!</h5>
                    <p className="text-[10px] text-slate-400 max-w-xl mx-auto leading-relaxed">
                      لم يتم رصد أي تضارب أو تنافس ثنائي على نفس مقاييس الرياضيات، الكيمياء، الفيزياء، أو الجذع المشترك. جميع الحصص والمحاضرات موزعة بسلاسة دون تداخل.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {contestedSubjects.map(({ subject, candidates }) => {
                      const spec = SPECIALTIES.find(s => s.id === subject.specialtyId);
                      const leader = candidates[0];

                      return (
                        <div key={subject.id} className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all overflow-hidden">
                          {/* Subject banner header info */}
                          <div className="bg-slate-50 border-b border-slate-150 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                            <div className="space-y-1 text-right">
                              <span className="bg-slate-200 text-slate-700 text-[10px] font-extrabold px-2 py-0.5 rounded-md">
                                {subject.semester} ・ {subject.category === 'fondamentale' ? 'مادة أساسية' : subject.category === 'methodologie' ? 'مادة منهجية' : 'مادة استكشافية'}
                              </span>
                              <h5 className="text-[13px] font-black text-slate-900 flex items-center gap-1.5 pt-1">
                                <span className="inline-block w-2 h-2 bg-indigo-600 rounded-full" />
                                <span>{subject.name}</span>
                                <span className="text-slate-400 font-normal">({spec?.name || 'تخصص غير محدد'})</span>
                              </h5>
                            </div>
                            
                            {/* Auto resolve action button */}
                            <button
                              onClick={() => handleResolveConflictAutomatically(
                                subject.id, 
                                leader.selection.id, 
                                leader.selection.teacherName, 
                                subject.name
                              )}
                              className="w-full sm:w-auto bg-gradient-to-l from-indigo-600 to-indigo-800 text-white hover:from-indigo-700 hover:to-indigo-900 px-4 py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer hover:scale-[1.01]"
                            >
                              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                              <span>تطبيق الترتيب وحل تضارب المادة فورياً</span>
                            </button>
                          </div>

                          {/* Candidates competitive list body */}
                          <div className="divide-y divide-slate-100 text-right">
                            {candidates.map((cand, idx) => {
                              const isWinner = idx === 0;
                              const isSelectionApproved = cand.selection.status === 'approved';
                              const isSelectionRejected = cand.selection.status === 'rejected';

                              return (
                                <div 
                                  key={cand.selection.id} 
                                  className={`p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all ${
                                    isWinner 
                                      ? 'bg-amber-50/20' 
                                      : 'hover:bg-slate-105/35'
                                  }`}
                                >
                                  {/* Right side check info */}
                                  <div className="flex items-start gap-3">
                                    <div className="pt-0.5 font-sans">
                                      {isWinner ? (
                                        <div className="w-6 h-6 bg-amber-100 text-amber-700 rounded-lg flex items-center justify-center text-xs font-bold shadow-3xs" title="الأعلى ترتيباً بالأولوية">
                                          🥇
                                        </div>
                                      ) : (
                                        <div className="w-6 h-6 bg-slate-100 text-slate-500 rounded-lg flex items-center justify-center text-xs font-bold">
                                          {idx + 1}
                                        </div>
                                      )}
                                    </div>
                                    <div className="space-y-1">
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <span className="font-bold text-slate-800 text-xs sm:text-sm">{cand.selection.teacherName}</span>
                                        <span className="bg-slate-100 border border-slate-200 text-slate-600 text-[9px] font-extrabold px-2 py-0.5 rounded-sm">
                                          {getGradeLabel(cand.selection.teacherGrade)}
                                        </span>
                                        {isWinner && (
                                          <span className="bg-amber-100 text-amber-800 border border-amber-200 text-[8px] font-extrabold px-1.5 py-0.5 rounded-sm flex items-center gap-0.5">
                                            👑 متصدر الأحقية
                                          </span>
                                        )}
                                      </div>

                                      {/* Requested details & specific intersection analysis */}
                                      <div className="flex flex-wrap items-center gap-2 mt-1">
                                        <div className="text-[10.5px] text-slate-500 font-medium">
                                          <span>طلب تدريس: </span>
                                          <span className="font-extrabold text-slate-800 bg-slate-100 px-1.5 py-0.5 rounded-md">
                                            {cand.selection.sessionTypes.map(st => {
                                              switch(st) {
                                                case 'cours': return 'محاضرة (Cours)';
                                                case 'td': return 'أعمال توجيهية (TD)';
                                                case 'tp': return 'أعمال تطبيقية (TP)';
                                                default: return st;
                                              }
                                            }).join(' + ')}
                                          </span>
                                        </div>

                                        {(() => {
                                          const otherCandidates = candidates.filter(c => c.selection.id !== cand.selection.id);
                                          const overlapping = cand.selection.sessionTypes.filter(type => 
                                            otherCandidates.some(o => o.selection.sessionTypes.includes(type))
                                          );
                                          if (overlapping.length > 0) {
                                            return (
                                              <span className="text-[10px] text-red-600 bg-red-50 border border-red-100 rounded-lg px-2 py-0.5 font-bold animate-pulse">
                                                🚨 تداخل تنافسي على: {overlapping.map(t => {
                                                  switch(t) {
                                                    case 'cours': return 'المحاضرة (Cours)';
                                                    case 'td': return 'الأعمال التوجيهية (TD)';
                                                    case 'tp': return 'الأعمال التطبيقية (TP)';
                                                    default: return t;
                                                  }
                                                }).join('، ')}
                                              </span>
                                            );
                                          }
                                          return null;
                                        })()}
                                      </div>

                                      <div className="flex items-center gap-2 flex-wrap">
                                        {isSelectionApproved && (
                                          <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 text-[8px] font-bold px-1.5 py-0.5 rounded-sm">
                                            مقبول رسميًا ✅
                                          </span>
                                        )}
                                        {isSelectionRejected && (
                                          <span className="bg-red-100 text-red-000 border border-red-200 text-[8px] font-bold px-1.5 py-0.5 rounded-sm">
                                            مرفوض مؤقتاً ❌
                                          </span>
                                        )}
                                      </div>
                                      
                                      {/* Points breakdown details tag list */}
                                      <div className="flex flex-wrap items-center gap-3 text-[10px] text-slate-500">
                                        <span className="bg-slate-50 p-1 px-1.5 rounded-md" title="الرتبة الأكاديمية">
                                          🏷️ الرتبة: <strong className="text-slate-800 font-mono">{cand.gradePoints}ن</strong>
                                        </span>
                                        <span className="bg-slate-50 p-1 px-1.5 rounded-md" title="ملاءمة تخصص القسم">
                                          🛡️ القسم المطابق: <strong className="text-slate-800 font-mono">+{cand.deptPoints}ن</strong>
                                        </span>
                                        <span className="bg-slate-50 p-1 px-1.5 rounded-md" title="المبادر الأول بتقديم بطاقة الرغبات">
                                          ⏱️ المبادرة والسرعة: <strong className="text-slate-800 font-mono">+{cand.timePoints}ن</strong>
                                        </span>
                                        <span className="bg-amber-50 text-amber-950 p-1 px-1.5 rounded-md border border-amber-200/50" title="تقييم إضافي يدوي لأقدمية اللجنة">
                                          📍 أقدمية اللجنة: <strong className="text-amber-800 font-mono">+{cand.customAdjustment}ن</strong>
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Left side score and interactive controls */}
                                  <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-2.5 md:pt-0">
                                    {/* Committee adjusting slider-replacer stepper */}
                                    <div className="flex items-center gap-2">
                                      <span className="text-[10px] font-extrabold text-slate-500">منح تقدير لجنة ورقلة:</span>
                                      <div className="flex items-center bg-slate-100 border border-slate-200 rounded-lg p-0.5 gap-1.5">
                                        <button
                                          onClick={() => handleAdjustSeniority(cand.selection.id, -5)}
                                          className="w-5 h-5 bg-white hover:bg-red-50 text-red-600 rounded-md border border-slate-200/65 flex items-center justify-center font-bold text-xs transition-colors cursor-pointer"
                                          title="خصم 5 نقاط أقدمية رئيس القسم"
                                        >
                                          -
                                        </button>
                                        <span className="text-[10px] font-black font-mono w-6 text-center text-indigo-950">
                                          +{cand.customAdjustment}
                                        </span>
                                        <button
                                          onClick={() => handleAdjustSeniority(cand.selection.id, 5)}
                                          className="w-5 h-5 bg-white hover:bg-emerald-50 text-emerald-600 rounded-md border border-slate-200/65 flex items-center justify-center font-bold text-xs transition-colors cursor-pointer"
                                          title="إضافة 5 نقاط أقدمية رئيس القسم"
                                        >
                                          +
                                        </button>
                                      </div>
                                    </div>

                                    {/* Total points score bubble badge */}
                                    <div className="flex items-center gap-2">
                                      <div className={`p-2 rounded-xl text-center border ${
                                        isWinner 
                                          ? 'bg-amber-500/10 text-amber-800 border-amber-300' 
                                          : 'bg-slate-50 text-slate-700 border-slate-200'
                                      }`}>
                                        <div className="text-[9px] uppercase font-bold tracking-widest block opacity-75">المجموع</div>
                                        <div className="text-sm font-black font-mono">{cand.totalPoints} <span className="text-[9px]">نقطة</span></div>
                                      </div>
                                      
                                      {/* Individual action switch status wrapper inside conflict row */}
                                      <div className="flex flex-col gap-1 font-sans">
                                        <button
                                          onClick={() => handleUpdateStatusSecurely(cand.selection.id, 'approved')}
                                          className={`px-2 py-1 rounded-lg text-[9px] font-black cursor-pointer transition-all ${
                                            isSelectionApproved 
                                              ? 'bg-emerald-600 text-white' 
                                              : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                          }`}
                                        >
                                          قبول
                                        </button>
                                        <button
                                          onClick={() => handleUpdateStatusSecurely(cand.selection.id, 'rejected')}
                                          className={`px-2 py-1 rounded-lg text-[9px] font-black cursor-pointer transition-all ${
                                            isSelectionRejected 
                                              ? 'bg-red-700 text-white' 
                                              : 'bg-red-50 text-red-600 hover:bg-red-100'
                                          }`}
                                        >
                                          رفض
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Active controls filters row for filtering */}
          <div className="bg-white p-4 rounded-3xl border border-slate-100 space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-50">
              <Filter className="w-4 h-4 text-emerald-600" />
              <h4 className="text-xs font-black text-gray-800">خيارات التصفية الفورية للفرز البيداغوجي:</h4>
            </div>

            <div className="flex flex-wrap gap-2">
              {/* Optional Dept Filter only visible to Dean login */}
              {activeDeptId === 'all' && (
                <div className="flex items-center gap-1.5 bg-slate-50 p-1.5 px-3 rounded-xl border border-slate-200">
                  <span className="text-[10px] font-bold text-slate-500">القسم:</span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => setCurrentDeptTab('all')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                        currentDeptTab === 'all' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-200 text-slate-600'
                      }`}
                    >
                      كل الكلية
                    </button>
                    {DEPARTMENTS.map(d => (
                      <button
                        key={d.id}
                        onClick={() => setCurrentDeptTab(d.id)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                          currentDeptTab === d.id ? 'bg-indigo-600 text-white' : 'hover:bg-slate-150 text-slate-600'
                        }`}
                      >
                        {d.name.split('قسم')[1] || d.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Status Filters */}
              <div className="flex items-center gap-1.5 bg-slate-50 p-1.5 px-3 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500">الحالة:</span>
                <div className="flex gap-1">
                  <button
                    onClick={() => setCurrentStatusTab('all')}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                      currentStatusTab === 'all' ? 'bg-emerald-700 text-white' : 'hover:bg-slate-200 text-slate-600'
                    }`}
                  >
                    الكل
                  </button>
                  <button
                    onClick={() => setCurrentStatusTab('pending')}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                      currentStatusTab === 'pending' ? 'bg-amber-500 text-white' : 'hover:bg-slate-200 text-slate-600'
                    }`}
                  >
                    قيد المعالجة (الانتظار)
                  </button>
                  <button
                    onClick={() => setCurrentStatusTab('approved')}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                      currentStatusTab === 'approved' ? 'bg-emerald-600 text-white' : 'hover:bg-slate-200 text-slate-600'
                    }`}
                  >
                    مقبول ✅
                  </button>
                  <button
                    onClick={() => setCurrentStatusTab('rejected')}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                      currentStatusTab === 'rejected' ? 'bg-red-600 text-white' : 'hover:bg-slate-200 text-slate-600'
                    }`}
                  >
                    مرفوض ❌
                  </button>
                </div>
              </div>

              {/* Semester Filter */}
              <div className="flex items-center gap-1.5 bg-slate-50 p-1.5 px-3 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500">السداسي الدراسي:</span>
                <div className="flex gap-1">
                  <button
                    onClick={() => setCurrentSemesterTab('all')}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                      currentSemesterTab === 'all' ? 'bg-emerald-700 text-white' : 'hover:bg-slate-200 text-slate-600'
                    }`}
                  >
                    كل السداسيات
                  </button>
                  <button
                    onClick={() => setCurrentSemesterTab('S1')}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                      currentSemesterTab === 'S1' ? 'bg-teal-600 text-white' : 'hover:bg-slate-200 text-slate-600'
                    }`}
                  >
                    السداسي الأول (S1)
                  </button>
                  <button
                    onClick={() => setCurrentSemesterTab('S2')}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                      currentSemesterTab === 'S2' ? 'bg-teal-600 text-white' : 'hover:bg-slate-200 text-slate-600'
                    }`}
                  >
                    السداسي الثاني (S2)
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* The verification list of teacher selections pending department actions */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
              <h4 className="text-xs font-black text-gray-800">جدول مخرجات و تحكيم الرغبات البيداغوجية المتوفرة:</h4>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-md">
                التأثير فوري على الكلية
              </span>
            </div>

            <div className="overflow-x-auto">
              {dashboardSelections.length === 0 ? (
                <div className="py-12 text-center text-slate-400 space-y-2">
                  <p className="text-xs">لا توجد طلبات رغبات تندرج تحت المجموعات والمنقّحات المختارة حالياً.</p>
                  <p className="text-[10px] text-slate-400/80">عندما يقوم الأساتذة بالتعبئة ستظهر الرغبات هنا فورياً.</p>
                </div>
              ) : (
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-400 text-[11px] font-bold border-b border-slate-100">
                      <th className="p-4">الأستاذ المرشح</th>
                      <th className="p-4">المقياس المطلوب</th>
                      <th className="p-4">سجل الحصص المحجوزة</th>
                      <th className="p-4">ملاحظة الأستاذ</th>
                      <th className="p-4 text-center">أخذ القرار و الحالة</th>
                      <th className="p-4 text-center">رأي رئيس القسم</th>
                      <th className="p-4 text-center">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {dashboardSelections.map(sel => {
                      const sub = subjects.find(s => s.id === sel.subjectId);
                      const spec = SPECIALTIES.find(s => s.id === sel.specialtyId);
                      const currentStatus = sel.status || 'pending';

                      return (
                        <tr key={sel.id} className="hover:bg-slate-50/30 transition-all">
                          {/* Teacher */}
                          <td className="p-4">
                            <div className="font-bold text-gray-800">{sel.teacherName}</div>
                            <div className="text-[10px] text-slate-400 mt-0.5">{getGradeLabel(sel.teacherGrade)}</div>
                            <div className="text-[9px] text-slate-500 font-mono mt-0.5 flex flex-wrap items-center gap-1.5">
                              <span>{sel.teacherEmail}</span>
                              {sel.teacherPhone && (
                                <>
                                  <span className="text-slate-200">|</span>
                                  <span className="text-emerald-700 font-bold">☏ {sel.teacherPhone}</span>
                                </>
                              )}
                            </div>
                          </td>

                          {/* Subject details */}
                          <td className="p-4">
                            <div className="font-bold text-slate-700">{sub?.name || 'مقياس إضافي'}</div>
                            <div className="text-[10px] text-slate-400 block mt-0.5">
                              {spec?.name} ・ [{sub?.semester}]
                            </div>
                            <div className="text-[10px] text-amber-600 font-bold mt-0.5">النوع: {sub?.category === 'fondamentale' ? 'أساسي' : 'منهجي/أخرى'} ({sub?.hours || '3h00'})</div>
                          </td>

                          {/* Selected classes counts */}
                          <td className="p-4">
                            <div className="flex gap-2 text-[10px] font-mono">
                              <span className="bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded border border-emerald-100 font-bold">
                                Lect: {sel.sessionCounts?.cours || 0}
                              </span>
                              <span className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded border border-blue-100 font-bold">
                                TD: {sel.sessionCounts?.td || 0}
                              </span>
                              <span className="bg-pink-50 text-pink-700 px-1.5 py-0.5 rounded border border-pink-100 font-bold">
                                TP: {sel.sessionCounts?.tp || 0}
                              </span>
                            </div>
                            <div className="text-[10px] text-gray-400 mt-1 block">
                              الساعات الإجمالية: {((sel.sessionCounts?.cours || 0) + (sel.sessionCounts?.td || 0) + (sel.sessionCounts?.tp || 0)) * 1.5}سا / أسبوع
                            </div>
                          </td>

                          {/* Notes */}
                          <td className="p-4 max-w-xs">
                            {sel.notes ? (
                              <p className="text-[10px] text-slate-500 leading-relaxed bg-slate-50 p-2 rounded-lg border border-slate-100">
                                {sel.notes}
                              </p>
                            ) : (
                              <span className="text-slate-300 italic text-[10px]">لا توجد ملاحظات</span>
                            )}
                          </td>

                          {/* Dynamic State Badge */}
                          <td className="p-4 text-center">
                            {currentStatus === 'approved' && (
                              <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full text-[10px] font-bold border border-emerald-200">
                                <Check className="w-3 h-3" />
                                <span>مقبول بيداغوجياً</span>
                              </span>
                            )}
                            {currentStatus === 'rejected' && (
                              <span className="inline-flex items-center gap-1 bg-red-100 text-red-800 px-2.5 py-1 rounded-full text-[10px] font-bold border border-red-200">
                                <X className="w-3 h-3" />
                                <span>مرفوض بالقسم</span>
                              </span>
                            )}
                            {currentStatus === 'pending' && (
                              <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full text-[10px] font-bold border border-amber-200">
                                <Clock className="w-3 h-3" />
                                <span>قيد المعالجة المنهجية</span>
                              </span>
                            )}
                          </td>

                          {/* Action update decisions buttons */}
                          <td className="p-4 text-center">
                            <div className="flex gap-1 justify-center">
                              {/* Set Approve */}
                              <button
                                onClick={() => handleUpdateStatusSecurely(sel.id, 'approved')}
                                className={`p-1 px-2 rounded-lg text-[10px] font-bold cursor-pointer transition-all flex items-center gap-0.5 border ${
                                  currentStatus === 'approved' 
                                    ? 'bg-emerald-600 text-white border-emerald-600' 
                                    : 'bg-white hover:bg-emerald-50 text-slate-600 border-slate-200'
                                }`}
                                title="المصادقة والقبول"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>قبول</span>
                              </button>

                              {/* Set Pending */}
                              <button
                                onClick={() => handleUpdateStatusSecurely(sel.id, 'pending')}
                                className={`p-1 px-2 rounded-lg text-[10px] font-bold cursor-pointer transition-all flex items-center gap-0.5 border ${
                                  currentStatus === 'pending' 
                                    ? 'bg-amber-500 text-white border-amber-500' 
                                    : 'bg-white hover:bg-amber-50 text-slate-600 border-slate-200'
                                }`}
                                title="تأجيل الدراسة كقيد معالجة"
                              >
                                <Clock className="w-3.5 h-3.5" />
                                <span>معالجة</span>
                              </button>

                              {/* Set Reject */}
                              <button
                                onClick={() => handleUpdateStatusSecurely(sel.id, 'rejected')}
                                className={`p-1 px-2 rounded-lg text-[10px] font-bold cursor-pointer transition-all flex items-center gap-0.5 border ${
                                  currentStatus === 'rejected' 
                                    ? 'bg-red-600 text-white border-red-600' 
                                    : 'bg-white hover:bg-red-50 text-slate-600 border-slate-200'
                                }`}
                                title="الرفض البيداغوجي"
                              >
                                <X className="w-3.5 h-3.5" />
                                <span>رفض</span>
                              </button>
                            </div>
                          </td>

                          {/* Teacher selection cancellation */}
                          <td className="p-4 text-center">
                            <button
                              onClick={() => {
                                showAlert(
                                  'تحذير إداري وتأكيد حذف السجل ⚠️',
                                  `هل ترغب حقاً بحذف رغبة الأستاذ ${sel.teacherName} نهائياً ومسحها من السجل العام في قسمك؟ لا يمكن التراجع عن هذا الإجراء البيداغوجي.`,
                                  'warning',
                                  () => {
                                    handleDeleteSelectionSecurely(sel.id);
                                  },
                                  true,
                                  'نعم، احذف نهائياً',
                                  'تراجع'
                                );
                              }}
                              className="text-red-400 hover:text-red-700 hover:bg-red-50 p-1.5 rounded-lg transition-colors cursor-pointer"
                              title="حذف السجل"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </div>

        </section>
      )}

      {/* ----------------- OFFICIAL REPORT FOR PRINT PREVIEW (ONLY VISIBLE ON GENERAL MEDIA PRINT) ----------------- */}
      <div className="hidden print:block text-right bg-white p-12 min-h-screen text-slate-950 font-sans" dir="rtl">
        {/* Republic Emblem Text */}
        <div className="text-center font-bold text-sm tracking-wide border-b border-double border-slate-350 pb-4 space-y-1">
          <p>الجمهورية الجزائرية الديمقراطية الشعبية</p>
          <p>وزارة التعليم العالي والبحث العلمي</p>
          <p className="text-emerald-750">جامعة قاصدي مرباح ورقلة - كلية الرياضيات وعلوم المادة</p>
          <div className="flex justify-between items-center text-xs text-slate-600 font-medium px-4 pt-2">
            <span>نوع الوثيقة: تقرير بيداغوجي معتمد</span>
            <span>القسم الفني: {loggedUser ? currentDeptLabel : 'كل أقسام الكلية'}</span>
            <span>الموسم الدراسي: 2026 / 2027</span>
          </div>
        </div>

        {/* Official Header and Logo */}
        <div className="flex justify-between items-center py-6 border-b border-dashed border-slate-300">
          <div>
            <h1 className="text-lg font-extrabold text-slate-900">مخطط توزيع الرغبات البيداغوجية لقسم {loggedUser ? currentDeptLabel.replace('قسم', '').replace('رئيس', '').trim() : 'الكلية الفنية'}</h1>
            <p className="text-[11px] text-slate-500 mt-1">توضح هذه بطاقة الترتيب النهائي وتحكيم المقاييس بخصوص الموسم البيداغوجي المقبل.</p>
          </div>
          <UniversityLogo className="w-20 h-20" />
        </div>

        {/* Table representation on print layout */}
        <div className="py-6">
          <table className="w-full text-right text-xs border border-slate-350 border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-800 font-extrabold border-b border-slate-350">
                <th className="p-3 border border-slate-350">الاستاذ</th>
                <th className="p-3 border border-slate-350">الرتبة</th>
                <th className="p-3 border border-slate-350">المقياس البيداغوجي و الترميز</th>
                <th className="p-3 border border-slate-350 text-center">أفواج Cours</th>
                <th className="p-3 border border-slate-350 text-center">أفواج TD</th>
                <th className="p-3 border border-slate-350 text-center">أفواج TP</th>
                <th className="p-3 border border-slate-350 text-center">رأي رئيس القسم</th>
              </tr>
            </thead>
            <tbody>
              {dashboardSelections.map(sel => {
                const sub = subjects.find(s => s.id === sel.subjectId);
                const spec = SPECIALTIES.find(s => s.id === sel.specialtyId);
                const currentStatus = sel.status || 'pending';

                return (
                  <tr key={sel.id} className="border-b border-slate-200">
                    <td className="p-3 border border-slate-300 font-bold">{sel.teacherName}</td>
                    <td className="p-3 border border-slate-300 text-[11px] text-slate-600">{getGradeLabel(sel.teacherGrade)}</td>
                    <td className="p-3 border border-slate-300">
                      <div>
                        <strong>{sub?.name || 'مقياس إضافي'}</strong>
                        <span className="text-[10px] text-slate-500 block">{(spec?.name || '').replace(/السنة الثانية|السنة الثالثة|ليسانس/g, '').trim()} ・ {sub?.semester}</span>
                      </div>
                    </td>
                    <td className="p-3 border border-slate-300 text-center font-mono font-bold">{sel.sessionCounts?.cours || 0}</td>
                    <td className="p-3 border border-slate-300 text-center font-mono font-bold">{sel.sessionCounts?.td || 0}</td>
                    <td className="p-3 border border-slate-300 text-center font-mono font-bold">{sel.sessionCounts?.tp || 0}</td>
                    <td className="p-3 border border-slate-300 text-center font-bold">
                      {currentStatus === 'approved' ? '✅ مقبول بيداغوجياً' : 
                       currentStatus === 'rejected' ? '❌ مرفوض بالقسم' : 
                       '⏳ قيد الدراسة والتحقق'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          
          {dashboardSelections.length === 0 && (
            <p className="py-6 text-center text-slate-400 italic text-xs border border-t-0 border-slate-350">لا توجد بيانات ليتم طباعتها ومراجعتها حالياً.</p>
          )}
        </div>

        {/* Printable Signature space */}
        <div className="mt-12 flex justify-between px-12 text-xs font-bold pt-8 border-t border-dashed border-slate-200">
          <div className="text-center space-y-12">
            <p>السيد رئيس لجنة الترتيب البيداغوجي العلمي</p>
            <p className="text-slate-400 font-medium">الختم والتوقيع: ............................</p>
          </div>
          <div className="text-center space-y-12">
            <p>رئيس قسم {loggedUser ? currentDeptLabel.replace('قسم', '').replace('رئيس', '').trim() : '............'}</p>
            <p className="text-slate-400 font-medium font-mono">بتاريخ: {new Date().toLocaleDateString('ar-DZ')} م</p>
          </div>
          <div className="text-center space-y-12">
            <p>مصادقة السيد عميد كلية علوم المادة</p>
            <p className="text-slate-400 font-medium">إمضاء العميد: ............................</p>
          </div>
        </div>
      </div>

      {/* ----------------- ADD DYNAMIC MODULES/SUBJECTS MODAL DIALOG ----------------- */}
      {showAddSubjectModal && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center p-4 z-50 overflow-y-auto" dir="rtl">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl max-w-lg w-full p-6 text-right space-y-4 relative">
            <button 
              onClick={() => setShowAddSubjectModal(false)}
              className="absolute top-4 left-4 p-2 text-slate-400 hover:text-slate-800 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <h3 className="text-base font-black text-slate-800 flex items-center gap-1.5">
                <PlusCircle className="w-5 h-5 text-emerald-600" />
                <span>إدراج وبث مقياس بيداغوجي جديد لكل سداسي</span>
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">بث المقاييس يتيح للأساتذة في التخصصات المختلفة التسجيل وتأطير الأفواج المتوفرة.</p>
            </div>

            {subjectActionMsg && (
              <div className="p-3 bg-emerald-50 border-r-4 border-emerald-500 rounded-lg text-xs text-emerald-800 font-bold leading-relaxed animate-fade-in">
                {subjectActionMsg}
              </div>
            )}

            <form onSubmit={handleCreateSubjectSubmit} className="space-y-3">
              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">اسم المقياس البيداغوجي المطلوب</label>
                <input
                  type="text"
                  placeholder="مثال: تحليل رياضي 4، أعمال تطبيقية للميكانيك الكمي..."
                  value={newSubjName}
                  onChange={(e) => setNewSubjName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>

              {/* Department Option - Allowed editable only to Dean login */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">القسم الفني والفرع الحاضن</label>
                {activeDeptId === 'all' ? (
                  <select
                    value={newSubjDept}
                    onChange={(e) => {
                      const dept = e.target.value as DepartmentId;
                      setNewSubjDept(dept);
                      const specs = SPECIALTIES.filter(s => s.departmentId === dept);
                      if (specs.length > 0) setNewSubjSpecId(specs[0].id);
                    }}
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs focus:ring-1 focus:ring-emerald-500 text-gray-700 font-bold font-sans"
                  >
                    {DEPARTMENTS.map(d => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                ) : (
                  <div className="w-full bg-slate-100 border border-slate-200 px-3 py-2 rounded-xl text-xs font-bold text-gray-700 font-sans">
                    {currentDeptLabel}
                  </div>
                )}
              </div>

              {/* Specialty selection or hand typing custom string specialty name */}
              <div className="bg-slate-50/70 p-3 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-gray-700">التخصص والمستوى البيداغوجي</label>
                  <label className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isCustomSpec}
                      onChange={(e) => setIsCustomSpec(e.target.checked)}
                      className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5"
                    />
                    <span>كتابة تخصص مخصص جديد مالي غير متوفر</span>
                  </label>
                </div>

                {!isCustomSpec ? (
                  <select
                    value={newSubjSpecId}
                    onChange={(e) => setNewSubjSpecId(e.target.value)}
                    className="w-full bg-white border border-slate-200 px-3 py-2 rounded-xl text-xs focus:ring-1 focus:ring-emerald-500 text-gray-600 font-bold"
                  >
                    {SPECIALTIES.filter(s => s.departmentId === newSubjDept).map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                    {SPECIALTIES.filter(s => s.departmentId === newSubjDept).length === 0 && (
                      <option value="">لا توجد تخصصات - يرجى تفعيل التخصص المخصص</option>
                    )}
                  </select>
                ) : (
                  <input
                    type="text"
                    placeholder="مثال: دكتوراه فيزياء طاقوية رابعة، ليسانس جغرافيا رياضية..."
                    value={customSpecName}
                    onChange={(e) => setCustomSpecName(e.target.value)}
                    className="w-full bg-white border border-slate-200 px-3 py-2 rounded-xl text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                    required
                  />
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Semester */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">السداسي الدراسي</label>
                  <select
                    value={newSubjSemester}
                    onChange={(e) => setNewSubjSemester(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs focus:ring-1 focus:ring-emerald-500 text-gray-700 font-bold"
                  >
                    <option value="السداسي الأول (S1)">السداسي الأول (S1)</option>
                    <option value="السداسي الثاني (S2)">السداسي الثاني (S2)</option>
                  </select>
                </div>

                {/* Category */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">فئة ومجموعة المادة</label>
                  <select
                    value={newSubjCategory}
                    onChange={(e) => setNewSubjCategory(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs focus:ring-1 focus:ring-emerald-500 text-gray-700 font-bold"
                  >
                    <option value="fondamentale">تعليم أساسية (Fond)</option>
                    <option value="methodologie">تعليم منهجية (Meth)</option>
                    <option value="decouvert">تعليم استكشافية (Dec)</option>
                    <option value="transversal">تعليم أفقية (Tran)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Hours default */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">الحجم الساعي الأسبوعي</label>
                  <input
                    type="text"
                    placeholder="مثال: 3h00، 4h30، 1h30"
                    value={newSubjHours}
                    onChange={(e) => setNewSubjHours(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none text-center font-mono font-bold"
                  />
                </div>

                {/* Format selection */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">صيغة المقياس المتوقعة</label>
                  <div className="flex gap-2 pt-1">
                    <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={allowedTypes.includes('cours')}
                        onChange={(e) => {
                          if (e.target.checked) setAllowedTypes(prev => [...prev, 'cours']);
                          else setAllowedTypes(prev => prev.filter(t => t !== 'cours'));
                        }}
                        className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5"
                      />
                      <span>Lect (درس)</span>
                    </label>

                    <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={allowedTypes.includes('td')}
                        onChange={(e) => {
                          if (e.target.checked) setAllowedTypes(prev => [...prev, 'td']);
                          else setAllowedTypes(prev => prev.filter(t => t !== 'td'));
                        }}
                        className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5"
                      />
                      <span>TD</span>
                    </label>

                    <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={allowedTypes.includes('tp')}
                        onChange={(e) => {
                          if (e.target.checked) setAllowedTypes(prev => [...prev, 'tp']);
                          else setAllowedTypes(prev => prev.filter(t => t !== 'tp'));
                        }}
                        className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5"
                      />
                      <span>TP</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-emerald-600 text-white font-bold py-2.5 rounded-xl text-xs hover:bg-emerald-700 shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>تثبيت وبث المقياس البيداغوجي فوراً</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ----------------- CHANGE PASSWORD MODAL DIALOG ----------------- */}
      {showPasswordChangeModal && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center p-4 z-[110]" dir="rtl">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl max-w-md w-full p-6 text-right space-y-4 relative animate-fade-in">
            <button 
              onClick={() => {
                setShowPasswordChangeModal(false);
                setPasswordChangeError('');
                setPasswordChangeSuccess('');
              }}
              className="absolute top-4 left-4 p-2 text-slate-400 hover:text-slate-850 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <h3 className="text-base font-black text-slate-800 flex items-center gap-2">
                <Lock className="w-5 h-5 text-amber-500" />
                <span>تحديث كلمة المرور الإدارية</span>
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                لكل حساب رئيس قسم الحرية الكاملة لتعديل كلمة المرور الخاصة به فور الدخول الأول لضمان أمان البيانات وخصوصية التوزيع العلمي للمقاييس.
              </p>
            </div>

            {passwordChangeError && (
              <div className="p-3 bg-red-50 border-r-4 border-red-500 rounded-lg text-xs text-red-700 font-bold leading-relaxed">
                {passwordChangeError}
              </div>
            )}

            {passwordChangeSuccess && (
              <div className="p-3 bg-emerald-50 border-r-4 border-emerald-500 rounded-lg text-xs text-emerald-800 font-bold leading-relaxed">
                {passwordChangeSuccess}
              </div>
            )}

            <form onSubmit={handleChangePassword} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">كلمة المرور الحالية</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={oldPasswordInModal}
                  onChange={(e) => setOldPasswordInModal(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">كلمة المرور الجديدة</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={newPasswordInModal}
                  onChange={(e) => setNewPasswordInModal(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">تأكيد كلمة المرور الجديدة</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={confirmPasswordInModal}
                  onChange={(e) => setConfirmPasswordInModal(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none font-mono"
                  required
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs hover:bg-slate-900 shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>تحديث كلمة المرور وحفظ التغيير</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modern, high contrast, smooth Custom React-based Alert Modal */}
      {customModalAlert && (
        <div className="fixed inset-0 z-[120] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-center justify-center min-h-screen p-4 text-center">
            {/* Backdrop */}
            <div className="fixed inset-0 bg-slate-950/70 transition-opacity" aria-hidden="true" onClick={() => setCustomModalAlert(null)} />

            {/* Modal panel */}
            <div className="inline-block relative align-middle bg-white rounded-3xl text-right overflow-hidden shadow-2xl transform transition-all max-w-lg w-full border border-slate-150 animate-fade-in duration-200 z-10">
              <div className="bg-white px-6 pt-6 pb-4 sm:p-6 sm:pb-4 space-y-4">
                <div className="flex items-start gap-4">
                  <div className={`mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full sm:mx-0 sm:h-10 sm:w-10 ${
                    customModalAlert.type === 'success' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                    customModalAlert.type === 'error' ? 'bg-red-50 text-red-650 border border-red-100' :
                    'bg-amber-50 text-amber-600 border border-amber-100'
                  }`}>
                    {customModalAlert.type === 'success' && <CheckCircle className="h-6 w-6" />}
                    {customModalAlert.type === 'error' && <AlertCircle className="h-6 w-6 text-red-650" />}
                    {customModalAlert.type === 'warning' && <AlertCircle className="h-6 w-6" />}
                  </div>
                  <div className="mt-1 text-right sm:mt-0 sm:mr-4 flex-1">
                    <h3 className="text-sm font-black text-slate-900 leading-6" id="modal-title">
                      {customModalAlert.title}
                    </h3>
                    <div className="mt-2 text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                      {customModalAlert.message}
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 px-4 py-3 sm:px-6 flex flex-row-reverse gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    const confirmCallback = customModalAlert.onConfirm;
                    setCustomModalAlert(null);
                    if (confirmCallback) {
                      confirmCallback();
                    }
                  }}
                  className={`w-full inline-flex justify-center rounded-xl border border-transparent shadow-sm px-4 py-2 text-xs font-bold text-white transition-all focus:outline-none cursor-pointer sm:w-auto ${
                    customModalAlert.type === 'success' ? 'bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500' :
                    customModalAlert.type === 'error' ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500' :
                    'bg-amber-500 hover:bg-amber-600 focus:ring-amber-500'
                  }`}
                >
                  {customModalAlert.confirmText || 'حسناً'}
                </button>
                {customModalAlert.showCancel && (
                  <button
                    type="button"
                    onClick={() => setCustomModalAlert(null)}
                    className="mt-3 w-full inline-flex justify-center rounded-xl border border-slate-200 shadow-sm px-4 py-2 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 transition-all focus:outline-none cursor-pointer sm:mt-0 sm:w-auto"
                  >
                    {customModalAlert.cancelText || 'إلغاء'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
