import React, { useState, useEffect } from 'react';
import {
  FileText,
  Download,
  BookOpen,
  Search,
  CheckCircle2,
  Lock,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { StudyNote, SubjectName, getSubjectHindiName } from '../types';

export const NotesView: React.FC = () => {

  const [notes, setNotes] = useState<StudyNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [selectedNote, setSelectedNote] = useState<StudyNote | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetch('/api/notes')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const noteList = Array.isArray(data) ? data : [];
        setNotes(noteList);
        if (noteList.length > 0) setSelectedNote(noteList[0]);
      })
      .catch((err) => console.warn('Fetch error in NotesView:', err))
      .finally(() => setLoading(false));
  }, []);

  const subjects = ['All', 'Mathematics', 'Bihar GK', 'Polity', 'Physics', 'History'];

  const filteredNotes = notes.filter((n) => {
    const matchesSub = selectedSubject === 'All' || n.subject === selectedSubject;
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.chapter.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSub && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-purple-600/80 via-indigo-600/80 to-blue-600/80 backdrop-blur-md border border-white/20 rounded-3xl p-6 md:p-8 text-white shadow-2xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 border border-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider">
          <FileText className="w-4 h-4 text-purple-300" />
          <span>High-Yield Revision Material</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
          Exam Notes, Formula Sheets & Mindmaps
        </h1>
        <p className="text-purple-100 text-sm max-w-2xl">
          Curated notes for fast revision across Mathematics formulas, Bihar GK, Indian Polity, and General Science.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/80 dark:bg-white/5 backdrop-blur-xl p-4 rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-xl">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          {subjects.map((s) => (
            <button
              key={s}
              onClick={() => setSelectedSubject(s)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex flex-col items-center leading-tight ${
                selectedSubject === s
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-white/40 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-white/10 backdrop-blur-md hover:bg-white/10'
              }`}
            >
              <span>{s}</span>
              <span className="text-[10px] font-normal opacity-85">{getSubjectHindiName(s)}</span>
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search notes or formula..."
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* List of Notes */}
        <div className="lg:col-span-5 space-y-3">
          {filteredNotes.map((note) => {
            const isSelected = selectedNote?.id === note.id;
            return (
              <div
                key={note.id}
                onClick={() => setSelectedNote(note)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'border-purple-500 bg-purple-50/50 dark:bg-purple-950/20 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 mb-1.5">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-purple-600 dark:text-purple-400">
                    {note.subject} <span className="font-medium text-[10px] text-purple-500/80 dark:text-purple-300/80">({getSubjectHindiName(note.subject)})</span>
                  </span>
                  <span>{note.readTimeMinutes} Min Read</span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                  {note.title}
                </h3>
              </div>
            );
          })}
        </div>

        {/* Selected Note Content */}
        <div className="lg:col-span-7">
          {selectedNote ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                    {selectedNote.subject} • {selectedNote.chapter}
                  </span>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white leading-tight">
                    {selectedNote.title}
                  </h2>
                </div>

                <button
                  onClick={() => alert(`Downloading PDF sheet for: ${selectedNote.title}`)}
                  className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>PDF Sheet</span>
                </button>
              </div>

              {/* Note Content */}
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line overflow-x-auto">
                {selectedNote.contentMarkdown}
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              Select a note to read
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
