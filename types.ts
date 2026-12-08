/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type SubjectId =
  | 'biology'
  | 'computer'
  | 'physics'
  | 'chemistry'
  | 'mathematics'
  | 'english'
  | 'urdu'
  | 'islamiat'
  | 'pakstudies';

export type SyllabusMode = 'full' | 'smart';

export type AppSection =
  | 'home'
  | 'subjects'
  | 'mcqs'
  | 'past-papers'
  | 'guess-papers'
  | 'books-lectures'
  | 'smart-syllabus'
  | 'school-work';

export interface DefinitionItem {
  term: string;
  definition: string;
  formulaOrExample?: string;
  isSmartSyllabus?: boolean;
}

export interface QuestionItem {
  id: string;
  question: string;
  answer: string;
  tag: 'Exercise Q' | 'BISE Repeated' | 'Important' | 'Conceptual';
  boardYear?: string;
  isSmartSyllabus?: boolean;
}

export interface McqItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  isSmartSyllabus?: boolean;
  boardTag?: string;
}

export interface SolvedExerciseItem {
  exerciseNumber: string;
  title: string;
  solutionSummary: string;
  steps: string[];
  isSmartSyllabus?: boolean;
}

export interface VideoLectureItem {
  id: string;
  title: string;
  duration: string;
  instructor: string;
  topics: string[];
  keyTakeaways: string[];
  youtubeSearchQuery: string;
}

export interface ChapterData {
  id: string;
  number: number;
  title: string;
  subtitle?: string;
  smartSyllabusStatus: 'Full Included' | 'Smart Selected' | 'Core Only';
  smartSyllabusTopics: string[];
  deletedTopics: string[];
  estimatedTime: string;
  boardWeightage: string;
  notes: {
    heading: string;
    points: string[];
  }[];
  definitions: DefinitionItem[];
  shortQuestions: QuestionItem[];
  longQuestions: QuestionItem[];
  solvedExercises: SolvedExerciseItem[];
  mcqs: McqItem[];
  pastPaperQuestions: {
    year: string;
    board: string;
    type: 'Short' | 'Long' | 'MCQ';
    question: string;
  }[];
  lectures: VideoLectureItem[];
}

export interface SubjectData {
  id: SubjectId;
  name: string;
  urduTitle?: string;
  code: string;
  group: 'Science Group' | 'Compulsory';
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  totalMarks: number;
  objectiveMarks: number;
  subjectiveMarks: number;
  practicalMarks?: number;
  description: string;
  chapters: ChapterData[];
  pairingScheme: {
    section: string;
    details: string;
  }[];
  bookInfo: {
    publisher: string;
    mediums: string[];
    edition: string;
    totalPages: number;
    officialUrl: string;
  };
}

export interface PastPaperDoc {
  id: string;
  subjectId: SubjectId;
  subjectName: string;
  board: 'BISE Lahore' | 'BISE Gujranwala' | 'BISE Rawalpindi' | 'BISE Multan' | 'BISE Faisalabad';
  year: number;
  group: 'Group I (Morning)' | 'Group II (Evening)';
  totalMarks: number;
  timeAllowed: string;
  objectiveSection: {
    question: string;
    options: string[];
    answerIndex: number;
  }[];
  shortQuestionsSection: {
    partTitle: string;
    attemptInstruction: string;
    questions: { q: string; sol: string }[];
  }[];
  longQuestionsSection: {
    attemptInstruction: string;
    questions: { qNo: string; partA: string; partB: string; outline: string }[];
  }[];
}

export interface GuessPaperDoc {
  id: string;
  subjectId: SubjectId;
  subjectName: string;
  session: string;
  accuracyNote: string;
  topMcqs: string[];
  mustDoShortQuestions: string[];
  expectedLongQuestions: string[];
  highYieldChapters: string[];
}

export interface SchoolTask {
  id: string;
  title: string;
  subjectId: SubjectId;
  type: 'Homework' | 'Test Prep' | 'Assignment' | 'Revision';
  dueDate: string;
  completed: boolean;
  notes?: string;
}