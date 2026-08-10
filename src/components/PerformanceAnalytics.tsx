import React, { useState } from 'react';
import {
  TrendingUp,
  Award,
  Target,
  BarChart2,
  Calendar,
  CheckCircle,
  HelpCircle,
  Clock,
  Zap,
  ArrowUpRight,
  PieChart as PieIcon,
  Compass
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis
} from 'recharts';

// Generate 30 days mock test progress data
const generate30DayData = () => {
  const data = [];
  const today = new Date();
  
  // Base scores starting around 62% and improving to ~88% over 30 days
  const baseScores = [
    62, 64, 61, 65, 68, 67, 70, 69, 72, 71, 74, 73, 76, 78, 77,
    79, 81, 80, 82, 84, 83, 85, 87, 86, 88, 87, 89, 90, 88, 92
  ];

  const accuracyData = [
    70, 72, 68, 71, 75, 74, 77, 76, 80, 78, 82, 81, 84, 85, 83,
    86, 88, 87, 89, 91, 90, 92, 94, 93, 95, 94, 96, 96, 95, 97
  ];

  const testNames = [
    'BPSC Prelims Mock 1', 'SSC CGL Tier-1 Test 1', 'Bihar SI Practice', 
    'BPSC Full Mock 2', 'SSC Reasoning Drill', 'GK Daily Booster',
    'BPSC History Special', 'SSC CGL Tier-1 Test 2', 'Math Speed Test',
    'BPSC Bihar Special', 'SSC CGL Tier-1 Test 3', 'Polity & Const.',
    'BPSC Prelims Mock 3', 'Full Mock Test 4', 'Science Revision',
    'SSC CGL Tier-1 Test 4', 'BPSC Prelims Mock 4', 'Current Affairs Test',
    'SSC Reasoning Drill 2', 'BPSC Full Mock 5', 'Math Speed Test 2',
    'SSC CGL Tier-1 Test 5', 'BPSC Prelims Mock 5', 'Bihar GK Marathon',
    'SSC CGL Full Mock 6', 'BPSC Grand Mock 6', 'SSC Tier-1 Final Polish',
    'BPSC AIR Rank Predictor Test', 'SSC CGL Pre-Exam Mock', 'BPSC AIR Rank Master Test'
  ];

  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dayStr = d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
    const idx = 29 - i;
    const score = baseScores[idx];
    const accuracy = accuracyData[idx];
    const predictedRank = Math.max(12, Math.round(15000 * Math.pow(0.88, idx / 3)));

    data.push({
      date: dayStr,
      fullDate: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
      testName: testNames[idx] || `Mock Test ${idx + 1}`,
      scorePercent: score,
      accuracyPercent: accuracy,
      predictedRank: predictedRank,
      mathScore: Math.min(100, Math.round(score * 0.95 + (idx % 5))),
      reasoningScore: Math.min(100, Math.round(score * 1.02 - (idx % 3))),
      gkScore: Math.min(100, Math.round(score * 0.90 + (idx % 7))),
    });
  }
  return data;
};

const full30DayData = generate30DayData();

const subjectBreakdown = [
  { name: 'Quantitative Aptitude (गणित)', score: 88, total: 100, color: '#3B82F6' },
  { name: 'Bihar GK & GA (बिहार सामान्य ज्ञान)', score: 82, total: 100, color: '#10B981' },
  { name: 'Logical Reasoning (तर्कशक्ति)', score: 94, total: 100, color: '#8B5CF6' },
  { name: 'General Science (सामान्य विज्ञान)', score: 85, total: 100, color: '#F59E0B' },
  { name: 'Language (भाषा: हिन्दी/अंग्रेजी)', score: 90, total: 100, color: '#EC4899' },
];

const pieChartData = [
  { name: 'Quant (गणित)', value: 30, color: '#3B82F6' },
  { name: 'Bihar GK (बिहार जीके)', value: 28, color: '#10B981' },
  { name: 'Reasoning (तर्कशक्ति)', value: 22, color: '#8B5CF6' },
  { name: 'General Science (विज्ञान)', value: 12, color: '#F59E0B' },
  { name: 'Language (भाषा)', value: 8, color: '#EC4899' },
];

const readinessRadialData = [
  { name: 'Syllabus', value: 88, fill: '#3B82F6' },
  { name: 'Accuracy', value: 92, fill: '#10B981' },
  { name: 'Speed/Time', value: 84, fill: '#8B5CF6' },
  { name: 'Retention', value: 90, fill: '#F59E0B' },
];

