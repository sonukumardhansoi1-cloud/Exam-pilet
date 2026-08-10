import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Award,
  ChevronLeft,
  ChevronRight,
  Flag,
  RotateCcw,
  Sparkles,
  BarChart3,
  Trophy,
  Zap
} from 'lucide-react';
import { MockTest, MockTestAttempt, Quiz, QuizAttempt, ExamCategory, getSubjectHindiName } from '../types';

interface MockTestEngineProps {
  onAttemptComplete: () => void;
}

export const MockTestEngine: React.FC<MockTestEngineProps> = ({ onAttemptComplete }) => {
  const [mockTests, setMockTests] = useState<MockTest[]>([]);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedExamCat, setSelectedExamCat] = useState<ExamCategory | 'All'>('All');

  // Test Execution State
  const [activeTest, setActiveTest] = useState<MockTest | null>(null);
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [markedForReview, setMarkedForReview] = useState<Record<string, boolean>>({});
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState(0);
  const [testResult, setTestResult] = useState<MockTestAttempt | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch('/api/mock-tests').then((r) => (r.ok ? r.json() : [])),
      fetch('/api/quizzes').then((r) => (r.ok ? r.json() : []))
    ])
      .then(([mData, qData]) => {
        setMockTests(Array.isArray(mData) ? mData : []);
        setQuizzes(Array.isArray(qData) ? qData : []);
      })
      .catch((err) => console.warn('Fetch error in MockTestEngine:', err))
      .finally(() => setLoading(false));
  }, []);

  // Timer interval for test in progress
  useEffect(() => {
    if (!activeTest || testResult) return;
    const interval = setInterval(() => {
      setTimeRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeTest, testResult]);

  const startTest = (test: MockTest) => {
    setActiveTest(test);
    setActiveSectionIdx(0);
    setCurrentQuestionIdx(0);
    setUserAnswers({});
    setMarkedForReview({});
    setTimeRemainingSeconds(test.durationMinutes * 60);
    setTestResult(null);
  };

  const handleSelectOption = (qId: string, optIdx: number) => {
    setUserAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const toggleMarkForReview = (qId: string) => {
    setMarkedForReview((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const handleAutoSubmit = async () => {
    if (!activeTest || submitting) return;
    setSubmitting(true);

    try {
      const timeSpent = activeTest.durationMinutes * 60 - timeRemainingSeconds;
      const res = await fetch('/api/mock-tests/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mockTestId: activeTest.id,
          userAnswers,
          timeSpentSeconds: timeSpent
        })
      });

      const data = await res.json();
      setTestResult(data.attempt);
      onAttemptComplete();
    } catch (err) {
      console.error(err);
      alert('Error submitting test.');
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (totalSecs: number) => {
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const filteredMockTests = selectedExamCat === 'All'
    ? mockTests
    : mockTests.filter((m) => m.examCategory === selectedExamCat);

  // VIEW 1: Test Result Analysis View
  if (testResult && activeTest) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 shadow-md space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Mock Test Analysis Report
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {activeTest.title}
              </h2>
            </div>
            <button
              onClick={() => {
                setActiveTest(null);
                setTestResult(null);
              }}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200"
            >
              Back to Tests
            </button>
          </div>

          {/* Metric Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-blue-50 dark:bg-slate-800/60 border border-blue-200 dark:border-slate-700 text-center">
              <span className="text-xs text-slate-500 dark:text-slate-400 block font-semibold">Total Score</span>
              <span className="text-2xl font-black text-blue-600 dark:text-blue-400">
                {testResult.score} / {testResult.totalMarks}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-slate-800/60 border border-emerald-200 dark:border-slate-700 text-center">
              <span className="text-xs text-slate-500 dark:text-slate-400 block font-semibold">Accuracy</span>
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                {testResult.accuracyPercentage}%
              </span>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 dark:bg-slate-800/60 border border-amber-200 dark:border-slate-700 text-center">
              <span className="text-xs text-slate-500 dark:text-slate-400 block font-semibold">Est. AIR Rank</span>
              <span className="text-2xl font-black text-amber-600 dark:text-amber-400">
                #{testResult.rankEstimate} <span className="text-xs font-normal text-slate-500">of {testResult.totalCandidates}</span>
              </span>
            </div>

            <div className="p-4 rounded-xl bg-purple-50 dark:bg-slate-800/60 border border-purple-200 dark:border-slate-700 text-center">
              <span className="text-xs text-slate-500 dark:text-slate-400 block font-semibold">Time Taken</span>
              <span className="text-2xl font-black text-purple-600 dark:text-purple-400">
                {Math.floor(testResult.timeSpentSeconds / 60)}m {testResult.timeSpentSeconds % 60}s
              </span>
            </div>
          </div>

          {/* Sectional Breakdown */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Section-wise Performance Breakdown
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {testResult.sectionBreakdown.map((sec, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center justify-between font-bold text-sm text-slate-900 dark:text-white">
                    <span>{sec.sectionName}</span>
                    <span className="text-blue-600 dark:text-blue-400">Score: {sec.score}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="text-emerald-600 font-medium">✓ Correct: {sec.correct}</span>
                    <span className="text-rose-600 font-medium">✗ Wrong: {sec.incorrect}</span>
                    <span className="text-slate-400 font-medium">Skipped: {sec.unattempted}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Weak Topic Detector */}
          {testResult.weakTopics.length > 0 && (
            <div className="p-5 rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-950/20 space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" /> AI Weak Topic Alert
              </span>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Our Gemini AI engine detected errors in these key topics. Revisit formula sheets & AI solver for:
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {testResult.weakTopics.map((top, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-md bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold text-xs">
                    {top}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // VIEW 2: Active Test Exam Hall Interface
  if (activeTest) {
    const currentSection = activeTest.sections[activeSectionIdx];
    const currentQuestion = currentSection?.questions[currentQuestionIdx];

    return (
      <div className="max-w-6xl mx-auto px-4 py-6 space-y-4">
        {/* Exam Hall Header */}
        <div className="bg-slate-900 text-white rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
              Exam Hall Environment • {activeTest.examCategory}
            </span>
            <h2 className="text-base font-bold text-white">{activeTest.title}</h2>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center gap-3 bg-slate-800 px-4 py-2 rounded-xl font-mono text-lg font-bold text-amber-400 border border-slate-700">
            <Clock className="w-5 h-5 text-amber-400 animate-pulse" />
            <span>{formatTime(timeRemainingSeconds)}</span>
          </div>

          <button
            onClick={handleAutoSubmit}
            disabled={submitting}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider shadow-md"
          >
            Submit Test
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {activeTest.sections.map((sec, idx) => (
            <button
              key={sec.id}
              onClick={() => {
                setActiveSectionIdx(idx);
                setCurrentQuestionIdx(0);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex flex-col items-center leading-snug ${
                activeSectionIdx === idx
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              <span>{sec.name} ({sec.questions.length})</span>
              <span className="text-[10px] font-normal opacity-85">{getSubjectHindiName(sec.name)}</span>
            </button>
          ))}
        </div>

        {/* Question Area & Question Palette */}
        {currentQuestion && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Question Paper Box */}
            <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 pb-3 border-b border-slate-200 dark:border-slate-800">
                <span>
                  Question {currentQuestionIdx + 1} of {currentSection.questions.length}
                </span>
                <span className="text-emerald-600">
                  +{activeTest.positiveMark} / -{activeTest.negativeMark} Marks
                </span>
              </div>

              {/* Question Text (Bilingual English + Hindi) */}
              <div className="space-y-2">
                <p className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                  {currentQuestion.questionText}
                </p>
                {currentQuestion.questionTextHindi && (
                  <p className="text-sm font-medium text-blue-700 dark:text-blue-300 leading-relaxed bg-blue-50/60 dark:bg-blue-950/30 p-3 rounded-xl border border-blue-200/60 dark:border-blue-900/40">
                    🇮🇳 {currentQuestion.questionTextHindi}
                  </p>
                )}
              </div>

              {/* Options (Bilingual English + Hindi) */}
              <div className="space-y-3">
                {currentQuestion.options.map((opt, optIdx) => {
                  const isSelected = userAnswers[currentQuestion.id] === optIdx;
                  const optHindi = currentQuestion.optionsHindi?.[optIdx];
                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectOption(currentQuestion.id, optIdx)}
                      className={`w-full p-3.5 sm:p-4 rounded-xl border text-sm text-left transition-all flex items-start gap-3 ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 font-bold shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                          isSelected
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'border-slate-300 dark:border-slate-600 text-slate-500'
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}
                      </div>
                      <div className="flex-1">
                        <div>{opt}</div>
                        {optHindi && optHindi !== opt && (
                          <div className="text-xs text-blue-600 dark:text-blue-300 font-normal mt-0.5">
                            ({optHindi})
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Nav Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  onClick={() => toggleMarkForReview(currentQuestion.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 ${
                    markedForReview[currentQuestion.id]
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'border-slate-300 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Flag className="w-4 h-4" />
                  <span>{markedForReview[currentQuestion.id] ? 'Marked' : 'Mark for Review'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentQuestionIdx((p) => Math.max(0, p - 1))}
                    disabled={currentQuestionIdx === 0}
                    className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                  >
                    Prev
                  </button>
                  <button
                    onClick={() =>
                      setCurrentQuestionIdx((p) => Math.min(currentSection.questions.length - 1, p + 1))
                    }
                    disabled={currentQuestionIdx === currentSection.questions.length - 1}
                    className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>

            {/* Question Status Palette Grid */}
            <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Question Palette
              </h3>
              <div className="grid grid-cols-5 gap-2">
                {currentSection.questions.map((q, qIdx) => {
                  const isAnswered = userAnswers[q.id] !== undefined;
                  const isMarked = markedForReview[q.id];
                  const isCurrent = currentQuestionIdx === qIdx;

                  let colorStyle = 'bg-slate-100 text-slate-700 border-slate-200';
                  if (isAnswered) colorStyle = 'bg-emerald-500 text-white border-emerald-500';
                  if (isMarked) colorStyle = 'bg-amber-500 text-white border-amber-500';
                  if (isCurrent) colorStyle += ' ring-2 ring-blue-600 font-extrabold scale-105';

                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentQuestionIdx(qIdx)}
                      className={`h-9 rounded-lg border text-xs font-bold transition-transform ${colorStyle}`}
                    >
                      {qIdx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] space-y-1.5 text-slate-600 dark:text-slate-400 font-medium">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Answered
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-amber-500 inline-block" /> Marked for Review
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-slate-200 dark:bg-slate-700 inline-block" /> Not Attempted
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // VIEW 3: List of Available Mock Tests & Quizzes
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600/80 via-indigo-600/80 to-purple-600/80 backdrop-blur-md border border-white/20 rounded-3xl p-6 md:p-8 text-white shadow-2xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 border border-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider">
          <BookOpen className="w-4 h-4 text-cyan-300" />
          <span>NTA / SSC / BPSC Exam Simulator</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
          Full-Length Mock Tests & Daily Quizzes
        </h1>
        <p className="text-blue-100 text-sm max-w-2xl">
          Simulate real exam conditions with sectional timers, negative marking, instant solution analysis, and AI weak-topic diagnostic.
        </p>
      </div>

      {/* Exam Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {(['All', 'SSC', 'Bihar Exams', 'Railway', 'JEE', 'UPSC', 'Banking'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedExamCat(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              selectedExamCat === cat
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white/60 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-white/10 backdrop-blur-md hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Mock Tests Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredMockTests.map((test) => (
          <div
            key={test.id}
            className="bg-white/80 dark:bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/80 dark:border-white/10 shadow-xl hover:shadow-2xl transition-all flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-2">
                <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-600 dark:text-blue-300 border border-blue-500/20 backdrop-blur-md">
                  {test.examCategory}
                </span>
                <span className="text-slate-400 flex items-center gap-1 font-medium">
                  <Clock className="w-3.5 h-3.5" /> {test.durationMinutes} Mins
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight mb-2">
                {test.title}
              </h3>
              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 font-medium">
                <span>Marks: {test.totalMarks}</span>
                <span>•</span>
                <span>{test.totalQuestions} Questions</span>
                <span>•</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">+2 / -0.5</span>
              </div>
            </div>

            <button
              onClick={() => startTest(test)}
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 transition-all"
            >
              <Zap className="w-4 h-4 fill-white" />
              <span>Start Mock Test Now</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
