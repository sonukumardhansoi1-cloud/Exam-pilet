import React, { useState, useEffect } from 'react';
import {
  Shield,
  PlusCircle,
  Users,
  BookOpen,
  Globe,
  BarChart3,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { ExamCategory, SubjectName, getSubjectHindiName } from '../types';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'analytics' | 'add-question' | 'add-article'>('analytics');

  // Form State for Adding Question
  const [qSubject, setQSubject] = useState<SubjectName>('Mathematics');
  const [qText, setQText] = useState('');
  const [qOptions, setQOptions] = useState(['', '', '', '']);
  const [qCorrect, setQCorrect] = useState(0);
  const [qExplanation, setQExplanation] = useState('');
  const [qDifficulty, setQDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [qSuccess, setQSuccess] = useState(false);

  // Form State for Adding Current Affairs
  const [caTitle, setCaTitle] = useState('');
  const [caSummary, setCaSummary] = useState('');
  const [caCategory, setCaCategory] = useState<'National' | 'International' | 'Economy' | 'Science & Tech' | 'Sports' | 'Bihar Special'>('Bihar Special');
  const [caContent, setCaContent] = useState('');
  const [caSuccess, setCaSuccess] = useState(false);

  useEffect(() => {
    fetch('/api/admin/analytics')
      .then((r) => r.json())
      .then(setStats)
      .catch(console.error);
  }, []);

  const handleAddQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: qSubject,
          questionText: qText,
          options: qOptions,
          correctAnswer: qCorrect,
          explanation: qExplanation,
          difficulty: qDifficulty,
          examCategories: ['SSC', 'Bihar Exams', 'Railway']
        })
      });

      if (res.ok) {
        setQSuccess(true);
        setQText('');
        setQExplanation('');
        setTimeout(() => setQSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/current-affairs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: caTitle,
          summary: caSummary,
          category: caCategory,
          content: caContent,
          keyTakeaways: [caSummary]
        })
      });

      if (res.ok) {
        setCaSuccess(true);
        setCaTitle('');
        setCaSummary('');
        setCaContent('');
        setTimeout(() => setCaSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Banner */}
      <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
            <Shield className="w-4 h-4" /> ExamPilot Portal Control
          </span>
          <h1 className="text-2xl font-extrabold mt-1">Admin Command Center</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'analytics' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            Analytics
          </button>
          <button
            onClick={() => setActiveTab('add-question')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'add-question' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            + Add Question
          </button>
          <button
            onClick={() => setActiveTab('add-article')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'add-article' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            + Add News/GK
          </button>
        </div>
      </div>

      {/* Analytics Tab */}
      {activeTab === 'analytics' && stats && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-xs text-slate-500 font-semibold block">Total Registered Students</span>
              <span className="text-2xl font-black text-slate-900 dark:text-white mt-1 block">
                {stats.totalStudents.toLocaleString()}
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-xs text-slate-500 font-semibold block">AI Math Queries Solved</span>
              <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-1 block">
                {stats.aiQueriesSolved.toLocaleString()}
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-xs text-slate-500 font-semibold block">Mock Tests Attempted</span>
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1 block">
                {stats.mockTestsAttempted.toLocaleString()}
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-xs text-slate-500 font-semibold block">Pro Subscribers</span>
              <span className="text-2xl font-black text-amber-500 mt-1 block">
                {stats.premiumSubscribers.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Add Question Form */}
      {activeTab === 'add-question' && (
        <form onSubmit={handleAddQuestion} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Add New MCQ to Question Bank</h2>

          {qSuccess && (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500 text-emerald-600 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Question added to database successfully!
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Subject</label>
              <select
                value={qSubject}
                onChange={(e) => setQSubject(e.target.value as SubjectName)}
                className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800"
              >
                {['Mathematics', 'Physics', 'Chemistry', 'Bihar GK', 'Polity', 'History'].map((s) => (
                  <option key={s} value={s}>{s} ({getSubjectHindiName(s)})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Difficulty</label>
              <select
                value={qDifficulty}
                onChange={(e) => setQDifficulty(e.target.value as any)}
                className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Question Text</label>
            <textarea
              value={qText}
              onChange={(e) => setQText(e.target.value)}
              required
              rows={2}
              className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800"
              placeholder="Enter question text..."
            />
          </div>

          {/* Options */}
          <div className="grid grid-cols-2 gap-3">
            {qOptions.map((opt, i) => (
              <div key={i}>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                  Option {String.fromCharCode(65 + i)}
                </label>
                <input
                  type="text"
                  value={opt}
                  onChange={(e) => {
                    const newOpts = [...qOptions];
                    newOpts[i] = e.target.value;
                    setQOptions(newOpts);
                  }}
                  required
                  className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800"
                />
              </div>
            ))}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Correct Option Index</label>
            <select
              value={qCorrect}
              onChange={(e) => setQCorrect(Number(e.target.value))}
              className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800"
            >
              <option value={0}>Option A</option>
              <option value={1}>Option B</option>
              <option value={2}>Option C</option>
              <option value={3}>Option D</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Explanation</label>
            <textarea
              value={qExplanation}
              onChange={(e) => setQExplanation(e.target.value)}
              required
              rows={2}
              className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold text-xs uppercase"
          >
            Publish Question
          </button>
        </form>
      )}

      {/* Add Article Form */}
      {activeTab === 'add-article' && (
        <form onSubmit={handleAddArticle} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Publish Current Affairs Bulletin</h2>

          {caSuccess && (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500 text-emerald-600 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Article published to feed!
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Title</label>
            <input
              type="text"
              value={caTitle}
              onChange={(e) => setCaTitle(e.target.value)}
              required
              className="w-full p-2.5 rounded-lg border text-xs bg-slate-50 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Category</label>
            <select
              value={caCategory}
              onChange={(e) => setCaCategory(e.target.value as any)}
              className="w-full p-2.5 rounded-lg border text-xs bg-slate-50 dark:bg-slate-800"
            >
              <option value="Bihar Special">Bihar Special</option>
              <option value="National">National</option>
              <option value="International">International</option>
              <option value="Economy">Economy</option>
              <option value="Science & Tech">Science & Tech</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Summary</label>
            <textarea
              value={caSummary}
              onChange={(e) => setCaSummary(e.target.value)}
              required
              rows={2}
              className="w-full p-2.5 rounded-lg border text-xs bg-slate-50 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Full Content</label>
            <textarea
              value={caContent}
              onChange={(e) => setCaContent(e.target.value)}
              required
              rows={4}
              className="w-full p-2.5 rounded-lg border text-xs bg-slate-50 dark:bg-slate-800"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs uppercase"
          >
            Publish Article
          </button>
        </form>
      )}
    </div>
  );
};
