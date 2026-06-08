/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type DepartmentId = 'math' | 'physics' | 'chemistry' | 'common_core';

export interface Department {
  id: DepartmentId;
  name: string;
  nameEn: string;
  color: string;
  badgeColor: string;
  icon: string;
}

export interface Specialty {
  id: string;
  name: string;
  departmentId: DepartmentId;
  level: 'ليسانس' | 'ماستر' | 'جذع مشترك';
}

export type SessionType = 'cours' | 'td' | 'tp';
export type SubjectCategory = 'fondamentale' | 'methodologie' | 'decouvert' | 'transversal';

export interface Subject {
  id: string;
  name: string;
  specialtyId: string;
  departmentId: DepartmentId;
  allowedTypes: SessionType[];
  semester: 'السداسي الأول (S1)' | 'السداسي الثاني (S2)';
  category: SubjectCategory;
  hours?: string; // Estimated weekly volume
}

export interface Teacher {
  id: string;
  name: string;
  grade: string;
  email: string;
}

export interface TeacherSelection {
  id: string;
  teacherName: string;
  teacherEmail: string;
  teacherPhone?: string;
  teacherGrade: string;
  departmentId: DepartmentId;
  specialtyId: string;
  subjectId: string;
  sessionTypes: SessionType[];
  sessionCounts: { [key in SessionType]?: number }; // Map indicating quantity of sessions chosen per type (e.g. { cours: 1, td: 2 })
  academicYear: string;
  notes?: string;
  createdAt: string;
  status?: 'approved' | 'rejected' | 'pending';
}

export interface GradeOption {
  value: string;
  label: string;
}
