import React, { useState } from 'react';
import { Sparkles, CheckCircle2, AlertCircle, ArrowRight, Printer } from 'lucide-react';
import { allSubjects, getSubjectById } from '../data';
import { SubjectId } from '../types';

interface SmartSyllabusHubProps {
  onOpenChapter: (subjectId: SubjectId, chapterId: string) => void;
}

export const SmartSyllabusHub: React.FC<SmartSyllabusHubProps> = ({ onOpenChapter }) => {
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>('biology');
  const subject = getSubjectById(activeSubjectId);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm no-print">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Punjab Board ALP (Accelerated Learning Program)
            </div>
            <h2 className="text-2xl font-bold text-slate-900 font-serif">
              Class 9th Smart Syllabus & Deleted Topics Map
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Compare Included Smart Syllabus topics against Deleted / Excluded topics chapter-by-chapter across all 9 subjects.
            </p>
          </div>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 flex items-center gap-2 transition-colors"
          >
            <Printer className="w-4 h-4" />
            Print Syllabus Sheet
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {allSubjects.map((sub) => (
            <button
              key={sub.id}
              onClick={() => setActiveSubjectId(sub.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                sub.id === activeSubjectId
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {sub.name} ({sub.chapters.length} Ch)
            </button>
          ))}
        </div>
      </div>

      {/* Chapter-by-chapter Smart vs Deleted Breakdown */}
      <div className="space-y-4 print-area">
        <div className="bg-slate-900 text-white rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold">{subject.name} — Smart Syllabus Breakdown</h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Total Marks: {subject.totalMarks} ({subject.objectiveMarks} Objective + {subject.subjectiveMarks} Subjective)
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
            All {subject.chapters.length} Chapters Mapped
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {subject.chapters.map((ch) => {
            const isUrdu = subject.id === 'urdu' || subject.id === 'islamiat';
            return (
              <div key={ch.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-slate-900 text-white text-sm font-bold flex items-center justify-center shrink-0">
                      {ch.number}
                    </span>
                    <div>
                      <h4 className={`font-bold text-slate-900 ${isUrdu ? 'font-urdu text-right' : ''}`}>
                        {ch.title}
                      </h4>
                      <span className="text-xs text-slate-500">Board Weightage: {ch.boardWeightage}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 no-print">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        ch.smartSyllabusStatus === 'Full Included'
                          ? 'bg-emerald-100 text-emerald-700'
                          : ch.smartSyllabusStatus === 'Smart Selected'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-indigo-100 text-indigo-700'
                      }`}
                    >
                      {ch.smartSyllabusStatus}
                    </span>
                    <button
                      onClick={() => onOpenChapter(subject.id, ch.id)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold inline-flex items-center gap-1 transition-colors"
                    >
                      Study Chapter
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/80">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Included Topics & Exercises
                    </div>
                    <ul className="space-y-1.5">
                      {ch.smartSyllabusTopics.map((t, i) => (
                        <li key={i} className={`text-sm text-emerald-950 flex items-start gap-2 ${isUrdu ? 'font-urdu text-right' : ''}`}>
                          <span className="text-emerald-600 font-bold">✓</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-rose-50/50 border border-rose-200/80">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-800 mb-2.5">
                      <AlertCircle className="w-4 h-4 text-rose-600" />
                      Deleted / Reduced Topics
                    </div>
                    <ul className="space-y-1.5">
                      {ch.deletedTopics.map((t, i) => (
                        <li key={i} className={`text-sm text-rose-950 flex items-start gap-2 ${isUrdu ? 'font-urdu text-right' : ''}`}>
                          <span className="text-rose-500 font-bold">✕</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
