import React, { useState } from 'react';
import {
  FileCheck,
  Sparkles,
  Printer,
  CheckCircle2,
  Eye,
  EyeOff,
  Award,
} from 'lucide-react';
import { pastPapersData, guessPapersData, allSubjects } from '../data';
import { SubjectId } from '../types';

interface PastAndGuessPapersHubProps {
  initialView?: 'past' | 'guess';
}

export const PastAndGuessPapersHub: React.FC<PastAndGuessPapersHubProps> = ({
  initialView = 'past',
}) => {
  const [view, setView] = useState<'past' | 'guess' | 'pairing'>(initialView);
  const [selectedPaperId, setSelectedPaperId] = useState(pastPapersData[0].id);
  const [showSolutions, setShowSolutions] = useState(false);
  const [mcqPicks, setMcqPicks] = useState<Record<string, number>>({});
  const [guessSubjectId, setGuessSubjectId] = useState<SubjectId>('biology');

  const activePaper =
    pastPapersData.find((p) => p.id === selectedPaperId) || pastPapersData[0];

  const activeGuess =
    guessPapersData.find((g) => g.subjectId === guessSubjectId) || guessPapersData[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm no-print">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-2">
              <Award className="w-3.5 h-3.5" />
              BISE Punjab Past Papers, Guess Papers & Pairing Schemes
            </div>
            <h2 className="text-2xl font-bold text-slate-900 font-serif">
              Board Exam Preparation Center
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Solve real BISE Lahore, Gujranwala, Rawalpindi, and Multan Past Papers, review 2026 Guess Papers, and check official Pairing Schemes.
            </p>
          </div>

          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setView('past')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                view === 'past' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Past Papers
            </button>
            <button
              onClick={() => setView('guess')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                view === 'guess' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-600'
              }`}
            >
              Guess Papers 2026
            </button>
            <button
              onClick={() => setView('pairing')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                view === 'pairing' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600'
              }`}
            >
              Pairing Schemes
            </button>
          </div>
        </div>

        {view === 'past' && (
          <div className="flex flex-wrap gap-2">
            {pastPapersData.map((paper) => (
              <button
                key={paper.id}
                onClick={() => {
                  setSelectedPaperId(paper.id);
                  setMcqPicks({});
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  paper.id === activePaper.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {paper.subjectName} • {paper.board} ({paper.year})
              </button>
            ))}
          </div>
        )}

        {view === 'guess' && (
          <div className="flex flex-wrap gap-2">
            {guessPapersData.map((gp) => (
              <button
                key={gp.id}
                onClick={() => setGuessSubjectId(gp.subjectId)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  gp.subjectId === guessSubjectId
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {gp.subjectName} Guess Paper
              </button>
            ))}
          </div>
        )}
      </div>

      {/* VIEW 1: PAST PAPER VIEWER */}
      {view === 'past' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-area">
          <div className="p-6 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                {activePaper.board} • {activePaper.year} • {activePaper.group}
              </div>
              <h3 className="text-xl font-bold text-slate-900 font-serif mt-1">
                {activePaper.subjectName} (Class 9th) — Total Marks: {activePaper.totalMarks}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Time Allowed: {activePaper.timeAllowed}</p>
            </div>
            <div className="flex items-center gap-2 no-print">
              <button
                onClick={() => setShowSolutions(!showSolutions)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-colors ${
                  showSolutions
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {showSolutions ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showSolutions ? 'Hide Model Solutions' : 'Show Model Solutions'}
              </button>
              <button
                onClick={() => window.print()}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" />
                Print Paper
              </button>
            </div>
          </div>

          <div className="p-6 space-y-8">
            {/* Objective Part */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-emerald-600" />
                Objective Type (MCQs) — Click an option to check
              </h4>
              <div className="space-y-3">
                {activePaper.objectiveSection.map((mcq, idx) => {
                  const key = `${activePaper.id}-${idx}`;
                  const picked = mcqPicks[key];
                  const show = showSolutions || picked !== undefined;
                  return (
                    <div key={idx} className="p-4 rounded-xl border border-slate-200">
                      <div className="font-semibold text-sm text-slate-900 mb-2.5">
                        {idx + 1}. {mcq.question}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                        {mcq.options.map((opt, oIdx) => {
                          const isRight = oIdx === mcq.answerIndex;
                          const isPicked = picked === oIdx;
                          let cls = 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100';
                          if (show) {
                            if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                            else if (isPicked) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                          }
                          return (
                            <button
                              key={oIdx}
                              onClick={() => setMcqPicks((p) => ({ ...p, [key]: oIdx }))}
                              className={`px-3 py-2 rounded-lg border text-left text-xs transition-all ${cls}`}
                            >
                              <span className="font-bold mr-1.5">{String.fromCharCode(65 + oIdx)})</span>
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Subjective Short Questions */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Subjective Part I — Short Questions
              </h4>
              {activePaper.shortQuestionsSection.map((sec, sIdx) => (
                <div key={sIdx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-slate-900 text-sm">{sec.partTitle}</span>
                    <span className="text-xs text-slate-500">{sec.attemptInstruction}</span>
                  </div>
                  <div className="space-y-2">
                    {sec.questions.map((item, qIdx) => (
                      <div key={qIdx} className="p-3 rounded-lg bg-white border border-slate-200/80">
                        <div className="text-sm font-semibold text-slate-900">
                          {qIdx + 1}. {item.q}
                        </div>
                        {showSolutions && (
                          <div className="mt-1.5 text-xs text-emerald-800 bg-emerald-50/70 p-2 rounded-md border border-emerald-100">
                            <strong>Model Solution:</strong> {item.sol}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Subjective Long Questions */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Subjective Part II — Long Questions
              </h4>
              {activePaper.longQuestionsSection.map((sec, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="text-xs font-semibold text-indigo-700">{sec.attemptInstruction}</div>
                  {sec.questions.map((lq, lIdx) => (
                    <div key={lIdx} className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/20">
                      <div className="font-bold text-indigo-900 text-sm mb-1">{lq.qNo}</div>
                      <div className="text-sm text-slate-800">{lq.partA}</div>
                      <div className="text-sm text-slate-800 mt-1">{lq.partB}</div>
                      {showSolutions && (
                        <div className="mt-2.5 p-2.5 rounded-lg bg-white border border-indigo-100 text-xs text-slate-700">
                          <strong className="text-indigo-700">Solution Key Points: </strong>
                          {lq.outline}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: GUESS PAPER 2026 */}
      {view === 'guess' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6 print-area">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                {activeGuess.session}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 font-serif">
                Class 9th {activeGuess.subjectName} — High-Probability Guess Paper
              </h3>
              <p className="text-xs text-slate-500 mt-1">{activeGuess.accuracyNote}</p>
            </div>
            <button
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 flex items-center gap-1.5 no-print"
            >
              <Printer className="w-4 h-4" />
              Print Guess Paper
            </button>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              High-Yield Focus Chapters
            </h4>
            <div className="flex flex-wrap gap-2">
              {activeGuess.highYieldChapters.map((ch, i) => (
                <span key={i} className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                  {ch}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="p-4 rounded-xl bg-emerald-50/40 border border-emerald-200">
              <h4 className="font-bold text-emerald-950 text-sm mb-3">1. Top Repeated Objective Topics</h4>
              <ul className="space-y-2">
                {activeGuess.topMcqs.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-indigo-50/40 border border-indigo-200">
              <h4 className="font-bold text-indigo-950 text-sm mb-3">2. Must-Prepare Short Questions</h4>
              <ul className="space-y-2">
                {activeGuess.mustDoShortQuestions.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="font-bold text-indigo-600 text-xs mt-0.5">{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/40 border border-amber-200">
              <h4 className="font-bold text-amber-950 text-sm mb-3">3. Expected Long Questions</h4>
              <ul className="space-y-2">
                {activeGuess.expectedLongQuestions.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="font-bold text-amber-700 text-xs mt-0.5">Q.{i + 5}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: PAIRING SCHEMES ALL 9 SUBJECTS */}
      {view === 'pairing' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allSubjects.map((sub) => (
            <div key={sub.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                <div>
                  <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${sub.badgeBg} ${sub.badgeText}`}>
                    {sub.code}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-1">{sub.name} Pairing Scheme</h3>
                </div>
                <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                  {sub.totalMarks} Marks
                </span>
              </div>
              <div className="space-y-2">
                {sub.pairingScheme.map((row, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs font-bold text-indigo-700">{row.section}</div>
                    <div className="text-xs text-slate-700 mt-0.5">{row.details}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
