import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  FileText,
  HelpCircle,
  CheckSquare,
  Sparkles,
  PlayCircle,
  Printer,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Layers,
  Award,
  AlertCircle,
  X,
} from 'lucide-react';
import { allSubjects, getSubjectById } from '../data';
import { SubjectId, SyllabusMode, VideoLectureItem } from '../types';

interface SubjectExplorerProps {
  selectedSubjectId: SubjectId;
  onSelectSubject: (id: SubjectId) => void;
  selectedChapterId: string;
  onSelectChapter: (chapterId: string) => void;
  syllabusMode: SyllabusMode;
  onToggleSyllabusMode: (mode: SyllabusMode) => void;
  completedChapters: string[];
  onToggleChapterComplete: (chapterId: string) => void;
}

type ChapterTab = 'notes' | 'questions' | 'mcqs' | 'exercises' | 'smart' | 'past-lectures';

export const SubjectExplorer: React.FC<SubjectExplorerProps> = ({
  selectedSubjectId,
  onSelectSubject,
  selectedChapterId,
  onSelectChapter,
  syllabusMode,
  onToggleSyllabusMode,
  completedChapters,
  onToggleChapterComplete,
}) => {
  const subject = getSubjectById(selectedSubjectId);
  const activeChapter =
    subject.chapters.find((c) => c.id === selectedChapterId) || subject.chapters[0];

  const [activeTab, setActiveTab] = useState<ChapterTab>('notes');
  const [expandedQIds, setExpandedQIds] = useState<Record<string, boolean>>({});
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [showMcqKey, setShowMcqKey] = useState(false);
  const [showPairingModal, setShowPairingModal] = useState(false);
  const [activeLecture, setActiveLecture] = useState<VideoLectureItem | null>(null);
  const [questionFilter, setQuestionFilter] = useState<'All' | 'BISE Repeated' | 'Exercise Q'>('All');

  const isUrduSubject = subject.id === 'urdu' || subject.id === 'islamiat';

  const toggleQuestion = (id: string) => {
    setExpandedQIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubjectSwitch = (id: SubjectId) => {
    onSelectSubject(id);
    const nextSub = getSubjectById(id);
    if (nextSub.chapters.length > 0) {
      onSelectChapter(nextSub.chapters[0].id);
    }
    setActiveTab('notes');
    setMcqAnswers({});
  };

  const filteredShortQs = activeChapter.shortQuestions.filter((q) => {
    if (syllabusMode === 'smart' && q.isSmartSyllabus === false) return false;
    if (questionFilter === 'All') return true;
    return q.tag === questionFilter;
  });

  const filteredLongQs = activeChapter.longQuestions.filter((q) => {
    if (syllabusMode === 'smart' && q.isSmartSyllabus === false) return false;
    return true;
  });

  const filteredMcqs = activeChapter.mcqs.filter((m) =>
    syllabusMode === 'smart' ? m.isSmartSyllabus !== false : true
  );

  const isCompleted = completedChapters.includes(activeChapter.id);

  return (
    <div className="space-y-6">
      {/* Top Subject Pills Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm no-print">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Class 9th Subject & Chapter Study Map</h2>
            <p className="text-xs text-slate-500">
              Select any Punjab Board textbook subject to explore chapters, notes, MCQs, solved exercises & past papers.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => onToggleSyllabusMode('full')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                syllabusMode === 'full'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Full Syllabus
            </button>
            <button
              onClick={() => onToggleSyllabusMode('smart')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                syllabusMode === 'smart'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Smart Syllabus (ALP)
            </button>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {allSubjects.map((sub) => {
            const active = sub.id === subject.id;
            const doneCount = sub.chapters.filter((ch) => completedChapters.includes(ch.id)).length;
            return (
              <button
                key={sub.id}
                onClick={() => handleSubjectSwitch(sub.id)}
                className={`shrink-0 px-3.5 py-2 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div>
                  <div className="text-xs font-bold">{sub.name}</div>
                  <div className={`text-[10px] ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                    {sub.chapters.length} Ch • {doneCount}/{sub.chapters.length} Done
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Chapter Index */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm no-print">
          <div className="flex items-start justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${subject.badgeBg} ${subject.badgeText}`}>
                  {subject.code}
                </span>
                <span className="text-xs text-slate-500 font-medium">{subject.totalMarks} Marks</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mt-1">{subject.name}</h3>
              {subject.urduTitle && (
                <p className="font-urdu text-sm text-slate-500 mt-0.5">{subject.urduTitle}</p>
              )}
            </div>
            <button
              onClick={() => setShowPairingModal(true)}
              className="px-2.5 py-1.5 text-xs font-semibold bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors shrink-0"
            >
              Pairing Scheme
            </button>
          </div>

          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5 px-1">
            Chapters ({subject.chapters.length})
          </div>

          <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-1">
            {subject.chapters.map((ch) => {
              const isSelected = ch.id === activeChapter.id;
              const done = completedChapters.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  onClick={() => {
                    onSelectChapter(ch.id);
                    setMcqAnswers({});
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-2.5 ${
                    isSelected
                      ? 'bg-emerald-50/70 border-emerald-300 ring-1 ring-emerald-200'
                      : 'bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                      isSelected
                        ? 'bg-emerald-600 text-white'
                        : done
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {ch.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className={`text-sm font-semibold leading-snug ${isUrduSubject ? 'font-urdu text-right' : ''} ${isSelected ? 'text-slate-900' : 'text-slate-700'}`}>
                      {ch.title}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                        {ch.boardWeightage}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                          ch.smartSyllabusStatus === 'Full Included'
                            ? 'bg-emerald-100 text-emerald-700'
                            : ch.smartSyllabusStatus === 'Smart Selected'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-indigo-100 text-indigo-700'
                        }`}
                      >
                        {ch.smartSyllabusStatus}
                      </span>
                    </div>
                  </div>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Panel: Chapter Study Workspace */}
        <section className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-area">
          {/* Chapter Header */}
          <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-900 text-white">
                    Chapter {activeChapter.number}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                    {activeChapter.smartSyllabusStatus}
                  </span>
                  <span className="text-xs text-slate-500">Est. Study: {activeChapter.estimatedTime}</span>
                  <span className="text-xs font-semibold text-indigo-600">• {activeChapter.boardWeightage}</span>
                </div>
                <h2 className={`text-2xl font-bold text-slate-900 ${isUrduSubject ? 'font-urdu text-right' : 'font-serif'}`}>
                  {activeChapter.title}
                </h2>
                {activeChapter.subtitle && (
                  <p className="text-sm text-slate-500 mt-1">{activeChapter.subtitle}</p>
                )}
              </div>

              <div className="flex items-center gap-2 no-print">
                <button
                  onClick={() => onToggleChapterComplete(activeChapter.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all ${
                    isCompleted
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                  {isCompleted ? 'Revised' : 'Mark Revised'}
                </button>
                <button
                  onClick={() => window.print()}
                  title="Print or Save Chapter Notes as PDF"
                  className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-1.5 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  Print PDF
                </button>
              </div>
            </div>

            {/* Chapter Navigation Tabs */}
            <div className="flex gap-1.5 overflow-x-auto mt-5 pt-2 no-print">
              {[
                { id: 'notes', label: 'Notes & Definitions', icon: BookOpen },
                { id: 'questions', label: 'Short & Long Qs', icon: HelpCircle },
                { id: 'mcqs', label: `MCQs (${filteredMcqs.length})`, icon: CheckSquare },
                { id: 'exercises', label: 'Solved Exercises', icon: FileText },
                { id: 'smart', label: 'Smart Syllabus', icon: Sparkles },
                { id: 'past-lectures', label: 'Past Papers & Videos', icon: PlayCircle },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as ChapterTab)}
                    className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                      active
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Body */}
          <div className="p-6 space-y-6">
            {/* TAB 1: NOTES & DEFINITIONS */}
            {activeTab === 'notes' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-emerald-600" />
                    Chapter-Wise Notes & Key Concepts
                  </h3>
                  <div className="space-y-4">
                    {activeChapter.notes.map((note, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                        <h4 className={`font-bold text-slate-900 mb-2 ${isUrduSubject ? 'font-urdu text-right' : ''}`}>
                          {note.heading}
                        </h4>
                        <ul className={`space-y-2 text-sm text-slate-700 leading-relaxed ${isUrduSubject ? 'font-urdu text-right' : ''}`}>
                          {note.points.map((pt, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-indigo-600" />
                    Important Board Definitions (2 Marks Each)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeChapter.definitions.map((def, idx) => (
                      <div key={idx} className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/30">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className={`font-bold text-indigo-950 ${isUrduSubject ? 'font-urdu' : ''}`}>
                            {def.term}
                          </span>
                          {def.isSmartSyllabus && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                              ALP
                            </span>
                          )}
                        </div>
                        <p className={`text-sm text-slate-700 leading-relaxed ${isUrduSubject ? 'font-urdu text-right' : ''}`}>
                          {def.definition}
                        </p>
                        {def.formulaOrExample && (
                          <div className="mt-2 px-2.5 py-1 rounded-lg bg-white border border-indigo-100 text-xs font-mono text-indigo-700">
                            {def.formulaOrExample}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: SHORT & LONG QUESTIONS */}
            {activeTab === 'questions' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-base font-bold text-slate-900">Important Short Questions</h3>
                  <div className="flex gap-1.5">
                    {(['All', 'BISE Repeated', 'Exercise Q'] as const).map((f) => (
                      <button
                        key={f}
                        onClick={() => setQuestionFilter(f)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                          questionFilter === f
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredShortQs.map((sq, idx) => {
                    const isOpen = expandedQIds[sq.id] ?? true;
                    return (
                      <div key={sq.id} className="rounded-xl border border-slate-200 overflow-hidden">
                        <button
                          onClick={() => toggleQuestion(sq.id)}
                          className="w-full p-4 text-left bg-slate-50/70 hover:bg-slate-50 flex items-start justify-between gap-3"
                        >
                          <div className="space-y-1 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-bold text-slate-400">Q.{idx + 1}</span>
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                                {sq.tag}
                              </span>
                              {sq.boardYear && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-50 text-indigo-700">
                                  {sq.boardYear}
                                </span>
                              )}
                            </div>
                            <div className={`font-semibold text-slate-900 text-sm ${isUrduSubject ? 'font-urdu text-right' : ''}`}>
                              {sq.question}
                            </div>
                          </div>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                          )}
                        </button>
                        {isOpen && (
                          <div className={`p-4 bg-white border-t border-slate-100 text-sm text-slate-700 leading-relaxed ${isUrduSubject ? 'font-urdu text-right' : ''}`}>
                            <span className="font-bold text-emerald-700 mr-1.5">Answer:</span>
                            {sq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2">
                  <h3 className="text-base font-bold text-slate-900 mb-3">Important Long Questions (4–8 Marks)</h3>
                  <div className="space-y-3">
                    {filteredLongQs.map((lq, idx) => (
                      <div key={lq.id} className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/20">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="text-xs font-bold text-indigo-700">Long Q.{idx + 1}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">
                            {lq.tag}
                          </span>
                          {lq.boardYear && (
                            <span className="text-[11px] text-slate-500">{lq.boardYear}</span>
                          )}
                        </div>
                        <h4 className={`font-bold text-slate-900 text-sm mb-2 ${isUrduSubject ? 'font-urdu text-right' : ''}`}>
                          {lq.question}
                        </h4>
                        <div className={`text-sm text-slate-700 whitespace-pre-line leading-relaxed bg-white p-3.5 rounded-lg border border-indigo-100 ${isUrduSubject ? 'font-urdu text-right' : ''}`}>
                          {lq.answer}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: INTERACTIVE MCQS */}
            {activeTab === 'mcqs' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Chapter Objective Quiz & Answer Key</h3>
                    <p className="text-xs text-slate-500">Tap an option to verify immediately with textbook explanations.</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowMcqKey(!showMcqKey)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        showMcqKey ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
                      }`}
                    >
                      {showMcqKey ? 'Hide Answer Key' : 'Show Answer Key'}
                    </button>
                    <button
                      onClick={() => setMcqAnswers({})}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                    >
                      Reset
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  {filteredMcqs.map((mcq, idx) => {
                    const selectedIdx = mcqAnswers[mcq.id];
                    const isAnswered = selectedIdx !== undefined;
                    return (
                      <div key={mcq.id} className="p-4 rounded-xl border border-slate-200 bg-white">
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <h4 className={`font-semibold text-slate-900 text-sm ${isUrduSubject ? 'font-urdu text-right w-full' : ''}`}>
                            <span className="text-slate-400 mr-2">{idx + 1}.</span>
                            {mcq.question}
                          </h4>
                          {mcq.boardTag && (
                            <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                              {mcq.boardTag}
                            </span>
                          )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {mcq.options.map((opt, optIdx) => {
                            const isSelected = selectedIdx === optIdx;
                            const isCorrect = optIdx === mcq.correctIndex;
                            let btnStyle = 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800';
                            if (isAnswered || showMcqKey) {
                              if (isCorrect) {
                                btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                              } else if (isSelected && !isCorrect) {
                                btnStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                onClick={() => setMcqAnswers((prev) => ({ ...prev, [mcq.id]: optIdx }))}
                                className={`p-2.5 rounded-lg border text-left text-xs transition-all flex items-center gap-2 ${btnStyle}`}
                              >
                                <span className="w-5 h-5 rounded-full border border-current/30 flex items-center justify-center text-[10px] font-bold shrink-0">
                                  {String.fromCharCode(65 + optIdx)}
                                </span>
                                <span className={isUrduSubject ? 'font-urdu' : ''}>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                        {(isAnswered || showMcqKey) && (
                          <div className={`mt-3 p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-100 text-xs text-slate-700 ${isUrduSubject ? 'font-urdu text-right' : ''}`}>
                            <span className="font-bold text-emerald-800">Explanation: </span>
                            {mcq.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 4: SOLVED EXERCISES */}
            {activeTab === 'exercises' && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-slate-900">Solved Textbook Exercises & Numericals</h3>
                {activeChapter.solvedExercises.map((ex, idx) => (
                  <div key={idx} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-indigo-600 text-white">
                        {ex.exerciseNumber}
                      </span>
                      <h4 className={`font-bold text-slate-900 ${isUrduSubject ? 'font-urdu' : ''}`}>{ex.title}</h4>
                    </div>
                    <p className={`text-sm text-slate-600 mb-3 ${isUrduSubject ? 'font-urdu text-right' : ''}`}>
                      {ex.solutionSummary}
                    </p>
                    <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2">
                      {ex.steps.map((step, sIdx) => (
                        <div key={sIdx} className={`flex items-start gap-2.5 text-sm text-slate-800 ${isUrduSubject ? 'font-urdu text-right' : ''}`}>
                          <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {sIdx + 1}
                          </span>
                          <span className="font-mono text-xs sm:text-sm">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 5: SMART SYLLABUS & DELETED TOPICS */}
            {activeTab === 'smart' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-emerald-200 bg-emerald-50/40">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <h4 className="font-bold text-emerald-950">Included in Smart Syllabus (ALP)</h4>
                  </div>
                  <ul className="space-y-2">
                    {activeChapter.smartSyllabusTopics.map((topic, idx) => (
                      <li key={idx} className={`flex items-start gap-2 text-sm text-emerald-900 ${isUrduSubject ? 'font-urdu text-right' : ''}`}>
                        <span className="text-emerald-600 font-bold">✓</span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-xl border border-rose-200 bg-rose-50/40">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertCircle className="w-5 h-5 text-rose-600" />
                    <h4 className="font-bold text-rose-950">Deleted / Excluded Topics</h4>
                  </div>
                  <ul className="space-y-2">
                    {activeChapter.deletedTopics.map((topic, idx) => (
                      <li key={idx} className={`flex items-start gap-2 text-sm text-rose-900 ${isUrduSubject ? 'font-urdu text-right' : ''}`}>
                        <span className="text-rose-500 font-bold">✕</span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* TAB 6: PAST PAPERS & VIDEO LECTURES */}
            {activeTab === 'past-lectures' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">
                    BISE Past Paper Questions from Chapter {activeChapter.number}
                  </h3>
                  <div className="space-y-2.5">
                    {activeChapter.pastPaperQuestions.map((pq, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-slate-50/60">
                        <div className={`text-sm font-medium text-slate-900 ${isUrduSubject ? 'font-urdu text-right w-full' : ''}`}>
                          {pq.question}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-100 text-indigo-700">
                            {pq.board} {pq.year}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-200 text-slate-700">
                            {pq.type}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Chapter Video Lectures
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {activeChapter.lectures.map((lec) => (
                      <div key={lec.id} className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 text-[11px] font-bold">
                              {lec.duration}
                            </span>
                            <span className="text-xs text-slate-500">{lec.instructor}</span>
                          </div>
                          <h4 className={`font-bold text-slate-900 ${isUrduSubject ? 'font-urdu' : ''}`}>{lec.title}</h4>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {lec.topics.map((t, tIdx) => (
                              <span key={tIdx} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px]">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                        <button
                          onClick={() => setActiveLecture(lec)}
                          className="shrink-0 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 flex items-center gap-2 transition-colors"
                        >
                          <PlayCircle className="w-4 h-4" />
                          Open Lecture Guide
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Pairing Scheme Modal */}
      {showPairingModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-indigo-600" />
                <h3 className="text-lg font-bold text-slate-900">
                  {subject.name} — Punjab Board Pairing Scheme
                </h3>
              </div>
              <button onClick={() => setShowPairingModal(false)} className="p-1.5 rounded-lg hover:bg-slate-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              {subject.pairingScheme.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold text-indigo-700 mb-0.5">{item.section}</div>
                  <div className="text-sm text-slate-700">{item.details}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Video Lecture Study Player Modal */}
      {activeLecture && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="bg-slate-900 text-white p-5 flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
                  Class 9 Video Lecture • {activeLecture.duration}
                </div>
                <h3 className="text-lg font-bold">{activeLecture.title}</h3>
                <p className="text-xs text-slate-300 mt-0.5">Instructor: {activeLecture.instructor}</p>
              </div>
              <button onClick={() => setActiveLecture(null)} className="p-1.5 rounded-lg hover:bg-white/10">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold uppercase text-slate-500 mb-2">Topics Covered in Lecture</div>
                <div className="flex flex-wrap gap-2">
                  {activeLecture.topics.map((t, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-slate-500 mb-2">Key Exam Takeaways</div>
                <ul className="space-y-2">
                  {activeLecture.keyTakeaways.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(activeLecture.youtubeSearchQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 inline-flex items-center gap-2 transition-colors"
                >
                  <PlayCircle className="w-4 h-4" />
                  Watch Video Lectures on YouTube
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => setActiveLecture(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
