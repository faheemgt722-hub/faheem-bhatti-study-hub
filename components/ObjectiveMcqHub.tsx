import React, { useState, useEffect, useMemo } from 'react';
import {
  CheckSquare,
  Clock,
  RotateCcw,
  Sparkles,
  Trophy,
  CheckCircle2,
  XCircle,
  BookOpen,
} from 'lucide-react';
import { allSubjects } from '../data';
import { McqItem, SubjectId, SyllabusMode } from '../types';

interface ObjectiveMcqHubProps {
  syllabusMode: SyllabusMode;
  onToggleSyllabusMode: (mode: SyllabusMode) => void;
}

interface TaggedMcq extends McqItem {
  subjectName: string;
  subjectId: SubjectId;
  chapterTitle: string;
}

export const ObjectiveMcqHub: React.FC<ObjectiveMcqHubProps> = ({
  syllabusMode,
  onToggleSyllabusMode,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<'all' | SubjectId>('all');
  const [mode, setMode] = useState<'practice' | 'exam'>('practice');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(900); // 15 min board objective timer
  const [timerRunning, setTimerRunning] = useState(false);

  const mcqPool: TaggedMcq[] = useMemo(() => {
    const list: TaggedMcq[] = [];
    allSubjects.forEach((sub) => {
      if (selectedSubject !== 'all' && sub.id !== selectedSubject) return;
      sub.chapters.forEach((ch) => {
        ch.mcqs.forEach((m) => {
          if (syllabusMode === 'smart' && m.isSmartSyllabus === false) return;
          list.push({
            ...m,
            subjectName: sub.name,
            subjectId: sub.id,
            chapterTitle: `Ch ${ch.number}: ${ch.title}`,
          });
        });
      });
    });
    return list;
  }, [selectedSubject, syllabusMode]);

  useEffect(() => {
    if (!timerRunning || mode !== 'exam' || examSubmitted) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setExamSubmitted(true);
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning, mode, examSubmitted]);

  const startExamMode = () => {
    setMode('exam');
    setAnswers({});
    setExamSubmitted(false);
    setSecondsLeft(900);
    setTimerRunning(true);
  };

  const resetAll = () => {
    setAnswers({});
    setExamSubmitted(false);
    setSecondsLeft(900);
    setTimerRunning(mode === 'exam');
  };

  const totalAttempted = Object.keys(answers).length;
  const totalCorrect = mcqPool.filter((m) => answers[m.id] === m.correctIndex).length;

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold mb-2">
              <CheckSquare className="w-3.5 h-3.5" />
              Class 9th Objective Question Work
            </div>
            <h2 className="text-2xl font-bold text-slate-900 font-serif">
              Interactive MCQs & Board Objective Test Simulator
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Practice chapter-wise objective MCQs with instant explanations, or take a 15-minute timed Punjab Board Objective Test.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onToggleSyllabusMode(syllabusMode === 'full' ? 'smart' : 'full')}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all ${
                syllabusMode === 'smart'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {syllabusMode === 'smart' ? 'Smart Syllabus Filter ON' : 'All Syllabus MCQs'}
            </button>

            <div className="flex bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => {
                  setMode('practice');
                  setTimerRunning(false);
                  setExamSubmitted(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  mode === 'practice' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Study Practice
              </button>
              <button
                onClick={startExamMode}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  mode === 'exam' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                Timed Objective Test
              </button>
            </div>
          </div>
        </div>

        {/* Subject Filter Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              setSelectedSubject('all');
              setAnswers({});
              setExamSubmitted(false);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              selectedSubject === 'all'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            All 9 Subjects
          </button>
          {allSubjects.map((sub) => (
            <button
              key={sub.id}
              onClick={() => {
                setSelectedSubject(sub.id);
                setAnswers({});
                setExamSubmitted(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                selectedSubject === sub.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {sub.name} ({sub.objectiveMarks}M Paper)
            </button>
          ))}
        </div>
      </div>

      {/* Live Score / Timer Status Bar */}
      <div className="bg-slate-900 text-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400">Questions Loaded</div>
            <div className="text-lg font-bold">{mcqPool.length} MCQs</div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400">Attempted</div>
            <div className="text-lg font-bold">
              {totalAttempted} / {mcqPool.length}
            </div>
          </div>
          {(mode === 'practice' || examSubmitted) && (
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400">Score</div>
              <div className="text-lg font-bold text-emerald-400">
                {totalCorrect} / {mcqPool.length} (
                {mcqPool.length ? Math.round((totalCorrect / mcqPool.length) * 100) : 0}%)
              </div>
            </div>
          )}
          {mode === 'exam' && (
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400">Time Remaining</div>
              <div className={`text-lg font-mono font-bold ${secondsLeft < 120 ? 'text-rose-400' : 'text-amber-400'}`}>
                {formatTime(secondsLeft)}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {mode === 'exam' && !examSubmitted && (
            <button
              onClick={() => {
                setExamSubmitted(true);
                setTimerRunning(false);
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 text-white text-xs font-bold hover:bg-emerald-600 transition-colors flex items-center gap-1.5"
            >
              <Trophy className="w-4 h-4" />
              Submit Objective Paper
            </button>
          )}
          <button
            onClick={resetAll}
            className="px-3.5 py-2 rounded-xl bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Questions List */}
      <div className="grid grid-cols-1 gap-4">
        {mcqPool.map((mcq, idx) => {
          const picked = answers[mcq.id];
          const revealAnswer = mode === 'practice' ? picked !== undefined : examSubmitted;
          const isUrdu = mcq.subjectId === 'urdu' || mcq.subjectId === 'islamiat';

          return (
            <div key={mcq.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-slate-900 text-white text-xs font-bold">
                    #{idx + 1}
                  </span>
                  <span className="text-xs font-bold text-indigo-700">{mcq.subjectName}</span>
                  <span className="text-xs text-slate-400">• {mcq.chapterTitle}</span>
                </div>
                {mcq.isSmartSyllabus !== false && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Smart Syllabus
                  </span>
                )}
              </div>

              <h3 className={`text-base font-semibold text-slate-900 mb-3 ${isUrdu ? 'font-urdu text-right' : ''}`}>
                {mcq.question}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {mcq.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const isRight = mcq.correctIndex === oIdx;

                  let style = 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800';
                  if (revealAnswer) {
                    if (isRight) {
                      style = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                    } else if (isPicked && !isRight) {
                      style = 'border-rose-400 bg-rose-50 text-rose-900';
                    }
                  } else if (isPicked) {
                    style = 'border-indigo-500 bg-indigo-50 text-indigo-900 font-semibold';
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={mode === 'exam' && examSubmitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [mcq.id]: oIdx }))}
                      className={`p-3 rounded-xl border text-left text-sm flex items-center justify-between gap-2 transition-all ${style}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-full border border-current/25 flex items-center justify-center text-xs font-bold shrink-0">
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        <span className={isUrdu ? 'font-urdu' : ''}>{opt}</span>
                      </div>
                      {revealAnswer && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                      {revealAnswer && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {revealAnswer && (
                <div className={`mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 ${isUrdu ? 'font-urdu text-right' : ''}`}>
                  <span className="font-bold text-slate-900 inline-flex items-center gap-1 mr-1">
                    <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                    Answer Key ({String.fromCharCode(65 + mcq.correctIndex)}):
                  </span>
                  {mcq.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
