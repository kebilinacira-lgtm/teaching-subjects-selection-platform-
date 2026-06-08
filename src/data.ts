/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Department, Specialty, Subject, TeacherSelection, GradeOption } from './types';

export const DEPARTMENTS: Department[] = [
  {
    id: 'common_core',
    name: 'جذع مشترك علوم المادة',
    nameEn: 'Common Core of Matter Sciences',
    color: 'from-amber-500 to-orange-600',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900',
    icon: 'Layers'
  },
  {
    id: 'chemistry',
    name: 'قسم الكيمياء',
    nameEn: 'Department of Chemistry',
    color: 'from-rose-500 to-pink-600',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900',
    icon: 'FlaskConical'
  },
  {
    id: 'math',
    name: 'قسم الرياضيات',
    nameEn: 'Department of Mathematics',
    color: 'from-blue-500 to-indigo-600',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900',
    icon: 'Binary'
  },
  {
    id: 'physics',
    name: 'قسم الفيزياء',
    nameEn: 'Department of Physics',
    color: 'from-emerald-500 to-teal-600',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900',
    icon: 'Atom'
  }
];

export const GRADES: GradeOption[] = [
  // فئات الأستاذ المرسم والتعليم العالي
  { value: 'prof', label: 'أستاذ التعليم العالي (Prof)' },
  { value: 'mca', label: 'أستاذ محاضر أ (MCA)' },
  { value: 'mcb', label: 'أستاذ محاضر ب (MCB)' },
  { value: 'maa', label: 'أستاذ مساعد أ (MAA)' },
  { value: 'mab', label: 'أستاذ مساعد ب (MAB)' },
  // فئات الأساتذة المتعاقدين والمؤقتين (خارج الكلية / استعانة بيداغوجية)
  { value: 'doctor_ext', label: 'حامل دكتوراه غير مرسم (PhD Holder - متعاقد)' },
  { value: 'doctorant', label: 'طالب دكتوراه (Doctorant - مؤقت)' },
  { value: 'magister', label: 'حامل شهادة ماجستير (Magister - متعاقد)' },
  { value: 'master_ext', label: 'حامل شهادة ماستر (Master - مؤقت)' },
  { value: 'engineer', label: 'مهندس دولة (Ingénieur d\'État - مؤقت)' }
];

export const SPECIALTIES: Specialty[] = [
  // Common Core
  { id: 'cc_l1', name: 'جذع مشترك علوم المادة - السنة الأولى (L1)', departmentId: 'common_core', level: 'جذع مشترك' },
  
  // Chemistry Department
  { id: 'chem_l2', name: 'ليسانس كيمياء - السنة الثانية (L2)', departmentId: 'chemistry', level: 'ليسانس' },
  { id: 'chem_l3_anal', name: 'ليسانس كيمياء تحليلية - السنة الثالثة (L3)', departmentId: 'chemistry', level: 'ليسانس' },
  { id: 'chem_l3_fond', name: 'ليسانس كيمياء أساسية - السنة الثالثة (L3)', departmentId: 'chemistry', level: 'ليسانس' },
  { id: 'chem_m_nat', name: 'ماستر كيمياء المواد الطبيعية (CSN)', departmentId: 'chemistry', level: 'ماستر' },
  { id: 'chem_m_anal', name: 'ماستر كيمياء تحليلية', departmentId: 'chemistry', level: 'ماستر' },
  { id: 'chem_m_env', name: 'ماستر كيمياء البيئة والمياه', departmentId: 'chemistry', level: 'ماستر' },
  { id: 'chem_m_mat', name: 'ماستر كيمياء المواد', departmentId: 'chemistry', level: 'ماستر' },
  { id: 'chem_m_org', name: 'ماستر كيمياء عضوية', departmentId: 'chemistry', level: 'ماستر' },
  { id: 'chem_m_pharm', name: 'ماستر كيمياء صيدلانية', departmentId: 'chemistry', level: 'ماستر' },

  // Math Department
  { id: 'math_l1', name: 'ليسانس رياضيات - السنة الأولى (L1)', departmentId: 'math', level: 'ليسانس' },
  { id: 'math_l2', name: 'ليسانس رياضيات - السنة الثانية (L2)', departmentId: 'math', level: 'ليسانس' },
  { id: 'math_l3', name: 'ليسانس رياضيات عامة - السنة الثالثة (L3)', departmentId: 'math', level: 'ليسانس' },
  { id: 'math_amaids_l1', name: 'ليسانس ذكاء اصطناعي وعلوم المعطيات (L1 AMAIDS)', departmentId: 'math', level: 'ليسانس' },
  { id: 'math_amaids_l2', name: 'ليسانس ذكاء اصطناعي وعلوم المعطيات (L2 AMAIDS)', departmentId: 'math', level: 'ليسانس' },
  { id: 'math_m1_man', name: 'ماستر 1 تحليل رياضي ونمذجة (M1 MAN)', departmentId: 'math', level: 'ماستر' },
  { id: 'math_m2_man', name: 'ماستر 2 تحليل رياضي ونمذجة (M2 MAN)', departmentId: 'math', level: 'ماستر' },
  { id: 'math_m1_prob_stat', name: 'ماستر 1 احتمالات وإحصاء (M1 Proba-stat)', departmentId: 'math', level: 'ماستر' },
  { id: 'math_m2_prob_stat', name: 'ماستر 2 احتمالات وإحصاء (M2 Proba-stat)', departmentId: 'math', level: 'ماستر' },

  // Physics Department
  { id: 'phys_l2', name: 'ليسانس فيزياء - السنة الثانية (L2)', departmentId: 'physics', level: 'ليسانس' },
  { id: 'phys_l3_fond', name: 'ليسانس فيزياء أساسية - السنة الثالثة (L3)', departmentId: 'physics', level: 'ليسانس' },
  { id: 'phys_l3_energ', name: 'ليسانس فيزياء طاقوية - السنة الثالثة (L3)', departmentId: 'physics', level: 'ليسانس' },
  { id: 'phys_m1_mat', name: 'ماستر 1 فيزياء المواد (Physique des Matériaux)', departmentId: 'physics', level: 'ماستر' },
  { id: 'phys_m2_mat', name: 'ماستر 2 فيزياء المواد (Physique des Matériaux)', departmentId: 'physics', level: 'ماستر' },
  { id: 'phys_m1_med', name: 'ماستر 1 فيزياء طبية (Physique Médicale)', departmentId: 'physics', level: 'ماستر' },
  { id: 'phys_m2_med', name: 'ماستر 2 فيزياء طبية (Physique Médicale)', departmentId: 'physics', level: 'ماستر' },
  { id: 'phys_m1_energ', name: 'ماستر 1 فيزياء طاقوية (Physique Énergétique)', departmentId: 'physics', level: 'ماستر' },
  { id: 'phys_m2_energ', name: 'ماستر 2 فيزياء طاقوية (Physique Énergétique)', departmentId: 'physics', level: 'ماستر' },
  { id: 'phys_m1_photo', name: 'ماستر 1 فيزياء كهروضوئية (Physique Photovoltaïque)', departmentId: 'physics', level: 'ماستر' },
  { id: 'phys_m2_photo', name: 'ماستر 2 فيزياء كهروضوئية (Physique Photovoltaïque)', departmentId: 'physics', level: 'ماستر' },
  { id: 'phys_m1_met', name: 'ماستر 1 أرصاد جوية (Physique Météorologique)', departmentId: 'physics', level: 'ماستر' },
  { id: 'phys_m2_met', name: 'ماستر 2 أرصاد جوية (Physique Météorologique)', departmentId: 'physics', level: 'ماستر' },
  { id: 'phys_m1_theo', name: 'ماستر 1 فيزياء نظرية (Physique Théorique)', departmentId: 'physics', level: 'ماستر' },
  { id: 'phys_m2_theo', name: 'ماستر 2 فيزياء نظرية (Physique Théorique)', departmentId: 'physics', level: 'ماستر' }
];