export const PerformanceAnalytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'7' | '14' | '30'>('30');
  const [activeMetric, setActiveMetric] = useState<'score' | 'accuracy' | 'rank'>('score');

  const filteredData = React.useMemo(() => {
    const days = parseInt(timeRange, 10);
    return full30DayData.slice(full30DayData.length - days);
  }, [timeRange]);

  // Summary Metrics
  const avgScore = Math.round(
    filteredData.reduce((acc, curr) => acc + curr.scorePercent, 0) / filteredData.length
  );
  const avgAccuracy = Math.round(
    filteredData.reduce((acc, curr) => acc + curr.accuracyPercent, 0) / filteredData.length
  );
  const latestScore = filteredData[filteredData.length - 1].scorePercent;
  const initialScore = filteredData[0].scorePercent;
  const scoreImprovement = latestScore - initialScore;
  const totalTests = filteredData.length;
  const bestAIRRank = Math.min(...filteredData.map((d) => d.predictedRank));

  return (
    <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/80 dark:border-white/10 shadow-xl space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold text-xs mb-1 border border-blue-500/20">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>AI Exam Analytics & 30-Day Trend</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Mock Test Performance Tracking
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time score trajectory, accuracy consistency, and predicted All India Rank (AIR)
          </p>
        </div>

        {/* Time Filter Controls */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-white/5 p-1 rounded-2xl border border-slate-200/60 dark:border-white/10 self-start sm:self-auto">
          {(['7', '14', '30'] as const).map((days) => (
            <button
              key={days}
              onClick={() => setTimeRange(days)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                timeRange === days
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Last {days} Days
            </button>
          ))}
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div
          onClick={() => setActiveMetric('score')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            activeMetric === 'score'
              ? 'bg-blue-500/10 dark:bg-blue-500/20 border-blue-500/50 shadow-md ring-2 ring-blue-500/20'
              : 'bg-white/50 dark:bg-white/5 border-slate-200/60 dark:border-white/10 hover:border-blue-500/30'
          }`}
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">Avg. Score</span>
            <Target className="w-4 h-4 text-blue-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900 dark:text-white">
              {avgScore}%
            </span>
            <span
              className={`text-xs font-bold flex items-center ${
                scoreImprovement >= 0 ? 'text-emerald-500' : 'text-rose-500'
              }`}
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
              {scoreImprovement >= 0 ? `+${scoreImprovement}%` : `${scoreImprovement}%`}
            </span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1">Overall test accuracy score</p>
        </div>

        <div
          onClick={() => setActiveMetric('accuracy')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            activeMetric === 'accuracy'
              ? 'bg-emerald-500/10 dark:bg-emerald-500/20 border-emerald-500/50 shadow-md ring-2 ring-emerald-500/20'
              : 'bg-white/50 dark:bg-white/5 border-slate-200/60 dark:border-white/10 hover:border-emerald-500/30'
          }`}
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">Accuracy Rate</span>
            <CheckCircle className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900 dark:text-white">
              {avgAccuracy}%
            </span>
            <span className="text-xs font-bold text-emerald-500 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> High
            </span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1">Negative marking prevention</p>
        </div>

        <div
          onClick={() => setActiveMetric('rank')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            activeMetric === 'rank'
              ? 'bg-purple-500/10 dark:bg-purple-500/20 border-purple-500/50 shadow-md ring-2 ring-purple-500/20'
              : 'bg-white/50 dark:bg-white/5 border-slate-200/60 dark:border-white/10 hover:border-purple-500/30'
          }`}
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">Best AIR Rank</span>
            <Award className="w-4 h-4 text-purple-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900 dark:text-white">
              AIR {bestAIRRank}
            </span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1">Predicted across {totalTests} mocks</p>
        </div>

        <div className="p-4 rounded-2xl border bg-white/50 dark:bg-white/5 border-slate-200/60 dark:border-white/10">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">Tests Taken</span>
            <BarChart2 className="w-4 h-4 text-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900 dark:text-white">
              {totalTests}
            </span>
            <span className="text-xs font-bold text-blue-500">
              100% Completed
            </span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1">In last {timeRange} days</p>
        </div>
      </div>

      {/* Main Recharts Area Chart */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-500" />
            <span>
              {activeMetric === 'score' && 'Mock Test Score Percentage Curve (%)'}
              {activeMetric === 'accuracy' && 'Accuracy Rate Consistency Curve (%)'}
              {activeMetric === 'rank' && 'Predicted All India Rank (AIR Trajectory)'}
            </span>
          </h3>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
            Showing {filteredData.length} Mock Tests
          </span>
        </div>

        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={filteredData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="accuracyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="rankGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fill: '#94A3B8', fontSize: 11 }}
                axisLine={{ stroke: '#334155', opacity: 0.2 }}
                tickLine={false}
              />
              <YAxis
                domain={activeMetric === 'rank' ? ['auto', 'auto'] : [40, 100]}
                tick={{ fill: '#94A3B8', fontSize: 11 }}
                axisLine={{ stroke: '#334155', opacity: 0.2 }}
                tickLine={false}
                reversed={activeMetric === 'rank'}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const d = payload[0].payload;
                    return (
                      <div className="bg-slate-900/95 dark:bg-slate-900/95 backdrop-blur-md text-white border border-slate-700/80 rounded-2xl p-3.5 shadow-2xl text-xs space-y-1.5 min-w-[180px]">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                          {d.fullDate}
                        </p>
                        <p className="font-bold text-blue-400">{d.testName}</p>
                        <div className="pt-1.5 border-t border-slate-800 space-y-1">
                          <div className="flex justify-between gap-4">
                            <span className="text-slate-400">Score %:</span>
                            <span className="font-bold text-blue-400">{d.scorePercent}%</span>
                          </div>
                          <div className="flex justify-between gap-4">
                            <span className="text-slate-400">Accuracy:</span>
                            <span className="font-bold text-emerald-400">{d.accuracyPercent}%</span>
                          </div>
                          <div className="flex justify-between gap-4">
                            <span className="text-slate-400">Predicted Rank:</span>
                            <span className="font-bold text-purple-400">AIR {d.predictedRank}</span>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              {activeMetric === 'score' && (
                <Area
                  type="monotone"
                  dataKey="scorePercent"
                  stroke="#3B82F6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#scoreGradient)"
                  activeDot={{ r: 6, stroke: '#60A5FA', strokeWidth: 2 }}
                />
              )}
              {activeMetric === 'accuracy' && (
                <Area
                  type="monotone"
                  dataKey="accuracyPercent"
                  stroke="#10B981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#accuracyGradient)"
                  activeDot={{ r: 6, stroke: '#34D399', strokeWidth: 2 }}
                />
              )}
              {activeMetric === 'rank' && (
                <Area
                  type="monotone"
                  dataKey="predictedRank"
                  stroke="#8B5CF6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#rankGradient)"
                  activeDot={{ r: 6, stroke: '#A78BFA', strokeWidth: 2 }}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Circular Charts Grid: Donut Pie Chart & Radial Bar Chart */}
      <div className="pt-4 border-t border-slate-200/60 dark:border-white/10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Donut Circle Chart - Subject Weightage */}
        <div className="bg-slate-50/50 dark:bg-white/5 rounded-2xl p-4 border border-slate-200/60 dark:border-white/10 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-blue-500" />
              <span>Exam Weightage & Question Share (%)</span>
            </h3>
            <span className="text-[11px] font-bold text-blue-500 bg-blue-500/10 px-2.5 py-0.5 rounded-full">
              100 Questions Total
            </span>
          </div>

          <div className="h-52 w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any) => [`${val}% Weightage`, 'Exam Share']}
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Donut Center Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
              <span className="text-xl font-black text-slate-900 dark:text-white">100%</span>
              <span className="text-[10px] font-bold text-slate-400">Coverage</span>
            </div>
          </div>

          {/* Legend Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-medium pt-1 border-t border-slate-200/50 dark:border-white/5">
            {pieChartData.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/60 dark:bg-white/5 border border-slate-200/40 dark:border-white/5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-slate-700 dark:text-slate-300">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>

        {/* Radial Circle Gauge - Readiness Index */}
        <div className="bg-slate-50/50 dark:bg-white/5 rounded-2xl p-4 border border-slate-200/60 dark:border-white/10 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-emerald-500" />
              <span>4-Pillar Exam Readiness Index</span>
            </h3>
            <span className="text-[11px] font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
              Overall: 88.5%
            </span>
          </div>

          <div className="h-52 w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="25%"
                outerRadius="90%"
                barSize={12}
                data={readinessRadialData}
              >
                <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                <RadialBar
                  background
                  clockWise
                  dataKey="value"
                  cornerRadius={10}
                >
                  {readinessRadialData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </RadialBar>
                <Tooltip
                  formatter={(val: any) => [`${val}% Score`, 'Readiness']}
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
              <span className="text-lg font-black text-slate-900 dark:text-white">AIR Tier 1</span>
              <span className="text-[10px] font-bold text-emerald-500">Ready</span>
            </div>
          </div>

          {/* Readiness Legend Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-medium pt-1 border-t border-slate-200/50 dark:border-white/5">
            {readinessRadialData.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/60 dark:bg-white/5 border border-slate-200/40 dark:border-white/5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.fill }} />
                <span className="text-slate-700 dark:text-slate-300">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subject Wise Mastery Bar Breakdown */}
      <div className="pt-4 border-t border-slate-200/60 dark:border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Subject-wise Average Accuracy (%)</span>
          </h3>
          <span className="text-xs text-blue-500 font-bold">Strongest: Reasoning (94%)</span>
        </div>

        <div className="h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={subjectBreakdown}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tick={{ fill: '#94A3B8', fontSize: 11 }} />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fill: '#94A3B8', fontSize: 11 }}
                width={140}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(val: any) => [`${val}%`, 'Accuracy']}
                contentStyle={{
                  backgroundColor: '#0F172A',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <Bar dataKey="score" radius={[0, 8, 8, 0]} barSize={16}>
                {subjectBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
