/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TeacherSelection, Subject } from '../types';
import { DEPARTMENTS, SPECIALTIES, GRADES } from '../data';
import { Printer, X, Download, ShieldCheck, Mail, Calendar, FileText, AlertTriangle, ExternalLink } from 'lucide-react';
import UniversityLogo from './UniversityLogo';

interface PrintSlipProps {
  selection: TeacherSelection | null;
  onClose: () => void;
  subjects: Subject[];
  allSelections?: TeacherSelection[];
}

export default function PrintSlip({ selection, onClose, subjects, allSelections = [] }: PrintSlipProps) {
  const [isInIframe, setIsInIframe] = React.useState(false);

  React.useEffect(() => {
    // Detect if the app is currently running inside an iframe (like the AI Studio web-preview iframe)
    setIsInIframe(window.self !== window.top);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!selection) return null;

  const handlePrint = () => {
    if (isInIframe) {
      alert(
        '⚠️ تنبيه بخصوص الطباعة داخل إطار المعاينة الجانبي:\n\n' +
        'بسبب قيود الأمان لمتصفح الويب في بيئة المعاينة (IFrame)، قد يُمنع أو يعطل أمر الطباعة المباشر.\n\n' +
        'لضمان الطباعة بأعلى دقة وتنسيق:\n' +
        'يرجى الضغط على الزر البنفسجي لتنزيل مستند (HTML) المستقل وفتحه لتشغيل واجهة الطباعة الفورية بنجاح 100% وبدون أي مشاكل!'
      );
    }
    window.print();
  };

  const handleDownloadHTML = () => {
    const formattedDate = new Date().toLocaleDateString('ar-DZ');
    
    // Generate the rows of subjects
    const subjectRows = teacherSelections.map((sel, idx) => {
      const subjItem = subjects.find(s => s.id === sel.subjectId);
      const specItem = SPECIALTIES.find(s => s.id === sel.specialtyId);
      const sessionLabels = sel.sessionTypes.map(st => {
        const count = sel.sessionCounts?.[st] || 1;
        const arLabel = st === 'cours' ? 'محاضرة' : st === 'td' ? 'توجيهي' : 'تطبيقي';
        return `${arLabel} (عدد: ${count})`;
      }).join(' + ');

      return `
        <tr>
          <td style="text-align: center; font-family: monospace;">${idx + 1}</td>
          <td style="font-weight: bold; color: #0f172a;">${subjItem?.name || 'مقياس بيداغوجي'}</td>
          <td>${specItem?.name || 'عام / الكلية'}</td>
          <td style="text-align: center; font-weight: bold;">${sessionLabels}</td>
          <td style="text-align: center;">${subjItem?.semester || 'السداسي'}</td>
        </tr>
      `;
    }).join('');

    const htmlContent = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>استمارة الرغبات البيداغوجية - الأستاذ ${firstSel.teacherName}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap');
    
    body {
      font-family: 'Cairo', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      margin: 40px auto;
      max-width: 850px;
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
    
    .teacher-box {
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 30px;
      background-color: #f8fafc;
    }
    
    .teacher-box-title {
      font-size: 13px;
      font-weight: 700;
      margin-top: 0;
      margin-bottom: 15px;
      color: #0f172a;
      border-bottom: 1px dashed #cbd5e1;
      padding-bottom: 8px;
    }
    
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px 24px;
      font-size: 12px;
    }
    
    .grid-item {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid #f1f5f9;
      padding-bottom: 6px;
    }
    
    .grid-item span {
      color: #475569;
    }
    
    .grid-item strong {
      color: #020617;
    }
    
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 15px;
      margin-bottom: 30px;
      font-size: 12px;
    }
    
    th, td {
      border: 1px solid #cbd5e1;
      padding: 10px 12px;
      text-align: right;
    }
    
    th {
      background-color: #f1f5f9;
      color: #1e293b;
      font-weight: 700;
      width: auto;
    }
    
    td.center, th.center {
      text-align: center;
    }
    
    td.font-bold {
      font-weight: 700;
    }
    
    .notes-box {
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      padding: 15px;
      margin-bottom: 30px;
    }
    
    .notes-box h4 {
      font-size: 11px;
      font-weight: 700;
      margin-top: 0;
      margin-bottom: 8px;
      color: #334155;
    }
    
    .notes-box p {
      font-size: 12px;
      margin: 0;
      color: #475569;
      font-style: italic;
      border-right: 3px solid #64748b;
      padding-right: 10px;
    }
    
    .stamps-box {
      background-color: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 15px;
      margin-bottom: 40px;
      font-size: 11px;
      color: #475569;
      line-height: 1.6;
    }
    
    .stamps-box strong {
      color: #0f172a;
      display: block;
      margin-bottom: 4px;
    }
    
    .signatures {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
      text-align: center;
      margin-top: 40px;
      margin-bottom: 40px;
      font-size: 12px;
    }
    
    .signature-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 50px;
    }
    
    .signature-line {
      width: 150px;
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
      margin-top: 40px;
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

  <button class="no-print-btn" onclick="window.print()">🖨️ اضغط هنا لتشغيل آلة الطباعة الفورية</button>

  <div class="banner">
    <h1>الجمهورية الجزائرية الديمقراطية الشعبية</h1>
    <h2>وزارة التعليم العالي والبحث العلمي</h2>
    <div class="header-info">
      <div>
        <p>جامعة قاصدي مرباح ورقلة</p>
        <p>كلية الرياضيات وعلوم المادة</p>
        <p>الأمانة البيداغوجية لمصلحة التدريس</p>
      </div>
      <div>
        <p>تاريخ الاستخراج: ${formattedDate}</p>
        <p>الموسم الجامعي: 2026/2027</p>
      </div>
    </div>
  </div>

  <div class="form-title">
    <span>موسم جامعي بيداغوجي استثنائي</span>
    <h3>بطاقة رغبات بيداغوجية لتدريس المقاييس</h3>
    <p>الموسم الجامعي المستهدف للبرمجة: 2026/2027</p>
  </div>

  <div class="teacher-box">
    <div class="teacher-box-title">ثبوت الهوية والصفة والأقدمية للتدريس:</div>
    <div class="grid">
      <div class="grid-item">
        <span>اسم ولقب الأستاذ:</span>
        <strong>${firstSel.teacherName}</strong>
      </div>
      <div class="grid-item">
        <span>الرتبة العلمية:</span>
        <strong>${getGradeFullLabel(firstSel.teacherGrade)}</strong>
      </div>
      <div class="grid-item">
        <span>القسم المستقر:</span>
        <strong>${getDeptName(firstSel.departmentId)}</strong>
      </div>
      <div class="grid-item">
        <span>البريد الإلكتروني:</span>
        <strong>${firstSel.teacherEmail}</strong>
      </div>
      ${firstSel.teacherPhone ? `
      <div class="grid-item">
        <span>رقم الهاتف للتواصل:</span>
        <strong>${firstSel.teacherPhone}</strong>
      </div>` : ''}
    </div>
  </div>

  <h3 style="font-size: 12px; margin-bottom: 10px;">بيان جميع المواد والمقاييس المستهدف تدريسها بالبطاقة:</h3>
  <table>
    <thead>
      <tr>
        <th class="center" style="width: 40px;">#</th>
        <th>المقياس المطلوب بيداغوجياً</th>
        <th>السنة / التخصص الدراسي للطلبة</th>
        <th class="center">نوع الحصة المطلوب فرزها</th>
        <th class="center" style="width: 80px;">السداسي</th>
      </tr>
    </thead>
    <tbody>
      ${subjectRows}
    </tbody>
  </table>

  ${firstSel.notes ? `
  <div class="notes-box">
    <h4>ملاحظات وشروط بيداغوجية إضافية مصاحبة:</h4>
    <p>&rdquo; ${firstSel.notes} &ldquo;</p>
  </div>` : ''}

  <div class="stamps-box">
    <strong>التحقق من صحة الإمضاء بـ معايير الكلية:</strong>
    تم استيفاء هذه البطاقة إلكترونياً وتسجيلها في قواعد بيانات منصة جامعة ورقلة كلية الرياضيات وعلوم المادة تحت مراجع التدقيق البيداغوجي لرسم خطة التدريس وتوزيع الشواغر بالتكامل.
  </div>

  <div class="signatures">
    <div class="signature-box">
      <span class="signature-title">توقيع وإمضاء الأستاذ المعني</span>
      <div class="signature-line"></div>
      <span class="signature-sub">التوقيع وعبارة قرئ وصودق عليه</span>
    </div>
    <div class="signature-box">
      <span class="signature-title">مصلحة التدريس / رئيس القسم العلمي</span>
      <div class="signature-line"></div>
      <span class="signature-sub">توقيع وطلب السجل القانوني</span>
    </div>
  </div>

  <div class="footer">
    <p>ورقة مطبوعة تلقائياً من المنصة البيداغوجية لمشروع كليات وعمادات جامعة قاصدي مرباح ورقلة - الجزائر</p>
    <p>تاريخ توليد الملف للدقة: ${new Date().toLocaleDateString('ar-DZ')} - ${new Date().toLocaleTimeString('ar-DZ')}</p>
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

    // Create blob and trigger browser download file action safely
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `استمارة_رغبات_الأستاذ_${firstSel.teacherName.replace(/\s+/g, '_')}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getDeptName = (id: string) => {
    return DEPARTMENTS.find(d => d.id === id)?.name || id;
  };

  const getGradeFullLabel = (value: string) => {
    return GRADES.find(g => g.value === value)?.label || value;
  };

  // Find all selections made by this specific teacher to show their complete pedagogical load
  const teacherSelections = React.useMemo(() => {
    if (!selection) return [];
    
    // Filter all selections that have the same teacherEmail or teacherName
    const matched = allSelections.filter(sel => 
      (sel.teacherEmail && sel.teacherEmail === selection.teacherEmail) || 
      (sel.teacherName === selection.teacherName)
    );

    // If for some reason none matched, fallback to the single selection item
    if (matched.length === 0) {
      return [selection];
    }
    return matched;
  }, [selection, allSelections]);

  const firstSel = teacherSelections[0] || selection;

  return (
    <div className="fixed inset-0 z-[150] overflow-y-auto" dir="rtl">
      {/* Backdrop: clicking here closes the printable window immediately */}
      <div 
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-xs transition-opacity cursor-pointer" 
        onClick={onClose}
        title="انقر هنا في أي مكان بالخارج للخروج الفوري والعودة"
      />

      <div className="flex min-h-screen items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="relative bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8 printing-wrap animate-fade-in z-10">
          
          {/* Modal Controls Toolbar (Hidden in printing mode via css or @media printing) */}
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center print:hidden">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600 animate-pulse" />
              <div className="flex flex-col text-right">
                <span className="text-xs font-bold text-slate-800">استوديو طباعة وثيقة الرغبات البيداغوجية</span>
                <span className="text-[10px] text-slate-500">لأستاذ الكيمياء أو التخصص المعني</span>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={handleDownloadHTML}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                title="تثبيت البطاقة وتنزيلها كملف HTML مستقل لفتحه والطباعة مباشرة بدون قيود"
              >
                <Download className="w-4 h-4" />
                <span>تحميل وثيقة الطباعة البديلة (HTML) ⬇️</span>
              </button>

              <button
                onClick={handlePrint}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>إطلاق أمر الطباعة (Print)</span>
              </button>
              
              <button
                onClick={onClose}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 font-bold text-xs px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                title="إغلاق المعاينة والرجوع"
              >
                <X className="w-4 h-4 text-slate-600" />
                <span>إغلاق (X)</span>
              </button>
            </div>
          </div>

          {/* Iframe warning banner to prevent silent blocks of print */}
          {isInIframe && (
            <div className="bg-amber-50/90 border-b border-amber-200/60 p-4 flex gap-3 items-start text-xs print:hidden">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 animate-pulse mt-0.5" />
              <div className="space-y-1.5 text-amber-800 text-right leading-relaxed">
                <p className="font-bold">⚠️ تنبيه بخصوص الطباعة الفورية من إطار المعاينة الجانبي</p>
                <p>
                  بما أنك تتصفح المنصة من خلال إطار المعاينة المؤطر (iFrame)، فإن متصفح الإنترنت يمنع تلقائياً أو يتجاهل أمر تشغيل آلة الطباعة لحماية خصوصيتك البرمجية.
                </p>
                <div className="flex flex-col gap-1 text-[11px] text-amber-950 font-semibold mt-1">
                  <p>💡 للطباعة المباشرة والمنسقة بنسبة 100%:</p>
                  <p>1. يرجى الضغط على زر <strong className="text-blue-700">فتح في نافذة مستقلة جديدة (Open in New Tab)</strong> المتاح في أعلى المتصفح، أو الضغط على رابط التطبيق المباشر بالسطر التالي.</p>
                  <p className="font-mono bg-amber-100/50 p-1.5 rounded text-[10px] select-all break-all text-slate-800">
                    https://ais-pre-hsngw65xapjhsiuiq5azpt-322811839802.europe-west2.run.app
                  </p>
                  <p>2. بمجرد فتح المنصة في نافذتها الكاملة، ستعمل ميزة طباعة الاستمارة على الفور وبأعلى تنسيق بمجرد النقر عليها!</p>
                </div>
              </div>
            </div>
          )}

          {/* PRINTABLE SLIP CANVAS */}
          <div className="p-8 sm:p-12 print:p-0 bg-white" id="printable-area">
            
            {/* Official Banners Header */}
            <div className="text-center space-y-1.5 font-sans border-b-2 border-slate-900 pb-6 mb-6">
              <h4 className="text-[11px] sm:text-xs font-bold text-gray-800 tracking-wide">الجمهورية الجزائرية الديمقراطية الشعبية</h4>
              <h4 className="text-[11px] sm:text-xs font-bold text-gray-800 tracking-wide">وزارة التعليم العالي والبحث العلمي</h4>
              <div className="w-12 h-0.5 bg-slate-300 mx-auto my-1" />
              
              <div className="flex justify-between items-center flex-col sm:flex-row gap-2 mt-4 text-[11px] sm:text-xs font-medium text-gray-700">
                <div className="text-right">
                  <p>جامعة قاصدي مرباح ورقلة</p>
                  <p>كلية الرياضيات وعلوم المادة</p>
                  <p>الأمانة البيداغوجية لمصلحة التدريس</p>
                </div>
                <UniversityLogo className="w-14 h-14" />
              </div>
            </div>

            {/* Form Main Title */}
            <div className="text-center space-y-2 mb-8">
              <span className="bg-slate-100 text-slate-800 text-[10px] font-bold px-3 py-1 rounded-full inline-block border border-slate-200 uppercase tracking-widest print:border-none">
                موسم جامعي بيداغوجي استثنائي
              </span>
              <h2 className="text-lg sm:text-2xl font-black text-gray-900 font-sans tracking-tight">
                بطاقة رغبات بيداغوجية لتدريس المقاييس
              </h2>
              <p className="text-xs text-slate-500 font-mono">
                الموسم الجامعي المستهدف للبرمجة: <strong className="text-slate-800">{firstSel.academicYear}</strong>
              </p>
            </div>

            {/* Teacher Credentials Section Block */}
            <div className="border border-slate-350 rounded-2xl p-6 mb-8 space-y-4 bg-slate-50/50">
              <h3 className="text-xs font-bold text-slate-800 border-b border-dashed border-slate-300 pb-2">ثبوت الهوية والصفة والأقدمية:</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-xs text-gray-800">
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-gray-550">اسم ولقب الأستاذ:</span>
                  <strong className="text-slate-900 font-sans">{firstSel.teacherName}</strong>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-gray-550">الرتبة العلمية:</span>
                  <strong className="text-slate-900">{getGradeFullLabel(firstSel.teacherGrade)}</strong>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-gray-550">القسم المستقر:</span>
                  <strong className="text-slate-900">{getDeptName(firstSel.departmentId)}</strong>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-gray-550">البريد الإلكتروني:</span>
                  <strong className="text-slate-950 font-mono text-[11px] align-middle">{firstSel.teacherEmail}</strong>
                </div>
                {firstSel.teacherPhone && (
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <span className="text-gray-550">رقم الهاتف للتواصل:</span>
                    <strong className="text-slate-950 font-mono text-[11px] align-middle">{firstSel.teacherPhone}</strong>
                  </div>
                )}
              </div>
            </div>

            {/* Requested Items Table section */}
            <div className="space-y-3 mb-8">
              <h3 className="text-xs font-bold text-gray-800">بيان جميع المواد والمقاييس المستهدفة للتدريس المسجلة بالبطاقة للقسم المعني:</h3>
              
              <div className="border border-slate-300 rounded-xl overflow-hidden shadow-xs">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="bg-slate-100 text-gray-800 font-bold border-b border-slate-300">
                      <th className="p-3 text-center border-l border-slate-300 w-12">#</th>
                      <th className="p-3 border-l border-slate-300">المقياس المطلوب بيداغوجياً</th>
                      <th className="p-3 border-l border-slate-300">السنة / التخصص الدراسي للطلبة</th>
                      <th className="p-3 border-l border-slate-300 text-center">نوع الحصة المطلوب فرزها</th>
                      <th className="p-3 text-center">السداسي</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teacherSelections.map((sel, idx) => {
                      const subjItem = subjects.find(s => s.id === sel.subjectId);
                      const specItem = SPECIALTIES.find(s => s.id === sel.specialtyId);
                      return (
                        <tr key={sel.id || idx} className="border-b border-slate-200">
                          <td className="p-3 text-center font-mono border-l border-slate-300">{idx + 1}</td>
                          <td className="p-3 font-bold text-gray-950 border-l border-slate-300">{subjItem?.name || 'مقياس بيداغوجي'}</td>
                          <td className="p-3 text-slate-700 border-l border-slate-300">{specItem?.name || 'عام / الكلية'}</td>
                          <td className="p-3 font-bold text-center border-l border-slate-300">
                            <div className="flex gap-1 justify-center">
                              {sel.sessionTypes.map(st => (
                                <span key={st} className="bg-slate-100 border border-slate-300 px-1.5 py-0.5 rounded text-[9px] text-slate-800 uppercase">
                                  {st}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="p-3 text-center text-slate-700 font-medium">{subjItem?.semester || 'السداسي'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Custom Notes Section (if any is provided) */}
            {firstSel.notes && (
              <div className="border border-slate-300 rounded-xl p-4 mb-8 space-y-2">
                <h4 className="text-[11px] font-bold text-slate-800">ملاحظات وشروط بيداغوجية إضافية مصاحبة:</h4>
                <p className="text-xs text-slate-650 leading-relaxed italic pr-2 border-r-2 border-slate-300 font-sans">
                  &rdquo; {firstSel.notes} &ldquo;
                </p>
              </div>
            )}

            {/* Validation & Verification stamps */}
            <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-start gap-2.5 mb-10 text-[10px] sm:text-xs text-slate-600">
              <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5 print:hidden" />
              <div className="space-y-0.5">
                <p className="font-bold text-slate-800">التحقق من صحة الإمضاء بـ معايير الكلية:</p>
                <p className="leading-relaxed">
                  تم استيفاء هذه البطاقة إلكترونياً وتسجيلها في قواعد بيانات منصة جامعة ورقلة كلية الرياضيات وعلوم المادة تحت مراجع التدقيق البيداغوجي لرسم خطة التدريس وتوزيع الشواغر بالتكامل.
                </p>
              </div>
            </div>

            {/* Bottom signatures lines */}
            <div className="grid grid-cols-2 gap-12 text-xs pt-4 font-sans text-center">
              
              {/* Left signature */}
              <div className="space-y-12">
                <p className="font-bold text-gray-700">توقيع وإمضاء الأستاذ المعني</p>
                <div className="h-0.5 w-32 border-b border-dashed border-gray-400 mx-auto" />
                <p className="text-[10px] text-gray-400">التوقيع وعبارة ومقروء</p>
              </div>

              {/* Right signature */}
              <div className="space-y-12">
                <p className="font-bold text-gray-700">مصلحة التدريس / رئيس القسم العلمي</p>
                <div className="h-0.5 w-32 border-b border-dashed border-gray-400 mx-auto" />
                <p className="text-[10px] text-gray-400">توقيع وطلب السجل القانوني</p>
              </div>

            </div>

            {/* Print Info Footer */}
            <div className="text-center text-[10px] text-slate-400 border-t border-slate-100 pt-6 mt-12 print:mt-16">
              <p>ورقة مطبوعة تلقائياً من المنصة البيداغوجية لمشروع كليات وعمادات جامعة قاصدي مرباح ورقلة - الجزائر</p>
              <p className="mt-0.5">تاريخ استخراج الوثيقة: {new Date().toLocaleDateString('ar-DZ')}</p>
            </div>

          </div>

          {/* Bottom Control buttons footer prevents locks */}
          <div className="bg-slate-50 px-6 py-4.5 border-t border-slate-150 flex flex-col sm:flex-row justify-between items-center gap-3 print:hidden">
            <p className="text-[10px] text-slate-500 font-bold">بنية منسقة بالكامل - عدد الرغبات المطبوعة: {teacherSelections.length} مقاييس</p>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={handleDownloadHTML}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>تنزيل نسخة بصرية بديلة للطباعة (HTML)</span>
              </button>
              <button
                onClick={handlePrint}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>إطلاق الطباعة المباشرة الآن</span>
              </button>
              <button
                onClick={onClose}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <X className="w-4 h-4 text-slate-600" />
                <span>إغلاق وحفظ العودة</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
