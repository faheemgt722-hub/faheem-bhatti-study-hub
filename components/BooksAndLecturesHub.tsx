import React, { useState } from 'react';
import {
  BookCopy,
  PlayCircle,
  ExternalLink,
  Printer,
  Clock,
  CheckCircle2,
  X,
  ArrowRight,
} from 'lucide-react';
import { allSubjects } from '../data';
import { SubjectId, VideoLectureItem } from '../types';

interface BooksAndLecturesHubProps {
  onOpenChapter: (subjectId: SubjectId, chapterId: string) => void;
}

export const BooksAndLecturesHub: React.FC<BooksAndLecturesHubProps> = ({ onOpenChapter }) => {
  const [tab, setTab] = useState<'books' | 'lectures'>('books');
  const [filterSubject, setFilterSubject] = useState<'all' | SubjectId>('all');
  const [activeLecture, setActiveLecture] = useState<{
    subjectName: string;
    chapterTitle: string;
    lecture: VideoLectureItem;
  } | null>(null);

  const lectureEntries = allSubjects
    .filter((s) => filterSubject === 'all' || s.id === filterSubject)
    .flatMap((s) =>
      s.chapters.flatMap((ch) =>
        ch.lectures.map((lec) => ({
          subjectId: s.id,
          subjectName: s.name,
          chapterId: ch.id,
          chapterNumber: ch.number,
          chapterTitle: ch.title,
          lecture: lec,
        }))
      )
    );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold mb-2">
              <BookCopy className="w-3.5 h-3.5" />
              PCTB Textbooks & Chapter Video Lectures
            </div>
            <h2 className="text-2xl font-bold text-slate-900 font-serif">
              PDF Books & Video Lectures Library
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Access all 9 Punjab Curriculum & Textbook Board (PCTB) Class 9 books, chapter indexes, printable notes, and guided video lectures.
            </p>
          </div>

          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setTab('books')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                tab === 'books' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              PDF Books (9)
            </button>
            <button
              onClick={() => setTab('lectures')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                tab === 'lectures' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600'
              }`}
            >
              Video Lectures ({lectureEntries.length})
            </button>
          </div>
        </div>
      </div>

      {tab === 'books' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {allSubjects.map((sub) => (
            <div key={sub.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${sub.badgeBg} ${sub.badgeText}`}>
                    {sub.code}
                  </span>
                  <span className="text-xs text-slate-500">{sub.bookInfo.totalPages} Pages</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{sub.name} Textbook</h3>
                <p className="text-xs text-slate-500 mt-0.5">{sub.bookInfo.publisher}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {sub.bookInfo.mediums.map((m, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium">
                      {m}
                    </span>
                  ))}
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                    {sub.chapters.length} Chapters
                  </span>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 max-h-36 overflow-y-auto">
                  {sub.chapters.slice(0, 5).map((ch) => (
                    <button
                      key={ch.id}
                      onClick={() => onOpenChapter(sub.id, ch.id)}
                      className="w-full text-left text-xs text-slate-600 hover:text-indigo-700 flex items-center justify-between py-0.5"
                    >
                      <span className="truncate">
                        Ch {ch.number}: {ch.title}
                      </span>
                      <ArrowRight className="w-3 h-3 shrink-0" />
                    </button>
                  ))}
                  {sub.chapters.length > 5 && (
                    <div className="text-[11px] text-slate-400">
                      + {sub.chapters.length - 5} more chapters inside Explorer
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 mt-5 pt-3 border-t border-slate-100">
                <a
                  href={sub.bookInfo.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  Official PCTB PDF
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => onOpenChapter(sub.id, sub.chapters[0].id)}
                  className="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 inline-flex items-center gap-1"
                  title="Open Notes & Print PDF"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Notes
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterSubject('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                filterSubject === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              All Subjects
            </button>
            {allSubjects.map((sub) => (
              <button
                key={sub.id}
                onClick={() => setFilterSubject(sub.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                  filterSubject === sub.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                {sub.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lectureEntries.map((entry) => (
              <div key={entry.lecture.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-indigo-700">{entry.subjectName}</span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md">
                      <Clock className="w-3 h-3" />
                      {entry.lecture.duration}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm leading-snug mb-1">
                    {entry.lecture.title}
                  </h3>
                  <p className="text-xs text-slate-500 mb-3">
                    Ch {entry.chapterNumber}: {entry.chapterTitle} • {entry.lecture.instructor}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {entry.lecture.topics.map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100">
                  <button
                    onClick={() =>
                      setActiveLecture({
                        subjectName: entry.subjectName,
                        chapterTitle: `Ch ${entry.chapterNumber}: ${entry.chapterTitle}`,
                        lecture: entry.lecture,
                      })
                    }
                    className="flex-1 px-3 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <PlayCircle className="w-4 h-4" />
                    Watch Lecture
                  </button>
                  <button
                    onClick={() => onOpenChapter(entry.subjectId, entry.chapterId)}
                    className="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200"
                  >
                    Notes
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeLecture && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="bg-slate-900 text-white p-5 flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                  {activeLecture.subjectName} • {activeLecture.chapterTitle}
                </div>
                <h3 className="text-lg font-bold mt-1">{activeLecture.lecture.title}</h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  {activeLecture.lecture.instructor} • {activeLecture.lecture.duration}
                </p>
              </div>
              <button onClick={() => setActiveLecture(null)} className="p-1.5 rounded-lg hover:bg-white/10">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <div className="text-xs font-bold uppercase text-slate-500 mb-2">Key Study Takeaways</div>
                <ul className="space-y-2">
                  {activeLecture.lecture.keyTakeaways.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(activeLecture.lecture.youtubeSearchQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 inline-flex items-center gap-2"
                >
                  <PlayCircle className="w-4 h-4" />
                  Open Lecture on YouTube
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
