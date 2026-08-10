import React, { useState } from 'react';
import {
  Flame,
  Award,
  Trophy,
  Calculator,
  BookOpen,
  MessageSquareText,
  Globe,
  Sparkles,
  Zap,
  Bookmark,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Shield,
  FileText,
  Play
} from 'lucide-react';
import { UserProfile, Badge } from '../types';
import { PerformanceAnalytics } from './PerformanceAnalytics';
import { QuickQuizModal } from './QuickQuizModal';

interface DashboardProps {
  user: UserProfile;
  setUser?: React.Dispatch<React.SetStateAction<UserProfile>>;
  setActiveTab: (tab: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, setUser, setActiveTab }) => {
  const [isQuickQuizOpen, setIsQuickQuizOpen] = useState(false);

  const xpForNextLevel = user.level * 500;
  const xpProgress = Math.min(100, Math.round((user.xp / xpForNextLevel) * 100));

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Welcome Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-blue-600/80 via-indigo-600/80 to-purple-600/80 backdrop-blur-md p-6 md:p-8 text-white shadow-2xl overflow-hidden border border-white/20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white/20 border border-white/20 text-white font-bold text-xs backdrop-blur-md">
                Target Exam: {user.targetExam}
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-500/30 border border-amber-300/30 text-amber-200 font-bold text-xs flex items-center gap-1 backdrop-blur-md">
                <Flame className="w-3.5 h-3.5 fill-amber-300" /> {user.streak} Day Streak
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight">
              Welcome back, {user.name}! 👋
            </h1>
            <p className="text-blue-100/90 text-sm max-w-xl">
              You are on Level {user.level}. Complete daily AI Math problems, GK quizzes, and full mock tests to boost your AIR Rank.
            </p>
          </div>

          {/* Quick Stats Pill Grid */}
          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center shadow-lg">
              <span className="text-[10px] uppercase font-bold text-blue-100 block">Total XP</span>
              <span className="text-xl font-black text-amber-300">{user.xp}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center shadow-lg">
              <span className="text-[10px] uppercase font-bold text-blue-100 block">Badges</span>
              <span className="text-xl font-black text-cyan-300">{user.badges.length}</span>
            </div>
          </div>
        </div>

        {/* Level XP Progress Bar */}
        <div className="mt-6 pt-4 border-t border-white/10 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-blue-100">Level {user.level} Progress</span>
            <span className="text-cyan-300">{user.xp} / {xpForNextLevel} XP ({xpProgress}%)</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-black/20 overflow-hidden backdrop-blur-sm">
            <div
              className="h-full bg-gradient-to-r from-cyan-300 via-blue-300 to-amber-300 transition-all duration-500 rounded-full"
              style={{ width: `${xpProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Featured Quick Quiz Rapid-Fire Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-500/15 via-orange-500/15 to-purple-500/15 backdrop-blur-xl border border-amber-500/30 p-5 md:p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0 ring-2 ring-amber-500/30">
            <Zap className="w-8 h-8 fill-amber-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 text-[11px] font-extrabold uppercase tracking-wider border border-amber-500/30">
                Rapid-Fire Mode
              </span>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Target: {user.targetExam}
              </span>
            </div>
            <h2 className="text-lg md:text-xl font-black text-slate-900 dark:text-white mt-0.5">
              5-Question Quick Quiz Round
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Instantly tests random syllabus questions with instant answer explanations & +50 XP bonus.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsQuickQuizOpen(true)}
          className="w-full md:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-black text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-amber-500/25 transition-all hover:scale-105 active:scale-95 shrink-0"
        >
          <Play className="w-4 h-4 fill-slate-950" />
          <span>Start Quick Quiz ⚡</span>
        </button>
      </div>

      {/* Quick Access AI Tools Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <span>Quick Preparation Hub</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            onClick={() => setActiveTab('math-solver')}
            className="group p-6 rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 hover:border-blue-500/50 shadow-lg hover:shadow-xl hover:bg-white/90 dark:hover:bg-white/10 transition-all cursor-pointer space-y-3"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-500 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform font-bold">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-blue-500 transition-colors">
                AI Math Solver
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                OCR Photo upload & step-by-step Hindi/English solutions
              </p>
            </div>
            <div className="text-xs font-bold text-blue-500 dark:text-blue-400 flex items-center gap-1 pt-1">
              <span>Solve Now</span> <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div
            onClick={() => setActiveTab('ai-tutor')}
            className="group p-6 rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 hover:border-indigo-500/50 shadow-lg hover:shadow-xl hover:bg-white/90 dark:hover:bg-white/10 transition-all cursor-pointer space-y-3"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-500 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform font-bold">
              <MessageSquareText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-indigo-500 transition-colors">
                AI Doubt Tutor
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Ask any subject doubt in Polity, History, Science, Bihar GK
              </p>
            </div>
            <div className="text-xs font-bold text-indigo-500 dark:text-indigo-400 flex items-center gap-1 pt-1">
              <span>Ask Doubt</span> <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div
            onClick={() => setActiveTab('mock-tests')}
            className="group p-6 rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 hover:border-emerald-500/50 shadow-lg hover:shadow-xl hover:bg-white/90 dark:hover:bg-white/10 transition-all cursor-pointer space-y-3"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-500 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform font-bold">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-emerald-500 transition-colors">
                Full Mock Tests
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                SSC, BPSC, Railway, JEE timed exam interface & rank predictor
              </p>
            </div>
            <div className="text-xs font-bold text-emerald-500 dark:text-emerald-400 flex items-center gap-1 pt-1">
              <span>Start Test</span> <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div
            onClick={() => setActiveTab('current-affairs')}
            className="group p-6 rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 hover:border-cyan-500/50 shadow-lg hover:shadow-xl hover:bg-white/90 dark:hover:bg-white/10 transition-all cursor-pointer space-y-3"
          >
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-500 dark:text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform font-bold">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-cyan-500 transition-colors">
                Current Affairs & GK
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Daily news takeaways & retention quizzes
              </p>
            </div>
            <div className="text-xs font-bold text-cyan-500 dark:text-cyan-400 flex items-center gap-1 pt-1">
              <span>Read Bulletin</span> <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Performance Analytics Section (Recharts 30-Day Trend) */}
      <PerformanceAnalytics />

      {/* Badges Section */}
      <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/80 dark:border-white/10 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <span>Earned Achievements & Badges</span>
          </h2>
          <span className="text-xs font-bold text-blue-500 dark:text-blue-400">
            {user.badges.length} Unlocked
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {user.badges.map((b) => (
            <div
              key={b.id}
              className="p-4 rounded-2xl border border-slate-200/60 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-md text-center space-y-2"
            >
              <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">{b.title}</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Quiz Rapid-Fire Modal */}
      <QuickQuizModal
        isOpen={isQuickQuizOpen}
        onClose={() => setIsQuickQuizOpen(false)}
        user={user}
        onCompleteQuiz={(xpEarned) => {
          if (setUser) {
            setUser((prev) => ({ ...prev, xp: prev.xp + xpEarned }));
          }
        }}
      />
    </div>
  );
};
