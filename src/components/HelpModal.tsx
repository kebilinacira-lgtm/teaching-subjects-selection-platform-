/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, HelpCircle, BookOpen, AlertTriangle, CheckCircle, Info } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HelpModal({ isOpen, onClose }: HelpModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        
        {/* Background Overlay */}
        <div 
          className="fixed inset-0 bg-slate-900/60 transition-opacity backdrop-blur-xs" 
          aria-hidden="true"
          onClick={onClose}
        />

        {/* Modal panel element centering trick */}
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        {/* Modal content layout */}
        <div 
          className="inline-block align-bottom bg-white rounded-3xl text-right overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-xl sm:w-full border border-slate-100"
          dir="rtl"
        >
          {/* Header */}
          <div className="bg-gradient-to-l from-emerald-800 to-green-950 px-6 py-5 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-bold tracking-wider" id="modal-title">دليل استخدام منصة رغبات أساتذة الكلية البيداغوجية</h3>
            </div>
            <button 
              onClick={onClose}
              className="text-white/80 hover:text-white transition-opacity p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="px-6 py-6 space-y-6">
            
            {/* Brief introductory text */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-emerald-600" />
                <span>حول المنصة:</span>
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                صممت هذه البوابة الرقمية لتسهيل وتنظيم عملية اختيار المواد والحصص المقترحة من طرف المنسقين وأساتذة الكلية بأقسامها الثلاثة 
                (الرياضيات، الفيزياء، الكيمياء) وعناصر فضاء شعبة الجذع المشترك لعلوم المادة، مما يتيح التخطيط المحكم للموسم المقبل وتفادي تداخل الجداول.
              </p>
            </div>

            {/* Instruction Lists */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-blue-600" />
                <span>طريقة تقديم الرغبات:</span>
              </h4>
              <ul className="text-xs text-slate-600 space-y-2.5 list-disc list-inside bg-slate-50 p-4 rounded-xl border border-slate-105 font-sans">
                <li>
                  <strong className="text-emerald-800">تأكيد الهوية:</strong> قم بزيارة واجهة تقديم الرغبات ثم اختر اسمك من القائمة الرسمية المعتمدة وتأكد من البريد الإلكتروني.
                </li>
                <li>
                  <strong className="text-emerald-800">ترشيح المواد:</strong> أضف الرغبات بالتتابع (من 1 إلى 3 مقاييس تود تدريسها) وحدد السداسي المناسب.
                </li>
                <li>
                  <strong className="text-emerald-800">صيغ التدريس:</strong> حدد بوضوح إذا ما كنت ترغب في إلقاء محاضرات (Cours) أو الإشراف على أعمال توجيهية (TD) أو أعمال تطبيقية (TP).
                </li>
                <li>
                  <strong className="text-emerald-800">تثبيت النموذج:</strong> بعد الانتهاء، اضغط على زر التثبيت ليضاف اختيارك مباشرة إلى سجل الكلية.
                </li>
              </ul>
            </div>

            {/* Constraints Checklist */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span>الضوابط البيداغوجية للأقسام:</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-2.5 bg-amber-50/50 p-4 rounded-xl border border-amber-100/50 font-sans">
                <p>・ <strong className="text-amber-900">قسم الرياضيات:</strong> يجب اختيار مادة أفقية (Transversale) واحدة على الأقل في الرغبة الأولى، ويشترط تغطية مادة أفقية واحدة لكل من السداسي الأول والثاني.</p>
                <p>・ <strong className="text-amber-900">قسم الكيمياء:</strong> يجب اختيار مادة أساسية (Fondamentale) واحدة على الأقل لكلٍ من السداسي الأول (S1) والسداسي الثاني (S2). بعد استيفاء هذا التوزع، تفتح بقية الفئات للاختيار بحرية تامة.</p>
                <p>・ <strong className="text-amber-900">الأقسام الأخرى والكليّة:</strong> يشترط أن تكون الرغبة الأولى المضافة هي مادة أساسية (Fondamentale) لضمان تغطية المقاييس الأساسية الحيوية.</p>
                <p>・ يسمح بتعديل الرغبات أو حذفها من قائمة السجل البيداغوجي طالما لم يتم اعتمادها وقبولها رسمياً من طرف رئيس قسمك.</p>
                <p>・ بعد مراجعة رئيس القسم واعتمادها، سيظهر لك مؤشر الحالة <span className="text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded-md">مقبولة</span> في المقاييس المتفق عليها.</p>
                <p>・ يتاح لك طباعة استمارة الالتزام والتحكيم الفورية للرغبة في أي وقت لاستخدامها في المعاملات الإدارية الورقية.</p>
              </div>
            </div>

          </div>

          {/* Footer Action */}
          <div className="bg-slate-50 px-6 py-4 flex justify-end gap-2 border-t border-slate-100">
            <button
              onClick={onClose}
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer"
            >
              فهمت، حسناً
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
