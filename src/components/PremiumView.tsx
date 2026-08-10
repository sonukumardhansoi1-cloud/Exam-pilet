import React, { useState } from 'react';
import { Crown, CheckCircle2, Zap, Shield, Sparkles } from 'lucide-react';

export const PremiumView: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');

  const handleSubscribe = (planName: string, price: string) => {
    alert(`Initiating Razorpay Payment for ${planName} (${price})... Payment Gateway ready!`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-amber-500/80 via-orange-600/80 to-amber-600/80 backdrop-blur-md border border-white/20 p-8 text-white shadow-2xl text-center space-y-3 overflow-hidden">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 border border-white/20 backdrop-blur-md text-xs font-extrabold uppercase tracking-wider">
          <Crown className="w-4 h-4 text-yellow-200" />
          <span>ExamPilot Pro Membership</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight">
          Supercharge Your Exam Preparation
        </h1>
        <p className="text-amber-100 text-sm max-w-xl mx-auto">
          Unlock unlimited AI OCR Math Solvers, full-length AIR Mock Test series, offline PDF downloads, and 24/7 dedicated AI Doubt Tutor.
        </p>
      </div>

      {/* Plan Toggle */}
      <div className="flex justify-center">
        <div className="bg-white/40 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 backdrop-blur-md p-1.5 rounded-2xl flex items-center text-xs font-bold">
          <button
            onClick={() => setSelectedPlan('monthly')}
            className={`px-4 py-2 rounded-xl transition-all ${
              selectedPlan === 'monthly'
                ? 'bg-white/80 dark:bg-white/15 text-slate-900 dark:text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setSelectedPlan('yearly')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              selectedPlan === 'yearly'
                ? 'bg-white/80 dark:bg-white/15 text-slate-900 dark:text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <span>Annual Pass</span>
            <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-emerald-500 text-white">
              SAVE 50%
            </span>
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Free Plan */}
        <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/80 dark:border-white/10 shadow-xl space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Standard Free Pass</h3>
            <p className="text-xs text-slate-500 mt-1">Essential practice for beginners</p>
            <div className="mt-4">
              <span className="text-3xl font-black text-slate-900 dark:text-white">₹0</span>
              <span className="text-xs text-slate-400"> / forever</span>
            </div>
          </div>

          <ul className="space-y-3 text-xs text-slate-700 dark:text-slate-300 font-medium">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>10 AI Math Solvers per day</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Access to standard quizzes</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Daily Current Affairs & Bihar GK</span>
            </li>
          </ul>

          <button
            disabled
            className="w-full py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 text-xs font-bold uppercase tracking-wider"
          >
            Current Active Plan
          </button>
        </div>

        {/* Pro Plan */}
        <div className="relative bg-white dark:bg-slate-900 rounded-2xl p-6 border-2 border-amber-500 shadow-xl space-y-6">
          <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-extrabold text-[10px] uppercase tracking-wider">
            Most Popular
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>ExamPilot Pro All-Access</span>
              <Crown className="w-4 h-4 text-amber-500" />
            </h3>
            <p className="text-xs text-slate-500 mt-1">For serious aspirants aiming top ranks</p>
            <div className="mt-4">
              <span className="text-3xl font-black text-slate-900 dark:text-white">
                {selectedPlan === 'yearly' ? '₹999' : '₹199'}
              </span>
              <span className="text-xs text-slate-400">
                {selectedPlan === 'yearly' ? ' / year (₹83/mo)' : ' / month'}
              </span>
            </div>
          </div>

          <ul className="space-y-3 text-xs text-slate-700 dark:text-slate-300 font-medium">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
              <span className="font-bold">UNLIMITED AI Math OCR Photo Solvers</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
              <span className="font-bold">Full Access to SSC, BPSC, RRB Mock Series</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
              <span>24/7 Priority AI Doubt Tutor</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Downloadable PDF Formula Sheets & Mindmaps</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Ad-Free Clean Learning Interface</span>
            </li>
          </ul>

          <button
            onClick={() =>
              handleSubscribe('ExamPilot Pro', selectedPlan === 'yearly' ? '₹999' : '₹199')
            }
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-amber-500/20 hover:opacity-95 transition-all"
          >
            Upgrade to Pro Now
          </button>
        </div>
      </div>
    </div>
  );
};
