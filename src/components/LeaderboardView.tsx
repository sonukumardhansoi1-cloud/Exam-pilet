import React, { useState, useEffect } from 'react';
import { Trophy, Flame, Award, Medal, Crown } from 'lucide-react';
import { LeaderboardUser } from '../types';

export const LeaderboardView: React.FC = () => {
  const [users, setUsers] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/leaderboard')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setUsers(Array.isArray(data) ? data : []))
      .catch((err) => console.warn('Fetch error in LeaderboardView:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-amber-600/80 via-orange-600/80 to-yellow-600/80 backdrop-blur-md border border-white/20 rounded-3xl p-6 md:p-8 text-white shadow-2xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 border border-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider">
          <Crown className="w-4 h-4 text-yellow-200" />
          <span>Global Student Standings</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
          ExamPilot All-India Leaderboard
        </h1>
        <p className="text-amber-100 text-sm max-w-xl">
          Top performers ranked by XP gained through daily streak consistency, AI Math problems solved, and high-scoring Mock Tests.
        </p>
      </div>

      {/* Leaderboard Table */}
      <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-xl overflow-hidden">
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {users.map((u) => {
            let rankBadge = (
              <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-extrabold text-sm flex items-center justify-center">
                #{u.rank}
              </span>
            );

            if (u.rank === 1) {
              rankBadge = (
                <div className="w-8 h-8 rounded-full bg-amber-400 text-slate-900 font-extrabold text-sm flex items-center justify-center shadow-md">
                  🥇
                </div>
              );
            } else if (u.rank === 2) {
              rankBadge = (
                <div className="w-8 h-8 rounded-full bg-slate-300 text-slate-900 font-extrabold text-sm flex items-center justify-center shadow-md">
                  🥈
                </div>
              );
            } else if (u.rank === 3) {
              rankBadge = (
                <div className="w-8 h-8 rounded-full bg-amber-700 text-white font-extrabold text-sm flex items-center justify-center shadow-md">
                  🥉
                </div>
              );
            }

            const isYou = u.name.includes('(You)');

            return (
              <div
                key={u.userId}
                className={`p-4 flex items-center justify-between transition-colors ${
                  isYou
                    ? 'bg-blue-50/80 dark:bg-blue-950/30 border-l-4 border-blue-600'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  {rankBadge}
                  <img
                    src={u.avatar}
                    alt={u.name}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-200 dark:ring-slate-700"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <span>{u.name}</span>
                      {isYou && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-600 text-white uppercase">
                          You
                        </span>
                      )}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{u.targetExam}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-bold">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Flame className="w-4 h-4 fill-amber-500" />
                    <span>{u.streak}d</span>
                  </div>
                  <div className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400">
                    <Award className="w-4 h-4" />
                    <span>{u.xp} XP</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
