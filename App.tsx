/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  CheckSquare,
  FileText,
  Sparkles,
  PlayCircle,
  ClipboardList,
  Search,
  GraduationCap,
  Award,
  ArrowRight,
  Menu,
  X,
  CheckCircle2,
  BookCopy,
  Layers,
  Clock,
  Palette,
} from 'lucide-react';
import { allSubjects, defaultSchoolTasks } from './data';
import { AppSection, SchoolTask, SubjectId, SyllabusMode } from './types';
import { SubjectExplorer } from './components/SubjectExplorer';
import { ObjectiveMcqHub } from './components/ObjectiveMcqHub';
import { SmartSyllabusHub } from './components/SmartSyllabusHub';
import { PastAndGuessPapersHub } from './components/PastAndGuessPapersHub';
import { BooksAndLecturesHub } from './components/BooksAndLecturesHub';
import { SchoolWorkPlanner } from './components/SchoolWorkPlanner';

const STORAGE_COMPLETED_KEY = 'class9_completed_chapters_v1';
const STORAGE_TASKS_KEY = 'class9_school_tasks_v1';
const STORAGE_THEME_KEY = 'class9_color_theme_v1';

type ThemeKey = 'emerald' | 'sapphire' | 'gold' | 'crimson';

const THEME_CONFIG: Record<
  ThemeKey,
  {
    label: string;
    swatch: string;
    pageBg: string;
    headerAccent: string;
    heroBg: string;
    primaryBtn: string;
    navActive: string;
    badgeBg: string;
    progressBar: string;
  }
> = {
  emerald: {
    label: 'Emerald Royal',
    swatch: 'bg-emerald-500',
    pageBg: 'bg-[#F3FAF7]',
    headerAccent: 'border-emerald-200/80',
    heroBg: 'bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900',
    primaryBtn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    navActive: 'bg-emerald-600 text-white shadow-sm',
    badgeBg: 'bg-emerald-100 text-emerald-800',
    progressBar: 'bg-emerald-600',
  },
  sapphire: {
    label: 'Sapphire Blue',
    swatch: 'bg-indigo-600',
    pageBg: 'bg-[#F2F6FF]',
    headerAccent: 'border-indigo-200/80',
    heroBg: 'bg-gradient-to-br from-blue-950 via-indigo-900 to-slate-900',
    primaryBtn: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    navActive: 'bg-indigo-600 text-white shadow-sm',
    badgeBg: 'bg-indigo-100 text-indigo-800',
    progressBar: 'bg-indigo-600',
  },
  gold: {
    label: 'Royal Gold',
    swatch: 'bg-amber-500',
    pageBg: 'bg-[#FBF8F1]',
    headerAccent: 'border-amber-200/80',
    heroBg: 'bg-gradient-to-br from-stone-950 via-amber-950 to-slate-900',
    primaryBtn: 'bg-amber-600 hover:bg-amber-700 text-white',
    navActive: 'bg-amber-600 text-white shadow-sm',
    badgeBg: 'bg-amber-100 text-amber-900',
    progressBar: 'bg-amber-600',
  },
  crimson: {
    label: 'Ruby Scholar',
    swatch: 'bg-rose-600',
    pageBg: 'bg-[#FDF5F7]',
    headerAccent: 'border-rose-200/80',
    heroBg: 'bg-gradient-to-br from-rose-950 via-slate-900 to-indigo-950',
    primaryBtn: 'bg-rose-600 hover:bg-rose-700 text-white',
    navActive: 'bg-rose-600 text-white shadow-sm',
    badgeBg: 'bg-rose-100 text-rose-800',
    progressBar: 'bg-rose-600',
  },
};

