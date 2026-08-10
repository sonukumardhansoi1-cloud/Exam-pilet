import React, { useState, useEffect } from 'react';
import {
  Globe,
  Calendar,
  Search,
  BookOpen,
  CheckCircle2,
  Bookmark,
  Share2,
  Sparkles,
  Award,
  ChevronRight
} from 'lucide-react';
import { CurrentAffairsArticle } from '../types';

export const CurrentAffairsView: React.FC = () => {
  const [articles, setArticles] = useState<CurrentAffairsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<CurrentAffairsArticle | null>(null);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'National', 'International', 'Economy', 'Science & Tech', 'Sports', 'Bihar Special'];

  useEffect(() => {
    fetch('/api/articles')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const artList = Array.isArray(data) ? data : [];
        setArticles(artList);
        if (artList.length > 0) setActiveArticle(artList[0]);
      })
      .catch((err) => console.warn('Fetch error in CurrentAffairsView:', err))
      .finally(() => setLoading(false));
  }, []);

  const filteredArticles = articles.filter((art) => {
    const matchesCat = selectedCategory === 'All' || art.category === selectedCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-teal-600/80 via-emerald-600/80 to-cyan-600/80 backdrop-blur-md border border-white/20 rounded-3xl p-6 md:p-8 text-white shadow-2xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 border border-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider">
          <Globe className="w-4 h-4 text-emerald-300" />
          <span>Daily Exam Bulletin & Bihar GK</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
          Current Affairs & General Knowledge Digest
        </h1>
        <p className="text-emerald-100 text-sm max-w-2xl">
          Updated daily with high-yield news, key takeaways, and instant retention MCQs designed for UPSC, BPSC, SSC, Railway, and Banking exams.
        </p>
      </div>

      {/* Filter Bar & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/80 dark:bg-white/5 backdrop-blur-xl p-4 rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-xl">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-white/40 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-white/10 backdrop-blur-md hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search news or topic..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-300/60 dark:border-white/10 bg-white/50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 backdrop-blur-md"
          />
        </div>
      </div>

      {/* Main Grid: List on Left, Active Article Details on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Articles List */}
        <div className="lg:col-span-5 space-y-3 max-h-[600px] overflow-y-auto pr-1">
          {filteredArticles.map((art) => {
            const isSelected = activeArticle?.id === art.id;
            return (
              <div
                key={art.id}
                onClick={() => {
                  setActiveArticle(art);
                  setSelectedQuizOption(null);
                }}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400">
                    {art.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {art.date}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 mb-1">
                  {art.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                  {art.summary}
                </p>
              </div>
            );
          })}
        </div>

        {/* Selected Article Detail Box */}
        <div className="lg:col-span-7">
          {activeArticle ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase">
                    {activeArticle.category}
                  </span>
                  <span className="text-xs text-slate-400">{activeArticle.date}</span>
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white leading-tight">
                  {activeArticle.title}
                </h2>
              </div>

              {/* Full Content */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 text-sm text-slate-800 dark:text-slate-200 leading-relaxed border border-slate-100 dark:border-slate-800">
                {activeArticle.content}
              </div>

              {/* Key Takeaways Bullet List */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-500" />
                  Key Exam Takeaways (For Notes & Revision)
                </h4>
                <ul className="space-y-1.5">
                  {activeArticle.keyTakeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Embedded Retention Quiz Question */}
              {activeArticle.quizQuestion && (
                <div className="p-5 rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/20 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                      <Award className="w-4 h-4" /> Quick Retention Check (+20 XP)
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {activeArticle.quizQuestion.question}
                  </p>

                  <div className="space-y-2">
                    {activeArticle.quizQuestion.options.map((opt, idx) => {
                      const isSelected = selectedQuizOption === idx;
                      const isCorrect = idx === activeArticle.quizQuestion?.correctIndex;
                      let style = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100';

                      if (selectedQuizOption !== null) {
                        if (isCorrect) style = 'bg-emerald-500 text-white font-bold border-emerald-500';
                        else if (isSelected && !isCorrect) style = 'bg-rose-500 text-white font-bold border-rose-500';
                      }

                      return (
                        <button
                          key={idx}
                          onClick={() => setSelectedQuizOption(idx)}
                          disabled={selectedQuizOption !== null}
                          className={`w-full text-left p-3 rounded-lg border text-xs transition-all flex items-center justify-between ${style}`}
                        >
                          <span>{opt}</span>
                          {selectedQuizOption !== null && isCorrect && <CheckCircle2 className="w-4 h-4" />}
                        </button>
                      );
                    })}
                  </div>

                  {selectedQuizOption !== null && (
                    <div className="p-3 rounded-lg bg-white dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                      <span className="font-bold block mb-1">Explanation:</span>
                      {activeArticle.quizQuestion.explanation}
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              Select an article to view details
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
