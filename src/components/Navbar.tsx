import React, { useState } from 'react';
import {
  BookOpen,
  Calculator,
  MessageSquareText,
  Flame,
  Award,
  Trophy,
  Globe,
  FileText,
  Crown,
  Shield,
  Menu,
  X,
  Sun,
  Moon,
  Zap,
  User,
  LayoutDashboard
} from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  user: UserProfile;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  activeTab,
  setActiveTab,
  darkMode,
  setDarkMode
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'math-solver', label: 'AI Math Solver', icon: Calculator, badge: 'AI' },
    { id: 'ai-tutor', label: 'Doubt Tutor', icon: MessageSquareText },
    { id: 'mock-tests', label: 'Mock Tests & Quizzes', icon: BookOpen },
    { id: 'current-affairs', label: 'Current Affairs & GK', icon: Globe },
    { id: 'notes', label: 'Notes & Sheets', icon: FileText },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'premium', label: 'Pro', icon: Crown, highlight: true }
  ];

  if (user.role === 'admin') {
    navItems.push({ id: 'admin', label: 'Admin', icon: Shield });
  }

  return (
    <nav className="sticky top-0 z-40 backdrop-blur-xl bg-white/70 dark:bg-slate-900/60 border-b border-slate-200/50 dark:border-white/10 transition-colors shadow-lg shadow-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform font-bold text-xl">
              E
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                ExamPilot
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 -mt-1">
                AI Prep & Math Solver
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white dark:bg-white/10 dark:border dark:border-white/10 dark:text-white font-bold shadow-sm'
                      : item.highlight
                      ? 'bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-300 hover:bg-amber-500/20 border border-amber-500/20'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-blue-500/80 text-white uppercase tracking-wider">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* User Profile & Dark Mode Toggle */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Streak & XP Pills */}
            <div className="flex items-center gap-2.5 bg-white/40 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold">
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Flame className="w-4 h-4 fill-amber-500" />
                <span>{user.streak}</span>
                <span className="text-[10px] uppercase text-slate-400 font-bold tracking-tight">Streak</span>
              </div>
              <div className="w-px h-3 bg-slate-300 dark:bg-white/10" />
              <div className="flex items-center gap-1 text-blue-500 dark:text-blue-400 font-bold">
                <Award className="w-4 h-4" />
                <span>{user.xp}</span>
                <span className="text-[10px] uppercase text-slate-400 font-bold tracking-tight">XP</span>
              </div>
            </div>

            {/* Dark Mode Switcher */}
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* User Avatar */}
            <button
              onClick={() => setActiveTab('dashboard')}
              className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800"
            >
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full ring-2 ring-blue-500/30 object-cover"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                  {user.name.charAt(0)}
                </div>
              )}
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 sm:hidden">
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 pt-2 pb-4 space-y-1">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full object-cover" />
              ) : (
                <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  {user.name.charAt(0)}
                </div>
              )}
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{user.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{user.targetExam}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
              <span className="text-amber-500">🔥 {user.streak}d</span>
              <span className="text-indigo-500">⭐ {user.xp} XP</span>
            </div>
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
};
