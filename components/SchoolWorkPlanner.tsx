import React, { useState } from 'react';
import {
  ClipboardList,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Calendar,
  BookOpen,
} from 'lucide-react';
import { allSubjects } from '../data';
import { SchoolTask, SubjectId } from '../types';

interface SchoolWorkPlannerProps {
  tasks: SchoolTask[];
  onAddTask: (task: Omit<SchoolTask, 'id' | 'completed'>) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  completedChapters: string[];
  onOpenSubject: (subjectId: SubjectId) => void;
}

export const SchoolWorkPlanner: React.FC<SchoolWorkPlannerProps> = ({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  completedChapters,
  onOpenSubject,
}) => {
  const [title, setTitle] = useState('');
  const [subjectId, setSubjectId] = useState<SubjectId>('mathematics');
  const [type, setType] = useState<SchoolTask['type']>('Homework');
  const [dueDate, setDueDate] = useState('Tomorrow');
  const [notes, setNotes] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'done'>('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTask({
      title: title.trim(),
      subjectId,
      type,
      dueDate: dueDate.trim() || 'Today',
      notes: notes.trim() || undefined,
    });
    setTitle('');
    setNotes('');
  };

  const filteredTasks = tasks.filter((t) => {
    if (filterStatus === 'pending') return !t.completed;
    if (filterStatus === 'done') return t.completed;
    return true;
  });

  const totalChapters = allSubjects.reduce((acc, s) => acc + s.chapters.length, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Add Homework / School Work Form */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold mb-2">
            <ClipboardList className="w-3.5 h-3.5" />
            School Work & Homework Manager
          </div>
          <h2 className="text-xl font-bold text-slate-900 font-serif mb-1">
            Add Homework or Exam Task
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Organize daily school assignments, class tests, and chapter revisions (saved automatically on your device).
          </p>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Task / Homework Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Solve Ex 1.6 Cramer's Rule Q.1–Q.4"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
                <select
                  value={subjectId}
                  onChange={(e) => setSubjectId(e.target.value as SubjectId)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {allSubjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Work Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as SchoolTask['type'])}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Homework">Homework</option>
                  <option value="Assignment">Assignment</option>
                  <option value="Test Prep">Test Prep</option>
                  <option value="Revision">Revision</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Due Date / Day</label>
              <input
                type="text"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                placeholder="e.g., Tomorrow, Monday, 12 Dec"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Notes (Optional)</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Page numbers, teacher instructions, or key formulas..."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 flex items-center justify-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add to School Work List
            </button>
          </form>
        </div>

        {/* Task List */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Your School Work & Homework</h3>
              <p className="text-xs text-slate-500">
                {tasks.filter((t) => t.completed).length} of {tasks.length} tasks completed
              </p>
            </div>
            <div className="flex bg-slate-100 p-1 rounded-xl">
              {(['all', 'pending', 'done'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize ${
                    filterStatus === status ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredTasks.length === 0 ? (
              <div className="p-8 text-center rounded-xl border border-dashed border-slate-200 text-sm text-slate-500">
                No tasks in this view. Add a homework or test prep item on the left.
              </div>
            ) : (
              filteredTasks.map((task) => {
                const sub = allSubjects.find((s) => s.id === task.subjectId);
                return (
                  <div
                    key={task.id}
                    className={`p-4 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                      task.completed
                        ? 'bg-slate-50 border-slate-200 opacity-75'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <button
                      onClick={() => onToggleTask(task.id)}
                      className="mt-0.5 text-slate-400 hover:text-emerald-600 shrink-0"
                      aria-label="Toggle task completion"
                    >
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        {sub && (
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${sub.badgeBg} ${sub.badgeText}`}>
                            {sub.name}
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold">
                          {task.type}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                          <Calendar className="w-3 h-3" />
                          {task.dueDate}
                        </span>
                      </div>
                      <div className={`text-sm font-semibold ${task.completed ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                        {task.title}
                      </div>
                      {task.notes && <p className="text-xs text-slate-500 mt-1">{task.notes}</p>}
                    </div>

                    <button
                      onClick={() => onDeleteTask(task.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      aria-label="Delete task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Subject-wise Study Progress Map */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Class 9th Syllabus Completion Progress</h3>
            <p className="text-xs text-slate-500">
              {completedChapters.length} of {totalChapters} total chapters marked as revised across all 9 subjects.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {allSubjects.map((sub) => {
            const done = sub.chapters.filter((ch) => completedChapters.includes(ch.id)).length;
            const pct = Math.round((done / sub.chapters.length) * 100);
            return (
              <div key={sub.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-bold text-slate-900 text-sm">{sub.name}</span>
                  <span className="text-xs font-bold text-emerald-700">
                    {done}/{sub.chapters.length} ({pct}%)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden mb-3">
                  <div
                    className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <button
                  onClick={() => onOpenSubject(sub.id)}
                  className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 inline-flex items-center gap-1"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Continue Studying
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