const SUBJECT_TOP_BAR: Record<string, string> = {
  emerald: 'from-emerald-500 to-teal-500',
  indigo: 'from-indigo-500 to-blue-500',
  amber: 'from-amber-500 to-orange-500',
  cyan: 'from-cyan-500 to-sky-500',
  violet: 'from-violet-500 to-purple-500',
  rose: 'from-rose-500 to-pink-500',
  teal: 'from-teal-500 to-emerald-500',
  green: 'from-green-500 to-emerald-600',
  orange: 'from-orange-500 to-amber-600',
};

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>('biology');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('bio-1');
  const [syllabusMode, setSyllabusMode] = useState<SyllabusMode>('full');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [themeKey, setThemeKey] = useState<ThemeKey>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY) as ThemeKey | null;
      return saved && THEME_CONFIG[saved] ? saved : 'emerald';
    } catch {
      return 'emerald';
    }
  });
  const theme = THEME_CONFIG[themeKey];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_THEME_KEY, themeKey);
    } catch {
      // ignore
    }
  }, [themeKey]);

  const [completedChapters, setCompletedChapters] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_COMPLETED_KEY);
      return saved ? JSON.parse(saved) : ['bio-1', 'math-1'];
    } catch {
      return ['bio-1', 'math-1'];
    }
  });

  const [tasks, setTasks] = useState<SchoolTask[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TASKS_KEY);
      return saved ? JSON.parse(saved) : defaultSchoolTasks;
    } catch {
      return defaultSchoolTasks;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(completedChapters));
    } catch {
      // ignore storage errors
    }
  }, [completedChapters]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TASKS_KEY, JSON.stringify(tasks));
    } catch {
      // ignore storage errors
    }
  }, [tasks]);

  const toggleChapterComplete = (chapterId: string) => {
    setCompletedChapters((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleOpenChapter = (subjectId: SubjectId, chapterId: string) => {
    setSelectedSubjectId(subjectId);
    setSelectedChapterId(chapterId);
    setActiveSection('subjects');
    setSearchOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSubject = (subjectId: SubjectId) => {
    const sub = allSubjects.find((s) => s.id === subjectId);
    if (sub && sub.chapters.length > 0) {
      handleOpenChapter(subjectId, sub.chapters[0].id);
    }
  };

  const addTask = (task: Omit<SchoolTask, 'id' | 'completed'>) => {
    setTasks((prev) => [
      {
        ...task,
        id: `task-${Date.now()}`,
        completed: false,
      },
      ...prev,
    ]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const matches: {
      subjectId: SubjectId;
      subjectName: string;
      chapterId: string;
      chapterNumber: number;
      chapterTitle: string;
      matchHint: string;
    }[] = [];

    allSubjects.forEach((sub) => {
      sub.chapters.forEach((ch) => {
        const titleMatch =
          ch.title.toLowerCase().includes(q) || sub.name.toLowerCase().includes(q);
        const defMatch = ch.definitions.find(
          (d) => d.term.toLowerCase().includes(q) || d.definition.toLowerCase().includes(q)
        );
        const qMatch = ch.shortQuestions.find(
          (sq) => sq.question.toLowerCase().includes(q) || sq.answer.toLowerCase().includes(q)
        );
        const mcqMatch = ch.mcqs.find((m) => m.question.toLowerCase().includes(q));

        if (titleMatch || defMatch || qMatch || mcqMatch) {
          matches.push({
            subjectId: sub.id,
            subjectName: sub.name,
            chapterId: ch.id,
            chapterNumber: ch.number,
            chapterTitle: ch.title,
            matchHint: defMatch
              ? `Definition: ${defMatch.term}`
              : qMatch
              ? `Question: ${qMatch.question.slice(0, 60)}...`
              : mcqMatch
              ? `MCQ: ${mcqMatch.question.slice(0, 60)}...`
              : 'Chapter Match',
          });
        }
      });
    });

    return matches.slice(0, 12);
  }, [searchQuery]);

  const totalChaptersCount = allSubjects.reduce((acc, s) => acc + s.chapters.length, 0);
  const totalMcqsCount = allSubjects.reduce(
    (acc, s) => acc + s.chapters.reduce((cAcc, c) => cAcc + c.mcqs.length, 0),
    0
  );

  const navItems: { id: AppSection; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'subjects', label: 'Subjects & Notes' },
    { id: 'mcqs', label: 'Objective MCQs' },
    { id: 'past-papers', label: 'Past & Guess Papers' },
    { id: 'books-lectures', label: 'Books & Videos' },
    { id: 'smart-syllabus', label: 'Smart Syllabus' },
    { id: 'school-work', label: 'School Work' },
  ];

  const navigateTo = (sec: AppSection) => {
    setActiveSection(sec);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen flex flex-col ${theme.pageBg} text-ink-900 transition-colors duration-300`}>
      {/* Top Sticky Navbar */}
      <header className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b ${theme.headerAccent} shadow-xs no-print`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 text-left shrink-0"
          >
            <div className={`w-9 h-9 rounded-xl ${theme.primaryBtn} flex items-center justify-center shadow-sm`}>
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm sm:text-base text-slate-900 leading-tight flex items-center gap-1.5">
                <span>Faheem Bhatti</span>
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${theme.badgeBg}`}>Class 9th</span>
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                Punjab Board Study Hub
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active =
                activeSection === item.id ||
                (item.id === 'past-papers' && activeSection === 'guess-papers');
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    active
                      ? theme.navActive
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Theme Switcher, Search & Mobile Menu */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => setThemeOpen(!themeOpen)}
                className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                title="Change Website Color Theme"
              >
                <span className={`w-3 h-3 rounded-full ${theme.swatch}`} />
                <Palette className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Color</span>
              </button>
              {themeOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl border border-slate-200 shadow-xl p-2 z-50">
                  <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Choose Color Theme
                  </div>
                  {(Object.keys(THEME_CONFIG) as ThemeKey[]).map((k) => {
                    const t = THEME_CONFIG[k];
                    return (
                      <button
                        key={k}
                        onClick={() => {
                          setThemeKey(k);
                          setThemeOpen(false);
                        }}
                        className={`w-full text-left px-2.5 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                          themeKey === k ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className={`w-3.5 h-3.5 rounded-full ${t.swatch}`} />
                          {t.label}
                        </span>
                        {themeKey === k && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              onClick={() => setSearchOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-medium flex items-center gap-2 transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search topics, MCQs...</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                  activeSection === item.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeSection === 'home' && (
          <div className="space-y-10">
            {/* Hero Section */}
            <section className={`relative rounded-3xl ${theme.heroBg} text-white p-6 sm:p-10 overflow-hidden shadow-xl transition-all duration-300`}>
              <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-emerald-400/20 blur-3xl pointer-events-none" />
              <div className="absolute -left-16 -bottom-24 w-72 h-72 rounded-full bg-amber-400/15 blur-3xl pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold tracking-wide">
                    <Sparkles className="w-3.5 h-3.5" />
                    FAHEEM BHATTI • CLASS 9TH PUNJAB BOARD PORTAL
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-bold font-serif leading-tight">
                    Faheem Bhatti — Class 9th Study Map & School Work Portal
                  </h1>
                  <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                    Everything you need for Class 9th exams in one organized place: chapter-wise notes, important definitions, solved exercises, short & long questions, interactive MCQs, BISE past papers, 2026 guess papers, PCTB PDF books, video lectures, and your daily homework planner.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      onClick={() => navigateTo('subjects')}
                      className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold flex items-center gap-2 shadow-sm transition-colors"
                    >
                      <BookOpen className="w-4 h-4" />
                      Start Studying Subjects
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigateTo('mcqs')}
                      className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold flex items-center gap-2 border border-white/15 transition-colors"
                    >
                      <CheckSquare className="w-4 h-4 text-amber-300" />
                      Objective MCQs Test
                    </button>
                    <button
                      onClick={() => navigateTo('smart-syllabus')}
                      className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold flex items-center gap-2 border border-white/15 transition-colors"
                    >
                      <Sparkles className="w-4 h-4 text-emerald-300" />
                      Smart Syllabus
                    </button>
                  </div>
                </div>

                {/* Live Summary Card */}
                <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 p-5 space-y-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Your Study Snapshot
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-slate-950/40">
                      <div className="text-2xl font-bold">9</div>
                      <div className="text-xs text-slate-300">Textbooks</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/40">
                      <div className="text-2xl font-bold">{totalChaptersCount}</div>
                      <div className="text-xs text-slate-300">Mapped Chapters</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/40">
                      <div className="text-2xl font-bold text-emerald-400">
                        {completedChapters.length}
                      </div>
                      <div className="text-xs text-slate-300">Chapters Revised</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/40">
                      <div className="text-2xl font-bold text-amber-300">
                        {tasks.filter((t) => !t.completed).length}
                      </div>
                      <div className="text-xs text-slate-300">Pending Tasks</div>
                    </div>
                  </div>
                  <button
                    onClick={() => navigateTo('school-work')}
                    className="w-full py-2.5 rounded-xl bg-white text-slate-900 text-xs font-bold hover:bg-slate-100 transition-colors"
                  >
                    Open School Work Planner
                  </button>
                </div>
              </div>
            </section>

            {/* Quick Resource Tiles */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-900 font-serif">
                  Quick Access Exam & Study Tools
                </h2>
                <span className="text-xs font-medium text-slate-500">
                  {totalMcqsCount}+ Objective Questions & Complete Guides
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {[
                  {
                    title: 'Study Notes & Definitions',
                    desc: 'Chapter summaries & 2-mark definitions',
                    icon: BookOpen,
                    color: 'bg-emerald-50 text-emerald-700',
                    target: 'subjects' as AppSection,
                  },
                  {
                    title: 'Objective MCQs Quiz',
                    desc: 'Interactive quiz & timed test mode',
                    icon: CheckSquare,
                    color: 'bg-indigo-50 text-indigo-700',
                    target: 'mcqs' as AppSection,
                  },
                  {
                    title: 'BISE Past Papers',
                    desc: 'Lahore, Gujranwala, Multan & RWP',
                    icon: FileText,
                    color: 'bg-amber-50 text-amber-700',
                    target: 'past-papers' as AppSection,
                  },
                  {
                    title: 'Guess Papers 2026',
                    desc: 'High-yield questions & pairing schemes',
                    icon: Award,
                    color: 'bg-orange-50 text-orange-700',
                    target: 'guess-papers' as AppSection,
                  },
                  {
                    title: 'PDF Textbooks (PCTB)',
                    desc: 'All 9 Class 9 books & chapter index',
                    icon: BookCopy,
                    color: 'bg-cyan-50 text-cyan-700',
                    target: 'books-lectures' as AppSection,
                  },
                  {
                    title: 'Video Lectures',
                    desc: 'Chapter-by-chapter video guides',
                    icon: PlayCircle,
                    color: 'bg-rose-50 text-rose-700',
                    target: 'books-lectures' as AppSection,
                  },
                  {
                    title: 'Smart Syllabus & Deleted',
                    desc: 'ALP included vs omitted topics',
                    icon: Sparkles,
                    color: 'bg-teal-50 text-teal-700',
                    target: 'smart-syllabus' as AppSection,
                  },
                  {
                    title: 'School Work & Homework',
                    desc: 'Track assignments & test prep',
                    icon: ClipboardList,
                    color: 'bg-violet-50 text-violet-700',
                    target: 'school-work' as AppSection,
                  },
                ].map((card, i) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={i}
                      onClick={() => navigateTo(card.target)}
                      className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all text-left group"
                    >
                      <div className={`w-10 h-10 rounded-xl ${card.color} flex items-center justify-center mb-3`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="font-bold text-sm text-slate-900 group-hover:text-emerald-700 transition-colors">
                        {card.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-1">{card.desc}</div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* All 9 Subjects Study Map Grid */}
            <section>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 font-serif">
                    All 9 Class 9th Subjects (Punjab Board)
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Click any subject to open all chapters, notes, solved exercises, MCQs, and past paper questions.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {allSubjects.map((sub) => {
                  const doneCount = sub.chapters.filter((ch) =>
                    completedChapters.includes(ch.id)
                  ).length;
                  const pct = Math.round((doneCount / sub.chapters.length) * 100);
                  const topBar = SUBJECT_TOP_BAR[sub.accentColor] || 'from-emerald-500 to-teal-500';

                  return (
                    <div
                      key={sub.id}
                      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                    >
                      <div className={`h-1.5 w-full bg-gradient-to-r ${topBar}`} />
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${sub.badgeBg} ${sub.badgeText}`}>
                              {sub.code} • {sub.group}
                            </span>
                            <span className="text-xs font-semibold text-slate-500">
                              {sub.totalMarks} Marks
                            </span>
                          </div>

                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="text-xl font-bold text-slate-900">{sub.name}</h3>
                            {sub.urduTitle && (
                              <span className="font-urdu text-sm text-slate-500">{sub.urduTitle}</span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                            {sub.description}
                          </p>

                          {/* Chapter Preview Pills */}
                          <div className="mt-4 pt-3 border-t border-slate-100">
                            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                              <span className="font-semibold text-slate-700">
                                {sub.chapters.length} Chapters
                              </span>
                              <span>
                                {doneCount}/{sub.chapters.length} Revised ({pct}%)
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden mb-3">
                              <div
                                className={`h-full ${theme.progressBar} rounded-full transition-all`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {sub.chapters.slice(0, 3).map((ch) => (
                                <button
                                  key={ch.id}
                                  onClick={() => handleOpenChapter(sub.id, ch.id)}
                                  className="px-2 py-1 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-[11px] text-slate-700 truncate max-w-[160px]"
                                >
                                  Ch {ch.number}: {ch.title}
                                </button>
                              ))}
                              {sub.chapters.length > 3 && (
                                <span className="px-2 py-1 text-[11px] text-slate-400 font-medium">
                                  +{sub.chapters.length - 3} more
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => handleOpenSubject(sub.id)}
                          className={`mt-5 w-full py-2.5 rounded-xl ${theme.primaryBtn} text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs`}
                        >
                          Open {sub.name} Study Map
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Study Strategy & Board Pattern Overview */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Chapter-Wise Organization</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Every chapter pairs concise notes, 2-mark definitions, exercise solutions, and board-repeated questions together.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-700 shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Objective Question Mastery</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Practice chapter MCQs with instant explanations or run a timed 15-minute Punjab Board Objective Test.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Smart & Full Syllabus Ready</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Switch seamlessly between Full Punjab Board Syllabus and ALP Smart Syllabus with clear deleted-topic markers.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeSection === 'subjects' && (
          <SubjectExplorer
            selectedSubjectId={selectedSubjectId}
            onSelectSubject={setSelectedSubjectId}
            selectedChapterId={selectedChapterId}
            onSelectChapter={setSelectedChapterId}
            syllabusMode={syllabusMode}
            onToggleSyllabusMode={setSyllabusMode}
            completedChapters={completedChapters}
            onToggleChapterComplete={toggleChapterComplete}
          />
        )}

        {activeSection === 'mcqs' && (
          <ObjectiveMcqHub
            syllabusMode={syllabusMode}
            onToggleSyllabusMode={setSyllabusMode}
          />
        )}

        {activeSection === 'past-papers' && <PastAndGuessPapersHub initialView="past" />}

        {activeSection === 'guess-papers' && <PastAndGuessPapersHub initialView="guess" />}

        {activeSection === 'books-lectures' && (
          <BooksAndLecturesHub onOpenChapter={handleOpenChapter} />
        )}

        {activeSection === 'smart-syllabus' && (
          <SmartSyllabusHub onOpenChapter={handleOpenChapter} />
        )}

        {activeSection === 'school-work' && (
          <SchoolWorkPlanner
            tasks={tasks}
            onAddTask={addTask}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
            completedChapters={completedChapters}
            onOpenSubject={handleOpenSubject}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2 font-semibold text-slate-700">
            <GraduationCap className="w-4 h-4 text-emerald-600" />
            Class 9th Study Hub — Punjab Board (BISE) Complete Education Portal
          </div>
          <div>
            Covers Biology, Computer Science, Physics, Chemistry, Mathematics, English, Urdu, Islamiat & Pakistan Studies.
          </div>
        </div>
      </footer>

      {/* Global Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-start justify-center p-4 pt-16">
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center gap-3">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any chapter, definition, theorem, MCQ (e.g., Mitochondria, Cramer, Boyle, Daffodils)..."
                className="flex-1 text-sm text-slate-900 focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-3">
              {!searchQuery.trim() ? (
                <div className="p-6 text-center text-xs text-slate-500">
                  Type a keyword to search across all 9 Class 9th subjects, chapters, definitions, and questions.
                </div>
              ) : searchResults.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500">
                  No matching topics found for "{searchQuery}".
                </div>
              ) : (
                <div className="space-y-1.5">
                  {searchResults.map((res, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOpenChapter(res.subjectId, res.chapterId)}
                      className="w-full text-left p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 flex items-center justify-between gap-3 transition-all"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-indigo-700">
                          {res.subjectName} • Chapter {res.chapterNumber}
                        </div>
                        <div className="text-sm font-semibold text-slate-900 truncate">
                          {res.chapterTitle}
                        </div>
                        <div className="text-xs text-slate-500 truncate mt-0.5">
                          {res.matchHint}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