export const SUBJECTS: Subject[] = [
  // ==================== Common Core ( علوم المادة ) ====================
  { id: 'sub_cc_phys1', name: 'فيزياء 1 (ميكانيك النقطة المادية)', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_cc_chem1', name: 'كيمياء 1 (بنية المادة وتاريخ الذرة)', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_cc_math1', name: 'رياضيات 1 (تحليل وجبر ميسر)', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_cc_info1', name: 'إعلام آلي وانترنت 1', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_cc_tech', name: 'منهجية العمل العلمي والتقني', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  { id: 'sub_cc_lang1', name: 'مصطلحات فرنسية وإنكليزية علمية', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  
  { id: 'sub_cc_phys2', name: 'فيزياء 2 (كهرباء ومغناطيسية ساكنة)', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_cc_chem2', name: 'كيمياء 2 (ثرموديناميك كيميائي حراري)', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_cc_math2', name: 'رياضيات 2 (تكاملات ومعادلات تفاضلية)', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_cc_tp_phys', name: 'أعمال تطبيقية في الفيزياء العامة', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_cc_tp_chem', name: 'أعمال تطبيقية في الكيمياء العامة', specialtyId: 'cc_l1', departmentId: 'common_core', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },

  // ==================== Chemistry Department ====================
  // Licence Year 2 (L2) - S1 & S2
  { id: 'sub_chem_l2_min', name: 'Chimie Minérale (كيمياء معدنية ولاعضوية بنيوية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l2_org1', name: 'Chimie Organique 1 (كيمياء عضوية 1 وآليات التفاعل)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_chem_l2_vib', name: 'Vibrations, Ondes et Optiques (الاهتزازات والامواج والبصريات)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l2_math', name: 'Mathematique appliqué (رياضيات تطبيقية لنظم المادة)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l2_tp_min', name: 'TP Chimie Minérale (أعمال تطبيقية كيمياء معدنية لا عضوية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l2_tp_org1', name: 'TP Chimie Organique 1 (أعمال تطبيقية كيمياء عضوية 1)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l2_num', name: 'Méthodes Numériques (طرق عددية حاسوبية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_l2_prog', name: 'Programmation scientifique (البرمجة العلمية والتقنية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l2_tech1', name: 'Techniques d’Analyse Physico-Chimique I (تقنيات التحليل الفيزيوكيميائي 1)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },

  { id: 'sub_chem_l2_org2', name: 'Chimie organique 2 (كيمياء عضوية مكملة 2)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l2_thermo', name: 'Thermodynamique et cinetique (ثرموديناميك وحركية كيميائية متناسقة)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_chem_l2_anal', name: 'Chimie analytique (كيمياء تحليلية ومعايرة نوعية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l2_quant', name: 'Chimie quantique (مبادئ كيمياء الكم المدارية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l2_tp_anal', name: 'TP Chimie analytique (أعمال تطبيقية كيمياء تحليلية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l2_tp_thermo', name: 'TP thermodynamique et cinetique chimique (أعمال تطبيقية ثرموديناميك وحركية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l2_inorg', name: 'Chimie inorganique (كيمياء غير عضوية متكاملة)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_l2_poo1', name: 'Programmation Orientée Objet 1 (البرمجة شيئية التوجه للمادة)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_l2_tech2', name: 'Technique d’analyse physico chimique II (تقنيات التحليل الفيزيوكيميائي 2)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_l2_env', name: 'Chimie de l’environement (كيمياء البيئة والنظم المائية)', specialtyId: 'chem_l2', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // Licence Year 3 - Analytical Chemistry (L3 Anal)
  { id: 'sub_chem_l3a_org3', name: 'Chimie Organique III (كيمياء عضوية 3)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3a_sol', name: 'Thermodynamique des Solutions (ثرموديناميك المحاليل المائية واللامائية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3a_spect', name: 'Spectroscopie Moléculaire (مطيافية جزيئية بنيوية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3a_anal2', name: 'Chimie Analytique II (كيمياء تحليلية متقدمة 2)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_l3a_tp_synth', name: 'TP Synthèse Organique (أعمال تطبيقية اصطناع المواد العضوية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3a_tp_mod', name: 'TP Modélisation Moléculaire (أعمال تطبيقية نمذجة جزيئية حاسوبية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3a_mat', name: 'Chimie des Matériaux (كيمياء المواد وتوصيفها تكنولوجياً)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },

  { id: 'sub_chem_l3a_cryst', name: 'Cristallographie (علم البلورات البنيوية والأشعة السينية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3a_surf', name: 'Chimie des surfaces (كيمياء السطوح والبينيات التحفيزية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3a_quant2', name: 'Chimie quantique II (كيمياء الكم المتقدمة والمدارات الحرة 2)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3a_electro', name: 'Electrochimie (كيمياء كهربائية وتفاعلات الأكسدة والإرجاع)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_l3a_tp_elec', name: 'TP electrochimie (أعمال تطبيقية كيمياء كهربائية قياسية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3a_tp_cryst', name: 'TP cristallographie (أعمال تطبيقية بلورات وبنى أشعة)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3a_bio', name: 'Chimie bio-organique (الأسس الكيميائية العضوية الحيوية)', specialtyId: 'chem_l3_anal', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },

  // Licence Year 3 - Fundamental Chemistry (L3 Fond)
  { id: 'sub_chem_l3f_org3', name: 'Chimie Organique III (كيمياء عضوية 3)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3f_sol', name: 'Thermodynamique des Solutions (ثرموديناميك المحاليل الأساسية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3f_spect', name: 'Spectroscopie Moléculaire (مطيافية جزيئية بنيوية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3f_anal2', name: 'Chimie Analytique II (كيمياء تحليلية متقدمة 2)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_l3f_tp_synth', name: 'TP Synthèse Organique (أعمال تطبيقية اصطناع عضوية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3f_tp_mod', name: 'TP Modélisation Moléculaire (أعمال تطبيقية النمذجة الجزيئية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3f_mat', name: 'Chimie des Matériaux (كيمياء المواد العضوية وغير العضوية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },

  { id: 'sub_chem_l3f_cryst', name: 'Cristallographie (علم البلورات بالأشعة السينية والقياس)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3f_surf', name: 'Chimie des surfaces (كيمياء السطوح والبينيات الفيزيوكيميائية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3f_quant2', name: 'Chimie quantique II (كيمياء الكم المستوية والمتقدمة)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_l3f_electro', name: 'Electrochimie (كيمياء كهربائية قياسية وتطبيقاتها)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_l3f_tp_elec', name: 'TP electrochimie (أعمال تطبيقية الكيمياء الكهربائية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3f_tp_cryst', name: 'TP cristallographie (أعمال تطبيقية البلورات وتماثلها الشكلي)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_l3f_bio', name: 'Chimie bio-organique (الأسس الكيميائية العضوية الحيوية)', specialtyId: 'chem_l3_fond', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },

  // Master: Substances Naturelles (chem_m_nat)
  // S1
  { id: 'sub_chem_mn_s1_tas', name: 'Techniques analytiques séparatives (تقنيات التحليل الفصلية المتقدمة)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mn_s1_cmp', name: 'Chimie des métabolites primaires (كيمياء الأيضات الأولية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mn_s1_coa', name: 'Chimie organique approfondie (كيمياء عضوية معمقة لمشتقات الكربون)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mn_s1_tep', name: 'Techniques d’extraction des produits naturels (تقنيات استخلاص المركبات الطبيعية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mn_s1_tso', name: 'TP Synthèse Organique (أعمال تطبيقية الاصطناع العضوي المتقدم)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mn_s1_tce', name: 'TP Chimie Extractive (أعمال تطبيقية الكيمياء الاستخلاصية والعقاقيرية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mn_s1_tai', name: 'Intelligence artificielle et Machine Learning 1 (الذكاء الاصطناعي وتعلم الآلة 1)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_mn_s1_cv', name: 'Chimie verte (الكيمياء الخضراء والبدائل البيئية الأفقية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_mn_s1_tmm', name: 'Modélisation moléculaire par des logiciels libres (النمذجة الجزيئية بالبرمجيات المفتوحة)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  // S2
  { id: 'sub_chem_mn_s2_msc', name: 'Méthodes spectroscopiques de caractérisation Structurale (مطيافية التوصيف البنيوي للمواد)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mn_s2_cms', name: 'Chimie des métabolites secondaires (كيمياء الأيضات كالثانوية النشطة)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '1h30' },
  { id: 'sub_chem_mn_s2_sms', name: 'Synthèse et modification des substances naturelles (تأصيل واصطناع الجزيئات النباتية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '1h30' },
  { id: 'sub_chem_mn_s2_vmr', name: 'Validation des méthodes d\'analyse quantitatives (صلاحية وتثبيت الطرق المخبرية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '1h30' },
  { id: 'sub_chem_mn_s2_tps', name: 'TP Techniques de séparation et d’analyse (أعمال تطبيقية للفصل والتحليل الكمي)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mn_s2_tpa', name: 'TP Synthèse d’arômes (أعمال تطبيقية اصطناع النكهات والروائح الطبيعية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mn_s2_tai2', name: 'Intelligence artificielle et Machine Learning 1 (الذكاء الاصطناعي مكمل للسداسي الثاني)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_mn_s2_cmp2', name: 'Chimie des matières premières (كيمياء المواد الأولية والجزيئات الفعالة)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_mn_s2_cmo', name: 'Chimie des molécules odorantes (كيمياء جزيئات الروائح العطرية والطيارة)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_mn_s2_bfc', name: 'Bases physico-chimiques de formulations (أسس صياغة المستحضرات التجميلية)', specialtyId: 'chem_m_nat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // Master: Chimie Analytique (chem_m_anal)
  // S1
  { id: 'sub_chem_ma_s1_ea', name: 'Electrochimie Analytique (الكيمياء الكهربائية التحليلية والنظم القطبية)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_ma_s1_tac', name: 'Techniques d’Analyses Chromatographique (تقنيات التحليلات الكروماتوغرافية القياسية)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_ma_s1_cps', name: 'Chimie-Physique des Surfaces et Interfaces (فيزياء وكيمياء السطوح والبينيات)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_ma_s1_mes', name: 'Multi-équilibres en solution (اتزانات كيميائية متعددة الأطوار)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_ma_s1_pca', name: 'Programmation en chimie analytique (البرمجة والتطبيقات الإحصائية للحساب)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_ma_s1_tpa', name: 'Méthodes d’analyses Chromatographiques (أعمال تطبيقية التحليل الكروماتوغرافي)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_ma_s1_tae', name: 'Applications électrochimiques (أعمال تطبيقية التطبيقات الكهرومغناطيسية والكهربائية)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_ma_s1_iam', name: 'Intelligence artificielle et Machine Learning 1 (الذكاء الاصطناعي وتعلم الآلة 1)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_ma_s1_ale', name: 'Analyses liées à l’environnement (تقنيات التحليل الصديق للبيئة لملوثات المياه)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_ma_s1_sbr', name: 'Synthèse bibliographique et rédaction (التلخيص العلمي وبطاقة رغبات المرجع العلمي)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  // S2
  { id: 'sub_chem_ma_s2_mas', name: 'Méthodes d’analyses spectroscopiques (طرق دقيقة للتحليل الطيفي والامتصاصية)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_ma_s2_cca', name: 'Cinétique chimique avancée (الحركية الكيميائية وحفز النظم المعقدة)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_ma_s2_mcm', name: 'Méthodes cristallographiques et Microscopiques (ميكروسكوبية التبلور والتوصيف الدقيق)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_ma_s2_msa', name: 'Méthodes séparatives avancées (طرق فصل وحجب المركبات العضوية واللاعضوية)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '1h30' },
  { id: 'sub_chem_ma_s2_qva', name: 'Qualifications et validations analytiques (التدقيق الجنائي والبروتوكول التحليلي المخبري)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_ma_s2_tas', name: 'Analyses spectroscopiques (أعمال تطبيقية للتحليلات الطيفية المتقدمة)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_ma_s2_ia2', name: 'Intelligence artificielle et Machine Learning 2 (الذكاء الاصطناعي مكمل السداسي الثاني)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_ma_s2_nm', name: 'Nanomatériaux (المواد النانوتكنولوجية وميكانيزمات التوصيف العلمي)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_ma_s2_els', name: 'Exploration de logiciels libre et open source (استكشاف النظم التحليلية المفتوحة)', specialtyId: 'chem_m_anal', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },

  // Master: Chimie de l\'eau et environnement (chem_m_env)
  // S1
  { id: 'sub_chem_me_s1_cet', name: 'Chimie de l’eau et traitements physicochimiques (كيمياء المياه والمعالجة الكيماوية والفيزيائية)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_me_s1_eae', name: 'Electrochimie appliquée à l’environnement (كيمياء كهربائية بيئية للتنقية والوقاية)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_me_s1_poa', name: 'Procédés d’oxydation avancée (طرق ومفاعلات الأكسدة المتقدمة للنفايات المائية)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_me_s1_pmd', name: 'Procédés membranaires et dessalement des Eaux (الفصل بالأغشية وتحلية المياه المالحة)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_me_s1_mca', name: 'Méthodes chromatographiques d’analyse (الكروماتوغرافيا الغازية والسائلة للبيئة)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_me_s1_pat', name: 'TP Analyse et traitement des eaux (أعمال تطبيقية شاملة لمعالجة المياه وتنقيتها)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_me_s1_iam', name: 'Intelligence artificielle et Machine Learning 1 (الذكاء الاصطناعي 1 لحساب المؤشرات البيئية)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_me_s1_tee', name: 'TP électrochimie appliquée (أعمال تطبيقية كيمياء كهربائية لتتبع جودة المواد)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_me_s1_emb', name: 'Éléments de microbiologie (مبادئ الميكروبيولوجيا المائية والمجهريات البيئية)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_me_s1_hc', name: 'Hydrochimie (كيمياء النظم المائية والتحلل المائي الطبيعي)', specialtyId: 'chem_m_env', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },

  // Master: Chimie des materiaux (chem_m_mat)
  // S1
  { id: 'sub_chem_mm_s1_cs', name: 'Chimie du solide (كيمياء النظم والمواد الصلبة والشبكات البنيوية)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mm_s1_dps', name: 'Diagramme des phases du solide (مخططات التوازن ودرجات تحول المادة الصلبة)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mm_s1_mem', name: 'Méthodes d’élaboration des matériaux 1 (طرق تصميم وهندسة تحضير المواد 1)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mm_s1_tcm', name: 'Techniques de caractérisation des matériaux 1 (تقنيات التوصيف المجهري والبنيوي 1)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mm_s1_tp_mem', name: 'TP Méthodes d’élaboration 1 (أعمال تطبيقية لتحضير العينات وصب المواد 1)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_mm_s1_tp_tcm', name: 'TP Caractérisation 1 (أعمال تطبيقية التوصيف والقياس المجهري للمكونات)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_mm_s1_tp_ai', name: 'Intelligence artificielle & Machine Learning 1 (الذكاء الاصطناعي وتعلم الآلة 1 في تصنيف المواد)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_mm_s1_ppm', name: 'Propriétés physicochimiques des Matériaux (الخصائص والمؤشرات الفيزيواكيميائية الكثيفة)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mm_s1_nn', name: 'Nanosciences et Nanotechnologie (مبادئ العلوم النانوية وصناعة ركائز رقيقة)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_mm_s1_mta', name: 'Méthodes thermiques d’analyse (طرق القياس الطارد للحرارة والامتصاص البيروميتري)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_mm_s1_dvr', name: 'Durabilité, vieillissement et recyclage (ديمومة وتثمين النظم المتصدعة وإعادتها لتناغمها)', specialtyId: 'chem_m_mat', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },

  // Master: Chimie Organique (chem_m_org)
  // S1
  { id: 'sub_chem_mo_s1_mes', name: 'Mécanismes en Synthèse Organique (آليات الاصطناع العضوي والتفاعل المتناسق)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mo_s1_ch', name: 'Chimie Hétérocyclique (كيمياء المركبات الحلقية غير المتجانسة والتأصيل الكربوني)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mo_s1_ho', name: 'Hétérochimie Organique (كيمياء الذرات المغايرة الفوسفورية والكبريتية)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mo_s1_ts', name: 'Techniques de Séparation (تقنيات فصل واستخلاص المركبات متعددة الأطوار)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mo_s1_tp_so', name: 'TP Synthèse Organique (أعمال تطبيقية تركيب وتحوير المركبات العضوية المتقدمة)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mo_s1_tp_ts', name: 'TP Techniques de Séparation (أعمال تطبيقية الكروماتوغرافيا والمستخلصات الطبيعية)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mo_s1_tp_ia', name: 'Intelligence artificielle & Machine Learning (الذكاء الاصطناعي لحساب توافقات التفاعل)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_chem_mo_s1_cv', name: 'Chimie Verte et Développement Durable (الاستدامة والكيمياء الصديقة للبيئة الخضراء)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_mo_s1_tpa', name: 'Tensioactifs: Propriétés et applications (مخففات التوتر السطحي والأصباغ العضوية في الصناعة)', specialtyId: 'chem_m_org', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },

  // Master: Chimie Pharmaceutique (chem_m_pharm)
  // S1
  { id: 'sub_chem_mp_s1_coh', name: 'Chimie organique hétérocyclique (الكيمياء العضوية الحلقية غير المتجانسة وتأثيرها البيولوجي)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mp_s1_msa', name: 'Méthodes spectroscopiques d’analyse (طرق التحليل الطيفي للمشتقات الصيدلانية الكثيفة)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mp_s1_tm', name: 'Technologie des médicaments (تكنولوجيا صياغة الأدوية والصيدلة الجالينوسية البنيوية)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mp_s1_mb', name: 'Molécules bioactives – Méthodes extractions (الجزيئات النشطة بيولوجياً وطرق الاستخلاص العقاقيرية)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_chem_mp_s1_bm', name: 'Biochimie – Microbiologie (الكيمياء الحيوية الوظيفية والميكروبيولوجيا الدوائية المخبرية)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mp_s1_tp_ea', name: 'TP Extraction (أعمال تطبيقية تقنيات الاستخلاص والتحليل الصيدلاني المخبري للعينات)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_chem_mp_s1_rc', name: 'Réacteurs chimiques et bioréacteurs (المفاعلات الكيميائية وميكانيزم البيرواكتور التخمر الدوائي)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_chem_mp_s1_ml', name: 'Intelligence artificielle & Machine Learning 1 (الذكاء الاصطناعي في توقعات النشاط الدوائي)', specialtyId: 'chem_m_pharm', departmentId: 'chemistry', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },

  // ==================== Mathematics Department ====================
  // --- L1 AMAIDS ---
  // S1
  { id: 'sub_math_amaids_l1_s1_anal1', name: 'Analysis 1 (تحليل 1)', specialtyId: 'math_amaids_l1', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_amaids_l1_s1_alg1', name: 'Linear Algebra 1 (جبر خطي 1)', specialtyId: 'math_amaids_l1', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_amaids_l1_s1_algo1', name: 'Algorithms and data structure 1 (خوارزميات وبنية معطيات 1)', specialtyId: 'math_amaids_l1', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_amaids_l1_s1_discrete', name: 'Discrete Mathematics (الرياضيات المتقطعة)', specialtyId: 'math_amaids_l1', departmentId: 'math', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_math_amaids_l1_s1_open', name: 'Open source (البرمجيات الحرة المفتوحة)', specialtyId: 'math_amaids_l1', departmentId: 'math', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_math_amaids_l1_s1_vis', name: 'Introduction to data visualisation (مدخل إلى تصور البيانات)', specialtyId: 'math_amaids_l1', departmentId: 'math', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_math_amaids_l1_s1_english', name: 'Academic english for AI and data science (الانجليزية الأكاديمية للذكاء الاصطناعي)', specialtyId: 'math_amaids_l1', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  // S2
  { id: 'sub_math_amaids_l1_s2_anal2', name: 'Analysis 2 (تحليل 2)', specialtyId: 'math_amaids_l1', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_amaids_l1_s2_alg2', name: 'Linear Algebra 2 (جبر خطي 2)', specialtyId: 'math_amaids_l1', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_amaids_l1_s2_algo2', name: 'Algorithms and data structure 2 (خوارزميات وبنية معطيات 2)', specialtyId: 'math_amaids_l1', departmentId: 'math', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_amaids_l1_s2_prob', name: 'Probability and descriptive statistics (الاحتمالات والإحصاء الوصفي)', specialtyId: 'math_amaids_l1', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_amaids_l1_s2_ai', name: 'Introduction to Artificial Intelligence (مدخل إلى الذكاء الاصطناعي)', specialtyId: 'math_amaids_l1', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_math_amaids_l1_s2_math_phys', name: 'Equations of mathematical physics (معادلات الفيزياء الرياضية)', specialtyId: 'math_amaids_l1', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_math_amaids_l1_s2_python', name: 'Fundamentals of Programming and Scientific Computing with Python (أساسيات البرمجة ببايثون)', specialtyId: 'math_amaids_l1', departmentId: 'math', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '3h00' },

  // --- L2 AMAIDS ---
  // S1
  { id: 'sub_math_amaids_l2_s1_anal3', name: 'Analysis 3 (تحليل 3)', specialtyId: 'math_amaids_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_amaids_l2_s1_alg3', name: 'Linear Algebra 3 (جبر خطي 3)', specialtyId: 'math_amaids_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_amaids_l2_s1_topo', name: 'Introduction to topology (مدخل إلى الطوبولوجيا)', specialtyId: 'math_amaids_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_amaids_l2_s1_num', name: 'Numerical analysis (التحليل العددي البنيوي)', specialtyId: 'math_amaids_l2', departmentId: 'math', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '4h30' },
  { id: 'sub_math_amaids_l2_s1_ml1', name: 'Mathematics for machine learning 1 (الرياضيات لتعلم الآلة 1)', specialtyId: 'math_amaids_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_math_amaids_l2_s1_graph', name: 'Graph theory (نظرية المخططات والشبكات)', specialtyId: 'math_amaids_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_math_amaids_l2_s1_data', name: 'Data analysis (تحليل البيانات العلمي)', specialtyId: 'math_amaids_l2', departmentId: 'math', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '3h00' },
  // S2
  { id: 'sub_math_amaids_l2_s2_measure', name: 'Measure and integration (القياس والتكامل للأبعاد)', specialtyId: 'math_amaids_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_amaids_l2_s2_norm', name: 'Normed vector spaces (الفضاءات الشعاعية المنظمة)', specialtyId: 'math_amaids_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_amaids_l2_s2_diff', name: 'Differential equations (المعادلات التفاضلية المتقدمة)', specialtyId: 'math_amaids_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_amaids_l2_s2_ml2', name: 'Mathematics for machine learning 2 (الرياضيات لتعلم الآلة 2)', specialtyId: 'math_amaids_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_amaids_l2_s2_geom', name: 'Geometry (الهندسة التفاضلية والفراغية)', specialtyId: 'math_amaids_l2', departmentId: 'math', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '4h30' },
  { id: 'sub_math_amaids_l2_s2_ml', name: 'Introduction to machine learning (مدخل إلى تعلم الآلة التطبيقي)', specialtyId: 'math_amaids_l2', departmentId: 'math', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_math_amaids_l2_s2_entre', name: 'Entrepreneurship and creativity workshops (ورشات المقاولاتية والابداع)', specialtyId: 'math_amaids_l2', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // --- L1 Maths ---
  // S1
  { id: 'sub_math_l1_s1_anal1', name: 'Analysis 1 (تحليل 1)', specialtyId: 'math_l1', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_l1_s1_alg1', name: 'Algebra 1 (جبر 1)', specialtyId: 'math_l1', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_l1_s1_algo1', name: 'Algorithms and data structure 1 (خوارزميات وحساب بنيوي 1)', specialtyId: 'math_l1', departmentId: 'math', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '5h45' },
  { id: 'sub_math_l1_s1_struct', name: 'Machine structure (بنية الآلة والمعالجات)', specialtyId: 'math_l1', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_math_l1_s1_open', name: 'Open source (البرمجيات الحرة والمفتوحة)', specialtyId: 'math_l1', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_math_l1_s1_phys1', name: 'Physics 1 (فيزياء 1 - ميكانيك النقطة)', specialtyId: 'math_l1', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_math_l1_s1_english', name: 'English (اللغة الإنجليزية 1)', specialtyId: 'math_l1', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  // S2
  { id: 'sub_math_l1_s2_anal2', name: 'Analysis 2 (تحليل 2)', specialtyId: 'math_l1', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_l1_s2_alg2', name: 'Algebra 2 (جبر 2)', specialtyId: 'math_l1', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_l1_s2_algo2', name: 'Algorithms and data structure 2 (خوارزميات وحساب بنيوي 2)', specialtyId: 'math_l1', departmentId: 'math', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_l1_s2_prob', name: 'Introduction to probability and descriptive statistics (مدخل للاحتمالات والإحصاء)', specialtyId: 'math_l1', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_l1_s2_ai', name: 'Introduction to Artificial Intelligence (مدخل إلى الذكاء الاصطناعي)', specialtyId: 'math_l1', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_math_l1_s2_python', name: 'Fundamentals of Programming and Scientific Computing with Python (أساسيات البرمجة ببايثون)', specialtyId: 'math_l1', departmentId: 'math', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_math_l1_s2_phys2', name: 'Physics 2 (فيزياء 2 - كهرباء ومغناطيسية)', specialtyId: 'math_l1', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '3h00' },

  // --- L2 Maths ---
  // S1
  { id: 'sub_math_l2_s1_anal3', name: 'Analysis 3 (تحليل 3)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_l2_s1_alg3', name: 'Algebra 3 (جبر 3)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_l2_s1_topo', name: 'Introduction to Topology (مدخل إلى الطوبولوجيا)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_l2_s1_num1', name: 'Numerical analysis 1 (التحليل العددي 1)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '4h30' },
  { id: 'sub_math_l2_s1_logic', name: 'Mathematical Logic (المنطق الرياضي والبرهان)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_math_l2_s1_python', name: 'Advanced scientific computing with python (الحساب العلمي ببايثون)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_math_l2_s1_latex', name: 'Introduction to Latex (مدخل للاتيك للكتابة العلمية)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_math_l2_s1_english', name: 'Scientific English 1 (اللغة الإنجليزية العلمية 1)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  // S2
  { id: 'sub_math_l2_s2_anal4', name: 'Analysis 4 (تحليل 4)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_l2_s2_alg4', name: 'Algebra 4 (جبر 4)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_l2_s2_complex', name: 'Complex analysis (التحليل العقدي الميسر)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_l2_s2_num2', name: 'Numerical analysis 2 (التحليل العددي 2)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '4h30' },
  { id: 'sub_math_l2_s2_prob', name: 'Probabilities (الاحتمالات المتقدمة للمستويات العليا)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_math_l2_s2_geom', name: 'Geometry (الهندسة والإنشاءات الفراغية)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_math_l2_s2_entre', name: 'Entrepreneurship (المقاولاتية وإنشاء المؤسسات)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_math_l2_s2_ethics', name: 'Ethics and professional conduct in mathematics (أخلاقيات المهنة وصناعة الفكر الرياضي)', specialtyId: 'math_l2', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // --- L3 Maths ---
  // S1
  { id: 'sub_math_l3_s1_measure', name: 'Measure and integration (القياس والتكامل ولوبيق للقياس العام)', specialtyId: 'math_l3', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h30' },
  { id: 'sub_math_l3_s1_norm', name: 'Normed vector spaces (الفضاءات الشعاعية المنظمة والمعمقة)', specialtyId: 'math_l3', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_l3_s1_diff', name: 'Differential equations (المعادلات التفاضلية والنظم الحركية)', specialtyId: 'math_l3', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h30' },
  { id: 'sub_math_l3_s1_phys_eq', name: 'Mathematical physics equations (معادلات الفيزياء الرياضية)', specialtyId: 'math_l3', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_l3_s1_opt', name: 'Optimization without constraints (الأمثلية بدون قيود العلمية)', specialtyId: 'math_l3', departmentId: 'math', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '4h30' },
  { id: 'sub_math_l3_s1_teach', name: 'Introduction to mathematics teaching (مدخل إلى تعليم الرياضيات)', specialtyId: 'math_l3', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_math_l3_s1_english', name: 'Scientific English 3 (اللغة الانجليزية العلمية 3)', specialtyId: 'math_l3', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  // S2
  { id: 'sub_math_l3_s2_op_linear', name: 'Introduction to linear operator theory (نظرية المؤثرات الخطية السلمية)', specialtyId: 'math_l3', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_l3_s2_op_theory', name: 'Introduction to operator theory (نظرية المؤثرات العامة والفضائية)', specialtyId: 'math_l3', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_math_l3_s2_lp', name: 'Integral transformations in Lp spaces (التحويلات التكاملية في فضاءات LP)', specialtyId: 'math_l3', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h30' },
  { id: 'sub_math_l3_s2_geom', name: 'Differential geometry (الهندسة التفاضلية والأشكال المنحنية)', specialtyId: 'math_l3', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h30' },
  { id: 'sub_math_l3_s2_ethics', name: 'Ethics and professional conduct in teaching and research (أخلاقيات المهنة)', specialtyId: 'math_l3', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // --- Master 1 MAN ---
  // S1
  { id: 'sub_math_m1_man_s1_anal', name: 'Functional analysis complements (مكملات التحليل الدالي ونظرية الفضاءات)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h30' },
  { id: 'sub_math_m1_man_s1_dist', name: 'Distributions Theory (نظرية التوزيعات والدوال المعممة)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_m1_man_s1_ode', name: 'Ordinary Differential Equations (المعادلات التفاضلية العادية المتقدمة)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_m1_man_s1_fem', name: 'Finite Elements Method 1 (طريقة العناصر المنتهية 1)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_m1_man_s1_num', name: 'Numerical analysis (التحليل العددي المتقدم)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h30' },
  { id: 'sub_math_m1_man_s1_scilab', name: 'Matlab/Scilab programming (البرمجة بـ Matlab/Scilab)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_math_m1_man_s1_cs1', name: 'Computer science 1 (الإعلام الآلي 1 وهندسة الحساب)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_math_m1_man_s1_english', name: 'English 1 (اللغة الإنجليزية 1 والتحرير العلمي)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  // S2
  { id: 'sub_math_m1_man_s2_matrix', name: 'Matrix numerical analysis (التحليل العددي الماتريسي المتقدم)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_m1_man_s2_asymp', name: 'Asymptotic analysis (التحليل المقارب والتقريبات البنائية)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_m1_man_s2_fem2', name: 'Finite Elements Method 2 (طريقة العناصر المنتهية 2)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_m1_man_s2_sobolev', name: 'Sobolev spaces and applications (فضاءات سوبوليف وتطبيقاتها)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h30' },
  { id: 'sub_math_m1_man_s2_fem', name: 'FF Free Fem++ (البرمجة ببرنامج FreeFem النمذجي)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_math_m1_man_s2_continuum', name: 'Continuum mechanics (ميكانيكا الأوساط المتصلة)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_math_m1_man_s2_calculus', name: 'Formal Calculation (الحساب الشكلي الرمزي الموجه للكمبيوتر)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_math_m1_man_s2_english', name: 'English 2 (اللغة الإنجليزية 2 والتحرير البحثي)', specialtyId: 'math_m1_man', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // --- Master 2 MAN ---
  // S1
  { id: 'sub_math_m2_man_s1_homo', name: 'Homogenization (التجنيس والتقارب المتناسق للأوساط)', specialtyId: 'math_m2_man', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_m2_man_s1_pde', name: 'Partial Differential Equations Complements (مكملات المعادلات التفاضلية الجزئية)', specialtyId: 'math_m2_man', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_m2_man_s1_spectral', name: 'Spectral Theory and Applications (النظرية الطيفية وتطبيقاتها في ميكانيكا الكم)', specialtyId: 'math_m2_man', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_math_m2_man_s1_control', name: 'Optimal Control Theory (نظرية التحكم الأمثل والأنظمة الحركية)', specialtyId: 'math_m2_man', departmentId: 'math', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_math_m2_man_s2_thesis', name: 'Master Thesis and Defense (مذكرة التخرج ومناقشتها لبحث الماستر التحليل والنمذجة)', specialtyId: 'math_m2_man', departmentId: 'math', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '12h00' },

  // ==================== Physics Department ====================
  // --- L2- Physique ---
  // S1 (S3)
  { id: 'sub_phys_l2_s3_math3', name: 'Mathématiques 3 (الرياضيات 3)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_l2_s3_mecan', name: 'Mécanique Analytique (الميكانيك التحليلي)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_l2_s3_ondes', name: 'Ondes dans la matière (الأمواج في المادة)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_l2_s3_optiq', name: 'Optique Géométrique (البصريات الهندسية)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_l2_s3_vibra', name: 'Vibrations et oscillations (الاهتزازات والتذبذبات)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '4h30' },
  { id: 'sub_phys_l2_s3_tp_optiq', name: 'TP Optique Géométrique (أعمال تطبيقية في البصريات الهندسية)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_l2_s3_prog', name: 'Programmation scientifique (البرمجة العلمية)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '2h00' },
  { id: 'sub_phys_l2_s3_prob', name: 'Probabilités et Statistiques (الاحتمالات والإحصاء)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_phys_l2_s3_english', name: 'Anglais 3 (اللغة الإنجليزية 3)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  // S2 (S4)
  { id: 'sub_phys_l2_s4_math4', name: 'Mathématiques 4 (الرياضيات 4)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_l2_s4_therm', name: 'Thermodynamique (الديناميكا الحرارية)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_l2_s4_quant', name: 'Mécanique Quantique 1 (ميكانيكا الكم 1)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_l2_s4_elect', name: 'Électromagnétisme (الكهرومغناطيسية)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_l2_s4_tp_therm', name: 'TP Thermodynamique (أعمال تطبيقية في الديناميكا الحرارية)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_l2_s4_num_anal', name: 'Analyse Numérique 1 (التحليل العددي 1)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '2h30' },
  { id: 'sub_phys_l2_s4_elec', name: 'Électronique 1 (الإلكترونيات 1)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_l2_s4_metro', name: 'Métrologie physique (القياسات الفيزيائية)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_phys_l2_s4_poo', name: 'Programmation Orientée Objet 1 (البرمجة كائنية التوجه 1)', specialtyId: 'phys_l2', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // --- L3- Physique Fondamentale ---
  // S1 (S5)
  { id: 'sub_phys_l3_f_qm', name: 'Quantum Mechanics (ميكانيكا الكم)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_l3_f_stat', name: 'Statistical physics (الفيزياء الإحصائية)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_l3_f_rel', name: 'Special Relativity (النسبية الخاصة)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_l3_f_func', name: 'Special functions (الدوال الخاصة)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_l3_f_em', name: 'Electromagnetic and waves (الكهرومغناطيسية والأمواج)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_l3_f_num', name: 'Numerical physics (الفيزياء العددية)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_l3_f_biophys', name: 'Biophysics (الفيزياء الحيوية)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_l3_f_entre', name: 'Entrepreneuriat (المقاولاتية)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  // S2 (S6)
  { id: 'sub_phys_l3_f_solid', name: 'Solid state physics (فيزياء الجسم الصلب)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_l3_f_atom', name: 'Atomic physics (الفيزياء الذرية)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_l3_f_nuc', name: 'Nuclear physics (الفيزياء النووية)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_l3_f_heat', name: 'Heat transfer (انتقال الحرارة)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_l3_f_tp_atom', name: 'TP Atomic physics (أعمال تطبيقية في الفيزياء الذرية)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_l3_f_tp_solid', name: 'TP Solid state physics (أعمال تطبيقية في فيزياء الجسم الصلب)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_l3_f_tp_nuc', name: 'TP Nuclear physics (أعمال تطبيقية في الفيزياء النووية)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_l3_f_ethics', name: 'Deontology and professional ethics (أخلاقيات المهنة)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_l3_f_plasma', name: 'Plasma physics (فيزياء البلازما)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_l3_f_sci_eng', name: 'Scientific English (اللغة الإنجليزية العلمية)', specialtyId: 'phys_l3_fond', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // --- L3- Physique Énergétique ---
  // S1 (S5)
  { id: 'sub_phys_l3_e_heat1', name: 'Heat Transfer 1 (انتقال الحرارة 1)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_l3_e_fluid2', name: 'Fluid mechanics 2 (ميكانيك السوائل 2)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_l3_e_thermo', name: 'Comprehensive thermodynamics (الديناميكا الحرارية الشاملة)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_l3_e_num_m', name: 'Numerical methods applied to energetic (الطرق العددية المطبقة في الطاقوية)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_l3_e_solar', name: 'Solar field (الحقل الشمسي والتدفق)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_l3_e_tp_therm', name: 'TP Thermodynamics (أعمال تطبيقية في الديناميكا الحرارية)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_l3_e_captors', name: 'Captors (المستشعرات والملتقطات)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_l3_e_entre', name: 'Entrepreneuriat (المقاولاتية ومشاريع الطاقة)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  // S2 (S6)
  { id: 'sub_phys_l3_e_heat2', name: 'Heat Transfer 2 (انتقال الحرارة 2)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '5h45' },
  { id: 'sub_phys_l3_e_fluid3', name: 'Fluid mechanics 3 (ميكانيك السوائل 3)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_l3_e_thermo3', name: 'Thermodynamics 3 (الديناميكا الحرارية 3)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_l3_e_num_m2', name: 'Numerical methods applied to energetic 2 (المناهج العددية في الطاقوية 2)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_l3_e_rad', name: 'Radiation and matter (الإشعاع والمادة)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_l3_e_tp_heat', name: 'TP Heat Transfer (أعمال تطبيقية في انتقال الحرارة)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_l3_e_conv', name: 'Energy conversion (تحويل الطاقة)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_l3_e_tech_eng', name: 'Tech English (اللغة الإنجليزية التقنية للطاقوية)', specialtyId: 'phys_l3_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // --- M1- Physique des Matériaux ---
  // S1
  { id: 'sub_phys_m1_mat_sol', name: 'Physique du Solide approfondie (فيزياء الجسم الصلب المعمقة)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_mat_dielec', name: 'Matériaux Diélectriques et magnétiques (المواد العازلة والمغناطيسية)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_mat_semi', name: 'Physique des Semi-conducteurs (فيزياء أشباه الموصلات)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_mat_meta', name: 'Métallurgie physique (الميتالورجيا الفيزيائية)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_mat_inter', name: 'Interaction rayonnement-matière et applications (تفاعل الإشعاع مع المادة وتطبيقاته)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_mat_sig', name: 'Traitement du signal (معالجة الإشارات الفيزيائية)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '2h30' },
  { id: 'sub_phys_m1_mat_tp_soft', name: 'Exploration de logiciels libres et open source (برمجيات المواد الحرة المفتوحة)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_m1_mat_waves', name: 'Introduction aux ondes élastiques (مدخل للموجات المرنة)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_phys_m1_mat_h2', name: 'Production et stockage de l’hydrogène (إنتاج وتخزين الهيدروجين)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_phys_m1_mat_ai', name: 'Intelligence artificielle et Machine Learning 1 (الذكاء الاصطناعي 1 للمواد)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  // S2
  { id: 'sub_phys_m1_mat_prop', name: 'Propriétés des matériaux (خصائص وحركية المواد)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_mat_disp', name: 'Dispositifs à semi-conducteurs (أجهزة ومكونات أشباه الموصلات)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_mat_poly', name: 'Matériaux Polymères et céramiques (المواد البوليمرية والخزفية السراميك)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_mat_alloys', name: 'Métaux et alliages métalliques (المعادن والسبائك المعدنية الصناعية)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_mat_carac1', name: 'Méthodes de caractérisation des matériaux 1 (طرق تشخيص وتوصيف المواد 1)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '2h30' },
  { id: 'sub_phys_m1_mat_ai2', name: 'Intelligence artificielle et Machine Learning 2 (الذكاء الاصطناعي لعلوم المواد 2)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_m1_mat_capt', name: 'Capteurs et instrumentation (المستشعرات والأنظمة الحساسة للقياس)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_mat_energy_mat', name: 'Matériaux pour les énergies (المواد الذكية لتطبيقات الطاقة والتخزين)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_m1_mat_ultra', name: 'Physique des ultrasons (فيزياء الموجات فوق الصوتية)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_m1_mat_reverse', name: 'Ingénierie inverse (الهندسة العكسية للمواد والتركيبات الأثرية)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_m1_mat_ip', name: 'Propriété intellectuelle & communication (الملكية الفكرية والمحررات العلمية)', specialtyId: 'phys_m1_mat', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // --- M2- Physique des Matériaux ---
  // S1 (S3)
  { id: 'sub_phys_m2_mat_mod', name: 'Théories et Modélisation des matériaux (نظريات ونمذجة المواد الحاسوبية)', specialtyId: 'phys_m2_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_mat_opto', name: 'Optoélectronique (الإلكترونيات البصرية ونطاقات الطاقة ثنائية القطب)', specialtyId: 'phys_m2_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m2_mat_inno', name: 'Matériaux innovants (المواد المبتكرة والنانوية المتقدمة)', specialtyId: 'phys_m2_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m2_mat_phot', name: 'Matériaux photoniques (البصريات البلورية والمواد الفوتونية)', specialtyId: 'phys_m2_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m2_mat_synth', name: 'Techniques d’élaborations et synthèses (تقنيات تركيب وتحضير المواد)', specialtyId: 'phys_m2_mat', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '2h30' },
  { id: 'sub_phys_m2_mat_carac2', name: 'Méthodes de caractérisation des matériaux 2 (توصيف وتشخيص عيوب المواد 2)', specialtyId: 'phys_m2_mat', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m2_mat_adv_ai', name: 'Advanced Topics in AI & Materials (مواضيع متقدمة بالذكاء الاصطناعي للمواد)', specialtyId: 'phys_m2_mat', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_m2_mat_nano', name: 'Nano matériaux (المواد النانوية وتطبيقاتها الحيوية والإشعاعية)', specialtyId: 'phys_m2_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_phys_m2_mat_er', name: 'Energies renouvelables (الفيزياء الطاقوية والطاقات البديلة)', specialtyId: 'phys_m2_mat', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_phys_m2_mat_entre', name: 'Entrepreneuriat, Innovation et Startup (المقاولاتية، الابتكار والمؤسسات الناشئة)', specialtyId: 'phys_m2_mat', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },

  // --- M1- Physique Médicale ---
  // S1
  { id: 'sub_phys_m1_med_rad', name: 'Physique des Radiations I (فيزياء الإشعاعات وعناصر التفاعل 1)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_med_diag', name: 'Physique de la radiologie diagnostique et interventionnelle I (فيزياء الأشعة التشخيصية والتداخلية 1)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_med_prot', name: 'Radioprotection (الوقاية والتحصين من الإشعاعات النووية والطبية)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_med_img1', name: 'Principes fondamentaux de l’imagerie médicale I (مبادئ التصوير الطبي التشخيصي 1)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '4h30' },
  { id: 'sub_phys_m1_med_prog1', name: 'Langage de programmation I (لغة البرمجة المتخصصة 1 لبناء مصفوفات الإشارة)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_m1_med_ai', name: 'Intelligence artificielle et Machine Learning 1 (الذكاء الاصطناعي في الطب الرياضي والتصوير 1)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_m1_med_res', name: 'Méthodologie de recherche (منهجية تحرير البحوث وتصميم الاختبارات الطبية)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_m1_med_soft', name: 'Exploration de Logiciels libres et open source (البرمجيات المفتوحة للفيزياء الطبية)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_m1_med_eng1', name: 'Anglais I (اللغة الإنجليزية للعلوم والفيزياء الطبية 1)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  // S2
  { id: 'sub_phys_m1_med_rad2', name: 'Physique des Radiations II (فيزياء الإشعاعات وتطبيقاتها الحركية 2)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_med_diag2', name: 'Physique de la radiologie diagnostique II (فيزياء الأشعة التشخيصية 2)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_med_dos', name: 'Dosimétrie des radiations (قياس وجرعات الإشعاعات الجسدية والعضوية)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_med_img2', name: 'Principes de l’imagerie médicale II (مبادئ وصيغ معالجة التصوير الطبي 2)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '4h30' },
  { id: 'sub_phys_m1_med_ai2', name: 'Intelligence artificielle et Machine Learning 2 (الذكاء الاصطناعي والتعلم الآلي 2)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '2h30' },
  { id: 'sub_phys_m1_med_prog2', name: 'Langage de programmation II (لغات البرمجيات والنمذجة العضوية المتقدمة 2)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_phys_m1_med_eng2', name: 'Anglais II (المصطلحات الطبية واللغة الأكاديمية 2)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // --- M2- Physique Médicale ---
  // S1 (S3)
  { id: 'sub_phys_m2_med_onco', name: 'Physique de la radio-oncologie (فيزياء علاج الأورام السرطانية بالإشعاع الدقيق)', specialtyId: 'phys_m2_med', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_med_nuc', name: 'Physique de la médecine nucléaire (فيزياء الطب النووي وتشخيص النظائر الحيوية)', specialtyId: 'phys_m2_med', departmentId: 'physics', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_med_bio', name: 'Radiobiologie (البيولوجيا الإشعاعية وآثار الطاقة الإشعاعية على الخلايا والبشر)', specialtyId: 'phys_m2_med', departmentId: 'physics', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_med_tp_onco', name: 'TP Physique de la radio-oncologie (تطبيقات علاج الأورام وبرمجة المسرعات الجسيمية)', specialtyId: 'phys_m2_med', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_m2_med_med_ai', name: 'L’intelligence artificielle en physique médicale (تطبيقات الذكاء الاصطناعي بالفيزياء الطبية لفرز الأورام)', specialtyId: 'phys_m2_med', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '4h00' },
  { id: 'sub_phys_m2_med_anat', name: 'Anatomie et physiologie appliqués (التشريح ووظائف الأعضاء الموجهة للفيزياء الطبية)', specialtyId: 'phys_m2_med', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_m2_med_dev', name: 'Développement professionnel (التطوير المهني، إدارة السلامة الإشعاعية بالمستشفيات والتشريعات)', specialtyId: 'phys_m2_med', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_phys_m2_med_entre', name: 'Entrepreneuriat, Startup et Innovation (إنشاء المؤسسات الصحية والشركات البيداغوجية الناشئة)', specialtyId: 'phys_m2_med', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },

  // --- M1- Physique Énergétique ---
  // S1
  { id: 'sub_phys_m1_eng_transfert', name: 'Transfert de chaleur et de masse (انتقال الحرارة والكتلة وميكانيزم الغليان)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_eng_semi', name: 'Physique des semi-conducteurs avancée (فيزياء أشباه الموصلات المتقدمة والمصادر الطاقوية المباشرة)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_eng_aero', name: 'Aérodynamique (الديناميكا الهوائية وسريان الموائع بداخل الأنابيب والتوربينات)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_eng_comb', name: 'Energie de la biomasse et combustion (طاقة الكتلة الحيوية وتفاعلات الإحتراق الشاملة)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_eng_ai1', name: 'Intelligence artificielle et Machine Learning 1 (الذكاء الاصطناعي للمحطات 1)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h00' },
  { id: 'sub_phys_m1_eng_exch', name: 'Echangeurs de Chaleur et de Masse (المبدلات والمثبتات الحرارية والكتلية الجافة والرطبة)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_eng_sim', name: 'Modélisation et Simulation Numérique (النمذجة الرياضية والمحاكاة الرقمية الطاقوية وعناصرها)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_eng_tp_aero', name: 'TP Aérodynamique (أعمال تطبيقية في الديناميكا الهوائية ونقاط قياس التدفق والقص)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_eng_elec', name: 'Systèmes électriques pour les ER (الأنظمة الكهربائية وربط الشبكات بالطاقة البديلة)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_eng_env', name: 'Maîtrise de l’énergie et environnement (ترشيد استهلاك الطاقة وحماية المحيط)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_m1_eng_nuc', name: 'Nucléaire comme source d’énergie (الطاقة النووية كمصدر لتوليد الكهرباء ومحطات التبريد)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_m1_eng_thermoelec', name: 'Thermoélectricité (الكهروحرارية والتحويل المباشر لفرق درجات للجهد)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_m1_eng_soft_os', name: 'Programmes open sources pour l’énergétique (البرمجيات المفتوحة لحساب التدفق الطاقوي)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  // S2
  { id: 'sub_phys_m1_eng_conv', name: 'Conversion Photovoltaïque (تحويل الطاقة الشمسية إلى طاقة كهروضوئية مباشرة)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_eng_thermo', name: 'Thermodynamique avancée (الديناميكا الحرارية المتقدمة وتطبيقات الآلات الدوارة)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_eng_eol', name: 'Energie éolienne et hydraulique (الحسابات الهيدروديناميكية وتوليد طاقة الرياح والمياه)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_eng_nano', name: 'Nanotechnologie pour l’énergie (تطبيقات وتقنيات النانو في النظم الطاقوية)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_eng_ai2', name: 'Intelligence artificielle et Machine Learning 2 (التحكم الذكي وإدارة محطات التوليد 2)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h00' },
  { id: 'sub_phys_m1_eng_turbo', name: 'Turbomachines (الآلات التوربينية والتصميم الديناميكي للريش والضواغط والنفخ)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_eng_tp_ther', name: 'TP Thermodynamique (أعمال تطبيقية في الديناميكا والآلات البخارية والدورات المغلقة)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_eng_tp_conv', name: 'TP Conversion d’Energie (أعمال تطبيقية في تجارب الألواح والعناصر الحرارية الكهرو)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_eng_dielec', name: 'Propriétés diélectriques des matériaux (الكهرباء والخواص الدياإلكترية للمواد)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_eng_build', name: 'Energétique du bâtiment / Transition de phases (الطاقة في المباني وانتقال الأطوار الطاقوي والحراري)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_m1_eng_entre', name: 'Entrepreneuriat, Innovation et Startup (إنشاء وإدارة المشاريع الطاقوية والبيئية المبتكرة)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // --- M2- Physique Énergétique ---
  // S1 (S3)
  { id: 'sub_phys_m2_eng_hydro', name: 'Hydrogène vert : Production et applications (الهيدروجين الأخضر ونظم الفصل وتخزينه المستقبلي)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m2_eng_mater', name: 'Matériaux fonctionnels pour l’énergie (المواد الوظيفية للطاقة وأنظمة تجميع الشحنات والأيونات)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_eng_bio', name: 'Bioénergétique (الطاقة الحيوية والتحول العضوي وإنتاج الوقود البديل)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m2_eng_solar_th', name: 'Energie solaire thermique et géothermie (الطاقة الحرارية الشمسية والأنظمة الجيوتقنية لتوليد البخار)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m2_eng_soft_dim', name: 'Logiciels de dimensionnement & open source (برمجيات النمذجة وتصميم حقول التوليد من الألواح)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '2h00' },
  { id: 'sub_phys_m2_eng_carac_sc', name: 'Caractérisation & simulation des SC (توصيف ومحاكاة أشباه الموصلات لمستويات النطاق الضيق)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '2h30' },
  { id: 'sub_phys_m2_eng_tp_fuel', name: 'TP Piles à combustible (أعمال تطبيقية في خلايا الهيدروجين والتحليل الكهربائي والبطاريات)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '2h30' },
  { id: 'sub_phys_m2_eng_sensors', name: 'Capteurs et instrumentation (أجهزة القياس، الحساسات وقراءة إشارات مصفوفات البيانات الطاقوية)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '2h30' },
  { id: 'sub_phys_m2_eng_optim', name: 'Analyse et optimisation des systèmes (تحليل، نمذجة وبناء النظم اللامركزية وتفادي شبكات الفقد للقدرة)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_m2_eng_smart', name: 'Systèmes énergétiques intelligents (الشبكات الذكية وإدارتها الموزعة)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_m2_eng_prop_mat', name: 'Propriétés physiques des matériaux (الخواص التركيبية لنوافذ الخلايا الكهرو كيميائية والسيليكون)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_m2_eng_mil_pores', name: 'Milieux poreux (الميكانيك والفيزياء المتقدمة للموائع بداخل الأوساط والطبقات المسامية)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '1h30' },
  { id: 'sub_phys_m2_eng_proj', name: 'Gestion de projet de fin d’étude (منهجية إدارة وكتابة وتحرير وسمينار مشاريع التخرج للمناقشة المستوفاة)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },

  // --- M1- Physique Photovoltaïque ---
  // S1
  { id: 'sub_phys_m1_pho_mat', name: 'Physique des Matériaux pour les PV (فيزياء وأشباه موصلات الخلايا الكهروضوئية وتصميم الوصلات)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_pho_thermo', name: 'Thermodynamique et Transferts de Chaleur (الديناميكا الحرارية وانتقال الحرارة الكتلية للألواح والوصلات)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_pho_em', name: 'Électromagnétisme et Optique (الكهرومغناطيسية، البصريات والموجات البصرية لتوليد الأزواج)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_pho_elec_base', name: 'Électroniques (أساسيات الدوائر الإلكترونية والجهد المتردد والتيار والتشبيك للمحولات)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_pho_tp_mat', name: 'TP Physique des Matériaux pour les PV (تطبيقات تصنيف وقياس الوصلات والنقاط الكمية للألواح)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '2h30' },
  { id: 'sub_phys_m1_pho_os_ener', name: 'Programmes open sources pour l’énergétique (النظم والبرامج الحرة لمحاكاة الألواح والشبكات الكهر)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_m1_pho_math_app', name: 'Mathématiques Appliquées à la Physique (الرياضيات التطبيقية ونماذج الحلول التحليلية للمسائل الفيزيا)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_pho_intro_er', name: 'Introduction aux Énergies Renouvelables (مدخل للشمس والرياح والطاقات الصديقة وأهم التوزيعات الجيو)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_phys_m1_pho_ai', name: 'Intelligence artificielle et Machine Learning 1 (الذكاء الاصطناعي لتتبع نقطة الطاقة القصوى 1)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  // S2
  { id: 'sub_phys_m1_pho_chem', name: 'Chimie des Matériaux pour les photovoltaïques (كيمياء الألواح وكيفية تصنيع البوليمرات والفلزات العضو)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_pho_cell', name: 'Physique des Cellules Photovoltaïques (فيزياء الخلايا الكهروضوئية ثنائية وثلاثية التقاطعات والنظري)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_pho_elec_pow', name: 'Électronique de Puissance et Systèmes (إلكترونيات القدرة، الانفرتر، المحولات للجهد العالي والمنخفض)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_pho_fluid_adv', name: 'Mécanique des Fluides Approfondie (ميكانيك السوائل والمعادلات الرياضية لحساب كفاءة تبريد الأن)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_pho_tp_chem', name: 'TP Chimie des Matériaux pour les PV (تطبيقات الطلاء الكيميائي وتحضير أكسيد التيتانيوم الدقيق وال)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '2h30' },
  { id: 'sub_phys_m1_pho_solar_res', name: 'Gisement Solaire (حساب ومعايرة مقدار الإشعاعات الساقطة وتحديد زوايا الميل المثلى للأل)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h30' },
  { id: 'sub_phys_m1_pho_proj1', name: 'Projet de Recherche 1 (مشروع دراسة ومحاكاة الخلايا أو النظم تحت تأثير الحرارة والظل 1)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_pho_env_pan', name: 'Impact environnemental et recyclage (الألواح التالفة، آثارها البيئية وطرق المعالجة واستخراج المع)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_phys_m1_pho_ai2', name: 'Intelligence artificielle et Machine Learning 2 (الذكاء الاصطناعي للتنبؤ بمقدار الإشعاعات وتخزين ال)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // --- M2- Physique Photovoltaïque ---
  // S1 (S3)
  { id: 'sub_phys_m2_pho_tech', name: 'Technologies PV Avancées (أحدث تقنيات الخلايا الكهروضوئية البيروفسكايت وأحادية الكرستال)', specialtyId: 'phys_m2_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_pho_stock', name: 'Systèmes PV et Stockage d’Énergie (تصميم وربط محطات الخلايا الكهروضوئية وتصميم بنوك البطاريات)', specialtyId: 'phys_m2_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_pho_econ', name: 'Économie et Gestion de Projets Énergétiques (اقتصاد وإدارة مشاريع الطاقة ومحطات التوليد)', specialtyId: 'phys_m2_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_pho_entre', name: 'Entrepreneuriat, innovation et startup (المقاولاتية وإنشاء المكاتب والمحطات الخاصة ورصد الطقس والشركات الناشئة)', specialtyId: 'phys_m2_photo', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  { id: 'sub_phys_m2_pho_s2_thesis', name: 'Master Thesis and Defense (مذكرة التخرج ومناقشتها لبحث الماستر كهروضوئية)', specialtyId: 'phys_m2_photo', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '12h00' },

  // --- M1- Physique Théorique ---
  // S1
  { id: 'sub_phys_m1_the_mq1', name: 'Mécanique Quantique Approfondie 1 (ميكانيكا الكم المعمقة وحسابات الحالات المشوشة ونظرية المدارات 1)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_the_tqc1', name: 'Théorie Quantique des Champs 1 (نظرية الحقل الكمي 1، استقطاب الفراغ وحساب مصفوفة التشتت S)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_the_stat1', name: 'Physique Statistique Quantique 1 (الفيزياء الإحصائية الكمية 1 وتوزيعات فرمي ديراك وبوز أينشتاين)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_the_math_phys', name: 'Méthodes Mathématiques pour la Physique (الرياضيات والتحولات التكاملية للمعادلات التفاضلية المتقدمة)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_the_prog1', name: 'Programmation Numérique 1 (البرمجة وحساب مصفوفات الفروق المنتهية بلغات فورتران وبايثون 1)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_the_ai1', name: 'Intelligence artificielle et Machine Learning 1 (الذكاء الاصطناعي لتخمين مستويات طاقة النواة 1)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '1h00' },
  { id: 'sub_phys_m1_the_solid1', name: 'Théorie du solide 1 (النظرية الفيزيائية لحساب نفاذية البلورات ونظرية النطاقات الإلكترونية 1)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_phys_m1_the_symm1', name: 'Symétries en MQ 1 (مجموعات لى، والتماثلات وقوانين الحفظ بداخل ميكانيكا الكم 1)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },
  // S2
  { id: 'sub_phys_m1_the_mq2', name: 'Mécanique Quantique Approfondie 2 (ميكانيكا الكم المعمقة ونظرية التصادم ونسب تشتت الجسيمات 2)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_the_tqc2', name: 'Théorie Quantique des Champs 2 (نظرية الحقل الكمي 2 والتقييس الذاتي والدياجرامات المتقدمة للد)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_the_stat2', name: 'Physique Statistique Quantique 2 (الفيزياء الإحصائية وتأثيرات أطوار التحول والاقتران العشوائي 2)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_the_gr', name: 'Relativité générale (النسبية العامة لحساب هندسة ريمان والزمكان وتمدد الجاذبية المطلق)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_the_it', name: 'Introduction à l’Information Quantique (المنطق والمعلوماتية الكمية، الكيوبت وتجربة التشابك الحركي)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_the_prog2', name: 'Programmation Numérique 2 (تقنيات حل المعادلات التفاضلية العشوائية برمزيات رقمية 2)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m1_the_ai2', name: 'Intelligence artificielle et Machine Learning 2 (الذكاء الاصطناعي للتنبؤ بمجالات الجذب المغناطيسية 2)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['tp'], semester: 'السداسي الثاني (S2)', category: 'methodologie', hours: '1h00' },
  { id: 'sub_phys_m1_the_charge', name: 'Dynamique des Particules chargées (حركة وديناميكية الشحنات الكهربائية بداخل المجالات المغناطيسية)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_phys_m1_the_elementary', name: 'Particules élémentaires 1 (فيزياء الجسيمات الأولية الستة وتوليد كتل الكواركات اللبتونات 1)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'transversal', hours: '1h30' },

  // --- M2- Physique Théorique ---
  // S1 (S3)
  { id: 'sub_phys_m2_the_plasma', name: 'Etude des plasmas (دراسة البلازما والمعادلات المغناطيسية الهيدروديناميكية لحفظ الحصر)', specialtyId: 'phys_m2_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_the_cosmo', name: 'Cosmologie (علم الكونيات ومقاييس ومعادلات فريدمان وقانون تمدد هابل ونشأة وتطور المجرات)', specialtyId: 'phys_m2_theo', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m2_the_nuc', name: 'Structure Nucléaire (البنية النووية ونموذج قطرة السائل ونموذج القشور لحساب مستويات طاقة ا)', specialtyId: 'phys_m2_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m2_the_solid2', name: 'Théorie du solide 2 (النظرية المتقدمة لفيزياء المواد وبصنيع الفونونات والروابط التساهمية 2)', specialtyId: 'phys_m2_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m2_the_path_int', name: 'Intégrale de chemin (تكامل المسار لفاينمان لتقادير التحويلات الكمية بانتظام في الفجوة)', specialtyId: 'phys_m2_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '3h00' },
  { id: 'sub_phys_m2_the_sim_tech', name: 'Techniques de simulation en Physique (تقنيات محاكاة مونت كارلو وديناميكا الجزيئات المحا)', specialtyId: 'phys_m2_theo', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'methodologie', hours: '4h00' },
  { id: 'sub_phys_m2_the_particles2', name: 'Particules élémentaires 2 (النموذج القياسي الموحد وتكسر التماثل التلقائي لآلية هيغز 2)', specialtyId: 'phys_m2_theo', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الأول (S1)', category: 'decouvert', hours: '3h00' },
  { id: 'sub_phys_m2_the_entre', name: 'Entrepreneuriat, Innovation et Startup (إنشاء وإدارة شركات البرمجيات والحساب العلمي والشركات النا)', specialtyId: 'phys_m2_theo', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'transversal', hours: '1h30' },

  // --- M1- Physique Médicale ---
  { id: 'sub_phys_m1_med_rad', name: 'Physique des Radiations I (فيزياء الإشعاعات 1)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_med_diag', name: 'Physique de la radiologie diagnostique (فيزياء الأشعة التشخيصية)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_med_prot', name: 'Radioprotection (الوقاية من الإشعاع)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },

  { id: 'sub_phys_m1_med_rad2', name: 'Physique des Radiations II (فيزياء الإشعاعات 2)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_med_diag2', name: 'Physique de la radiologie diagnostique II (فيزياء الأشعة التشخيصية 2)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours', 'tp'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_med_dos', name: 'Dosimétrie des radiations (قياس الجرعات الإشعاعية)', specialtyId: 'phys_m1_med', departmentId: 'physics', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },

  // --- M2- Physique Médicale ---
  { id: 'sub_phys_m2_med_onco', name: 'Physique de la radio-oncologie (فيزياء علاج الأورام بالإشعاع)', specialtyId: 'phys_m2_med', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_med_nuc', name: 'Physique de la médecine nucléaire (فيزياء الطب النووي)', specialtyId: 'phys_m2_med', departmentId: 'physics', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_med_bio', name: 'Radiobiologie (البيولوجيا الإشعاعية)', specialtyId: 'phys_m2_med', departmentId: 'physics', allowedTypes: ['cours', 'td', 'tp'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },

  // --- M1- Physique Énergétique ---
  { id: 'sub_phys_m1_eng_transfert', name: 'Transfert de chaleur et de masse (انتقال الحرارة والكتلة)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_eng_semi', name: 'Physique des semi-conducteurs avancée (فيزياء أشباه الموصلات المتقدمة)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_eng_aero', name: 'Aérodynamique (الديناميكا الهوائية)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },

  { id: 'sub_phys_m1_eng_conv', name: 'Conversion Photovoltaïque (التحويل الكهروضوئي)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_eng_thermo', name: 'Thermodynamique avancée (الديناميكا الحرارية المتقدمة)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_eng_eol', name: 'Energie éolienne et hydraulique (طاقة الرياح والمياه)', specialtyId: 'phys_m1_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },

  // --- M2- Physique Énergétique ---
  { id: 'sub_phys_m2_eng_hydro', name: 'Hydrogène vert : Production et applications (الهيدروجين الأخضر وسياقاته)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m2_eng_mater', name: 'Matériaux fonctionnels pour l’énergie (المواد الوظيفية للطاقة)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_eng_bio', name: 'Bioénergétique (الطاقة الحيوية)', specialtyId: 'phys_m2_energ', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },

  // --- M1- Physique Photovoltaïque ---
  { id: 'sub_phys_m1_pho_mat', name: 'Physique des Matériaux pour les photovoltaïques (فيزياء مواد الكهروضوئيات)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_pho_thermo', name: 'Thermodynamique et Transferts de Chaleur (الديناميكا الحرارية وانتقال الحرارة)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_pho_em', name: 'Électromagnétisme et Optique (الكهرومغناطيسية والبصريات)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },

  { id: 'sub_phys_m1_pho_chem', name: 'Chimie des Matériaux pour les photovoltaïques (كيمياء مواد الكهروضوئيات)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_pho_cell', name: 'Physique des Cellules Photovoltaïques (فيزياء الخلايا الكهروضوئية)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_pho_elec', name: 'Électronique de Puissance et Systèmes de Conversion (إلكترونيات القدرة ونظم التحويل)', specialtyId: 'phys_m1_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },

  // --- M2- Physique Photovoltaïque ---
  { id: 'sub_phys_m2_pho_tech', name: 'Technologies Photovoltaïques Avancées (تقنيات الكهروضوئيات المتقدمة)', specialtyId: 'phys_m2_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_pho_stock', name: 'Systèmes Photovoltaïques et Stockage d’Énergie (نظم الكهروضوئيات وتخزين الطاقة)', specialtyId: 'phys_m2_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_pho_econ', name: 'Économie et Gestion de Projets Énergétiques (اقتصاد وإدارة مشاريع الطاقة)', specialtyId: 'phys_m2_photo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },

  // --- M1- Physique Météorologique ---
  { id: 'sub_phys_m1_met_atmo', name: 'Physique de l’atmosphère (فيزياء الغلاف الجوي)', specialtyId: 'phys_m1_met', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_met_dyn', name: 'Dynamique de l’atmosphère 1 (ديناميكا الغلاف الجوي 1)', specialtyId: 'phys_m1_met', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_met_syn', name: 'Météorologie synoptique 1 (الأرصاد الجوية الإجمالية 1)', specialtyId: 'phys_m1_met', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },

  { id: 'sub_phys_m1_met_cloud', name: 'Physique des nuages et précipitation (فيزياء السحب والتساقط)', specialtyId: 'phys_m1_met', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_met_dyn2', name: 'Dynamique de l’atmosphère 2 (ديناميكا الغلاف الجوي 2)', specialtyId: 'phys_m1_met', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_met_rad', name: 'Rayonnement et télédétection (الإشعاع والاستشعار عن بعد)', specialtyId: 'phys_m1_met', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },

  // --- M2- Physique Météorologique ---
  { id: 'sub_phys_m2_met_physico', name: 'Physicochemie de l’atmosphère (الكيمياء الفيزيائية للغلاف الجوي)', specialtyId: 'phys_m2_met', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_met_clim', name: 'Climatologie physique (علم المناخ الفيزيائي)', specialtyId: 'phys_m2_met', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m2_met_layer', name: 'Couche limite atmosphérique (الطبقة الحدودية للغلاف الجوي)', specialtyId: 'phys_m2_met', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },

  // --- M1- Physique Théorique ---
  { id: 'sub_phys_m1_the_mq1', name: 'Mécanique Quantique Approfondie 1 (ميكانيكا الكم المعمقة 1)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_the_tqc1', name: 'Théorie Quantique des Champs 1 (نظرية الحقل الكمي 1)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_the_stat1', name: 'Physique Statistique Quantique 1 (الفيزياء الإحصائية الكمية 1)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },

  { id: 'sub_phys_m1_the_mq2', name: 'Mécanique Quantique Approfondie 2 (ميكانيكا الكم المعمقة 2)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m1_the_tqc2', name: 'Théorie Quantique des Champs 2 (نظرية الحقل الكمي 2)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m1_the_gr', name: 'Relativité générale (النسبية العامة)', specialtyId: 'phys_m1_theo', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الثاني (S2)', category: 'fondamentale', hours: '3h00' },

  // --- M2- Physique Théorique ---
  { id: 'sub_phys_m2_the_plasma', name: 'Etude des plasmas (دراسة البلازما)', specialtyId: 'phys_m2_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '4h30' },
  { id: 'sub_phys_m2_the_cosmo', name: 'Cosmologie (علم الكونيات)', specialtyId: 'phys_m2_theo', departmentId: 'physics', allowedTypes: ['cours'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' },
  { id: 'sub_phys_m2_the_nuc', name: 'Structure Nucléaire (البنية النووية)', specialtyId: 'phys_m2_theo', departmentId: 'physics', allowedTypes: ['cours', 'td'], semester: 'السداسي الأول (S1)', category: 'fondamentale', hours: '3h00' }
];

// Official List of Kasdi Merbah University Faculty ( restrict entry to these accounts )
// No three-word system, strictly Name & Surname representing official collegiate roster extracted from PDF
export const OFFICIAL_TEACHERS = [
  // Page 1
  { id: 't_prof_1', name: 'سعيدي مختار', grade: 'prof', email: 'm.saidi@univ-ouargla.dz' },
  { id: 't_prof_2', name: 'حسين دندوقي', grade: 'prof', email: 'h.dandouki@univ-ouargla.dz' },
  { id: 't_prof_3', name: 'حجاج محمد', grade: 'prof', email: 'm.hadjadj@univ-ouargla.dz' },
  { id: 't_prof_4', name: 'ذوادي علي', grade: 'prof', email: 'a.douadi@univ-ouargla.dz' },
  { id: 't_prof_5', name: 'موساوي ياسين', grade: 'prof', email: 'y.moussaoui@univ-ouargla.dz' },
  { id: 't_prof_6', name: 'لزهر بشكي', grade: 'prof', email: 'l.bachki@univ-ouargla.dz' },
  { id: 't_prof_7', name: 'دقموش مسعودة', grade: 'prof', email: 'm.dekmouche@univ-ouargla.dz' },
  { id: 't_prof_8', name: 'رحماني زهور', grade: 'prof', email: 'z.rahmani@univ-ouargla.dz' },
  { id: 't_prof_9', name: 'مسارة ونيسة', grade: 'prof', email: 'w.massara@univ-ouargla.dz' },
  { id: 't_prof_10', name: 'رحيم أم الخير', grade: 'prof', email: 'o.rahim@univ-ouargla.dz' },
  { id: 't_prof_11', name: 'بالفار محمد الأخضر', grade: 'prof', email: 'm.belfar@univ-ouargla.dz' },
  { id: 't_prof_12', name: 'عطية سالم', grade: 'prof', email: 's.attia@univ-ouargla.dz' },
  { id: 't_prof_13', name: 'زاوي منال', grade: 'prof', email: 'm.zaoui@univ-ouargla.dz' },
  { id: 't_prof_14', name: 'عبد القادر حاج سعيد', grade: 'prof', email: 'a.hadjsaid@univ-ouargla.dz' },
  { id: 't_mca_15', name: 'بن منين عبد القادر', grade: 'mca', email: 'a.benmenine@univ-ouargla.dz' },
  { id: 't_mca_16', name: 'زغدي سعد', grade: 'mca', email: 's.zeghdi@univ-ouargla.dz' },
  { id: 't_mca_17', name: 'هادف الدراجي', grade: 'mca', email: 'd.hadef@univ-ouargla.dz' },
  { id: 't_mca_18', name: 'علاوي مسعودة', grade: 'mca', email: 'm.allaoui@univ-ouargla.dz' },
  { id: 't_mca_19', name: 'زخرّي لويزة', grade: 'mca', email: 'l.zekri@univ-ouargla.dz' },
  { id: 't_mca_20', name: 'حمادة جميلة', grade: 'mca', email: 'dj.hamada@univ-ouargla.dz' },
  { id: 't_mca_21', name: 'مصطفى بن علي', grade: 'mca', email: 'm.benali@univ-ouargla.dz' },
  { id: 't_mca_22', name: 'مخلفي طارق', grade: 'mca', email: 't.mekhelfi@univ-ouargla.dz' },
  { id: 't_mca_23', name: 'نجيمي محمد السعيد', grade: 'mca', email: 'm.nadjimi@univ-ouargla.dz' },
  { id: 't_mca_24', name: 'علاوي عبد الفتاح', grade: 'mca', email: 'a.allaoui@univ-ouargla.dz' },
  { id: 't_mca_25', name: 'خضرة مقدم', grade: 'mca', email: 'm.khadra@univ-ouargla.dz' },
  { id: 't_mca_26', name: 'زروقي حياة', grade: 'mca', email: 'h.zarouki@univ-ouargla.dz' },
  { id: 't_mca_27', name: 'مزوز ميهوب', grade: 'mca', email: 'm.mezouz@univ-ouargla.dz' },
  { id: 't_mca_28', name: 'شاوش خولة', grade: 'mca', email: 'kh.chaouche@univ-ouargla.dz' },

  // Page 2
  { id: 't_maa_29', name: 'سعيدات مصطفى', grade: 'maa', email: 'm.saidat@univ-ouargla.dz' },
  { id: 't_prof_30', name: 'بلخير دادة موسى', grade: 'prof', email: 'd.belkhir@univ-ouargla.dz' },
  { id: 't_prof_31', name: 'خلفاوي فتحي', grade: 'prof', email: 'f.khalfawi@univ-ouargla.dz' },
  { id: 't_prof_32', name: 'بوقطاية حمزة', grade: 'prof', email: 'h.bougataia@univ-ouargla.dz' },
  { id: 't_prof_33', name: 'بوكراع اعمر', grade: 'prof', email: 'a.boukraa@univ-ouargla.dz' },
  { id: 't_prof_34', name: 'شيحي إسماعيل', grade: 'prof', email: 'i.chihi@univ-ouargla.dz' },
  { id: 't_prof_35', name: 'غرياني رشيد', grade: 'prof', email: 'r.gheriani@univ-ouargla.dz' },
  { id: 't_prof_36', name: 'بوغالي سليمان', grade: 'prof', email: 's.boughali@univ-ouargla.dz' },
  { id: 't_prof_37', name: 'بشكي جمال', grade: 'prof', email: 'dj.bachki@univ-ouargla.dz' },
  { id: 't_prof_38', name: 'دويس السعيد', grade: 'prof', email: 's.douis@univ-ouargla.dz' },
  { id: 't_prof_39', name: 'ستو نور الدين', grade: 'prof', email: 'n.settou@univ-ouargla.dz' },
  { id: 't_prof_40', name: 'بابا حني أم الخير', grade: 'prof', email: 'o.babaheni@univ-ouargla.dz' },
  { id: 't_prof_41', name: 'شهرة ثورية', grade: 'prof', email: 'th.chohra@univ-ouargla.dz' },
  { id: 't_prof_42', name: 'بن الزائر هجرية', grade: 'prof', email: 'h.benelzair@univ-ouargla.dz' },
  { id: 't_prof_43', name: 'محمدي لزهر', grade: 'prof', email: 'l.mohammedi@univ-ouargla.dz' },
  { id: 't_prof_44', name: 'خوجة الأمين', grade: 'prof', email: 'a.khouidja@univ-ouargla.dz' },
  { id: 't_prof_45', name: 'بن مبروك لزهر', grade: 'prof', email: 'l.benmabrouk@univ-ouargla.dz' },
  { id: 't_prof_46', name: 'كمال الدين عيادي', grade: 'prof', email: 'k.ayadi@univ-ouargla.dz' },
  { id: 't_prof_47', name: 'معريف ياسين', grade: 'prof', email: 'y.maarif@univ-ouargla.dz' },
  { id: 't_prof_48', name: 'بلعكروم كريمة', grade: 'prof', email: 'k.belakroum@univ-ouargla.dz' },
  { id: 't_mcb_49', name: 'محسن حسين', grade: 'mcb', email: 'h.mohsen@univ-ouargla.dz' },
  { id: 't_mcb_50', name: 'عاشوري عبد الرحيم', grade: 'mcb', email: 'a.achouri@univ-ouargla.dz' },
  { id: 't_mcb_51', name: 'بن طويلة عمر', grade: 'mcb', email: 'o.benmouila@univ-ouargla.dz' },
  { id: 't_mcb_52', name: 'قريشة سليمة', grade: 'mcb', email: 's.kricha@univ-ouargla.dz' },
  { id: 't_mcb_53', name: 'بالحاج محمد مصطفى', grade: 'mcb', email: 'm.belhadj@univ-ouargla.dz' },
  { id: 't_mcb_54', name: 'سوداني محمد البار', grade: 'mcb', email: 'm.soudani@univ-ouargla.dz' },
  { id: 't_mcb_55', name: 'تليلي صالح', grade: 'mcb', email: 's.tlili@univ-ouargla.dz' },
  { id: 't_mcb_56', name: 'سفيان بن حميدة', grade: 'mcb', email: 's.benhamida@univ-ouargla.dz' },

  // Page 3
  { id: 't_mcb_57', name: 'آمال نعام', grade: 'mcb', email: 'a.naam@univ-ouargla.dz' },
  { id: 't_mcb_58', name: 'بوراوي حازم', grade: 'mcb', email: 'h.bouraoui@univ-ouargla.dz' },
  { id: 't_mcb_59', name: 'بالغيثار الحاج بالبشير', grade: 'mcb', email: 'b.balbshir@univ-ouargla.dz' },
  { id: 't_mcb_60', name: 'عطوي محمد', grade: 'mcb', email: 'm.atoui@univ-ouargla.dz' },
  { id: 't_mcb_61', name: 'زهية عياط', grade: 'mcb', email: 'z.ayat@univ-ouargla.dz' },
  { id: 't_mcb_62', name: 'خوجة السبتي', grade: 'mcb', email: 's.khouidja@univ-ouargla.dz' },
  { id: 't_mcb_63', name: 'بن بلقاسم خلف الله', grade: 'mcb', email: 'kh.benbelkacem@univ-ouargla.dz' },
  { id: 't_mcb_64', name: 'فقيه عبد العالي', grade: 'mcb', email: 'a.fekih@univ-ouargla.dz' },
  { id: 't_mcb_65', name: 'نويوه بلسم', grade: 'mcb', email: 'b.nouioua@univ-ouargla.dz' },
  { id: 't_mcb_66', name: 'منصري عبد المالك', grade: 'mcb', email: 'a.mansouri@univ-ouargla.dz' },
  { id: 't_mcb_67', name: 'زندي أسماء', grade: 'mcb', email: 'a.zendi@univ-ouargla.dz' },
  { id: 't_mcb_68', name: 'حسين إيمان', grade: 'mcb', email: 'i.hocine@univ-ouargla.dz' },
  { id: 't_mcb_69', name: 'لمقدم سومية', grade: 'mcb', email: 's.lemokadem@univ-ouargla.dz' },
  { id: 't_mcb_70', name: 'خياري ليلى', grade: 'mcb', email: 'l.khiari@univ-ouargla.dz' },
  { id: 't_mcb_71', name: 'تحتة محمد', grade: 'mcb', email: 'm.tahta@univ-ouargla.dz' },
  { id: 't_maa_72', name: 'الزين عبد الله', grade: 'maa', email: 'a.zine@univ-ouargla.dz' },
  { id: 't_maa_73', name: 'بن زاهي يوسف', grade: 'maa', email: 'y.benzahi@univ-ouargla.dz' },
  { id: 't_maa_74', name: 'بوعنان رابح', grade: 'maa', email: 'r.bouanan@univ-ouargla.dz' },
  { id: 't_maa_75', name: 'دريد مصطفى', grade: 'maa', email: 'm.derid@univ-ouargla.dz' },
  { id: 't_maa_76', name: 'خليفة صالحي', grade: 'maa', email: 's.khelifa@univ-ouargla.dz' },
  { id: 't_mab_77', name: 'بوستة لخضر', grade: 'mab', email: 'l.boussetta@univ-ouargla.dz' },
  { id: 't_mab_78', name: 'محمد الخامس تيجاني', grade: 'mab', email: 'kh.tidjani@univ-ouargla.dz' },
  { id: 't_prof_79', name: 'شاشة أحمد جمال', grade: 'prof', email: 'a.chacha@univ-ouargla.dz' },
  { id: 't_prof_80', name: 'مفلاح مبروك', grade: 'prof', email: 'm.meflah@univ-ouargla.dz' },
  { id: 't_prof_81', name: 'مرابط إسماعيل', grade: 'prof', email: 'i.morabet@univ-ouargla.dz' },
  { id: 't_mca_82', name: 'قرفي عمارة', grade: 'mca', email: 'a.guerfi@univ-ouargla.dz' },
  { id: 't_mca_83', name: 'سعيد محمد السعيد', grade: 'mca', email: 'ms.said@univ-ouargla.dz' },
  { id: 't_mca_84', name: 'غزال عبد الرزاق', grade: 'mca', email: 'a.ghazal@univ-ouargla.dz' },

  // Page 4
  { id: 't_mcb_85', name: 'بن السايح عبد الله', grade: 'mcb', email: 'a.benelsayeh@univ-ouargla.dz' },
  { id: 't_mcb_86', name: 'قربوصة ياسين', grade: 'mcb', email: 'y.garboussa@univ-ouargla.dz' },
  { id: 't_mca_87', name: 'أعمارة عبد القادر', grade: 'mca', email: 'a.amara@univ-ouargla.dz' },
  { id: 't_mcb_88', name: 'بادية سليم', grade: 'mcb', email: 's.badia@univ-ouargla.dz' },
  { id: 't_mcb_89', name: 'طلاب ابراهيم', grade: 'mcb', email: 'i.taleb@univ-ouargla.dz' },
  { id: 't_mcb_90', name: 'مزابية محمد الهادي', grade: 'mcb', email: 'h.mzabia@univ-ouargla.dz' },
  { id: 't_mcb_91', name: 'قويدري محمد', grade: 'mcb', email: 'm.kouidri@univ-ouargla.dz' },
  { id: 't_mcb_92', name: 'جلول زيان', grade: 'mcb', email: 'z.djelloul@univ-ouargla.dz' },
  { id: 't_mcb_93', name: 'عسيلة مصطفى', grade: 'mcb', email: 'm.assila@univ-ouargla.dz' },
  { id: 't_mcb_94', name: 'بوعاد عيسى', grade: 'mcb', email: 'i.bouad@univ-ouargla.dz' },
  { id: 't_mcb_95', name: 'باحيو محمد الأمين', grade: 'mcb', email: 'm.bahio@univ-ouargla.dz' },
  { id: 't_mcb_96', name: 'مدي فطيمة', grade: 'mcb', email: 'f.meddi@univ-ouargla.dz' },
  { id: 't_mcb_97', name: 'كليش كلثوم', grade: 'mcb', email: 'k.kelich@univ-ouargla.dz' },
  { id: 't_mcb_98', name: 'هيشار صليحة', grade: 'mcb', email: 's.hichar@univ-ouargla.dz' },
  { id: 't_mcb_99', name: 'ميطو إبراهيم', grade: 'mcb', email: 'i.mitou@univ-ouargla.dz' },
  { id: 't_mcb_100', name: 'راضية بن إبراهيم', grade: 'mcb', email: 'r.benibrahim@univ-ouargla.dz' },
  { id: 't_mcb_101', name: 'مصطفى عبد الوهاب صويلح', grade: 'mcb', email: 'm.souilah@univ-ouargla.dz' },
  { id: 't_mcb_102', name: 'عمرية حنان', grade: 'mcb', email: 'h.omria@univ-ouargla.dz' },
  { id: 't_mcb_103', name: 'الصادق عثماني', grade: 'mcb', email: 'o.essadek@univ-ouargla.dz' },
  { id: 't_maa_104', name: 'قطي محمد', grade: 'maa', email: 'm.kotti@univ-ouargla.dz' },
  { id: 't_maa_105', name: 'عمير بلخير', grade: 'maa', email: 'b.amir@univ-ouargla.dz' },
  { id: 't_maa_106', name: 'منسول ابراهيم', grade: 'maa', email: 'i.mansoul@univ-ouargla.dz' },
  { id: 't_mab_107', name: 'بن موسى محمد الطيب', grade: 'mab', email: 'm.benmoussa@univ-ouargla.dz' },
  { id: 't_mcb_108', name: 'ريحانة رزاق بعرة', grade: 'mcb', email: 'r.rezag@univ-ouargla.dz' },
  { id: 't_mcb_109', name: 'حواء طبيب', grade: 'mcb', email: 'h.tabib@univ-ouargla.dz' },
  { id: 't_mab_110', name: 'جمعة مسعودي', grade: 'mab', email: 'm.djouma@univ-ouargla.dz' },
  { id: 't_maa_111', name: 'بوعزيز مفيدة', grade: 'maa', email: 'm.bouaziz@univ-ouargla.dz' },
  { id: 't_maa_112', name: 'إلياس لشهب', grade: 'maa', email: 'i.lacheheb@univ-ouargla.dz' }
];

// Prepopulated selections matching workload constraints (cleared to be absolutely empty by default)
export const PREPOPULATED_SELECTIONS: TeacherSelection[] = [];
