/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Category = 'natural_science' | 'engineering' | 'economics' | 'literary';

export type BacStream = 
  | 'علوم تجريبية' 
  | 'رياضيات' 
  | 'تقني رياضي' 
  | 'تسيير واقتصاد' 
  | 'آداب وفلسفة' 
  | 'لغات أجنبية';

export interface Specialization {
  id: string;
  name: string;
  category: Category;
  description: string;
  studyDuration: string;
  requiredStreams: BacStream[];
  minScoreRequired: number; // Approximate min Bac average
  careerPaths: string[];
  topUniversities: string[];
  keySubjects: string[];
  difficulty: 'سهل' | 'متوسط' | 'صعب' | 'تحدي عالٍ';
  demandRate: 'منخفض' | 'متوسط' | 'مرتفع' | 'مرتفع جداً';
}

export interface School {
  id: string;
  name: string;
  abbreviation: string;
  location: string;
  description: string;
  specialties: string[];
  admissionConditions: string;
  duration: string;
  demandRate: 'مرتفع' | 'مرتفع جداً';
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'registrations' | 'choices' | 'system' | 'general';
}
