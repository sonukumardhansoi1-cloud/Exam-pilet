import React, { useState, useEffect } from 'react';
import {
  Zap,
  Timer,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Trophy,
  RotateCcw,
  X,
  ArrowRight,
  Flame,
  Award,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { UserProfile, Question, getSubjectHindiName } from '../types';
import { getQuickQuizQuestions } from '../data/mockData';

interface QuickQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onCompleteQuiz?: (xpEarned: number) => void;
}

export const QuickQuizModal: React.FC<QuickQuizModalProps> = ({
  isOpen,
  onClose,
  user,
  onCompleteQuiz
}) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{ [qId: string]: number }>({});
  const [timeLeft, setTimeLeft] = useState(20); // 20 sec per question
  const [isFinished, setIsFinished] = useState(false);
  const [xpGranted, setXpGranted] = useState(0);

  // Initialize or reset quiz
  const startNewQuiz = () => {
    const qList = getQuickQuizQuestions(user.targetExam, 5);
    setQuestions(qList);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setUserAnswers({});
    setTimeLeft(20);
    setIsFinished(false);
    setXpGranted(0);
  };

  useEffect(() => {
    if (isOpen) {
      startNewQuiz();
    }
  }, [isOpen, user.targetExam]);

  // Timer Countdown Effect
  useEffect(() => {
    if (!isOpen || isFinished || isAnswered || questions.length === 0) return;

    if (timeLeft <= 0) {
      // Time up -> mark auto wrong / timeout
      handleSelectOption(-1);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, isFinished, isAnswered, timeLeft, questions]);

  if (!isOpen) return null;

  const currentQ = questions[currentIndex];

  const handleSelectOption = (optionIndex: number) => {
    if (isAnswered) return;

    setSelectedOption(optionIndex);
    setIsAnswered(true);

    const isCorrect = currentQ && optionIndex === currentQ.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setStreak((prev) => {
        const nextStreak = prev + 1;
        if (nextStreak > maxStreak) setMaxStreak(nextStreak);
        return nextStreak;
      });
    } else {
      setStreak(0);
    }

    if (currentQ) {
      setUserAnswers((prev) => ({ ...prev, [currentQ.id]: optionIndex }));
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setTimeLeft(20);
    } else {
      // Finished Quiz
      const finalScore = score + (selectedOption === currentQ?.correctAnswer ? 1 : 0);
      const xp = finalScore * 10 + (finalScore === 5 ? 20 : 0) + 10; // Completion bonus + speed XP
      setXpGranted(xp);
      setIsFinished(true);
      if (onCompleteQuiz) {
        onCompleteQuiz(xp);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header Bar */}
        <div className="px-6 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-white/20 backdrop-blur-md">
              <Zap className="w-5 h-5 text-amber-300 fill-amber-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-black text-lg leading-tight">Quick Quiz Rapid-Fire</h2>
                <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 text-[10px] font-bold border border-amber-300/30">
                  5 Questions
                </span>
              </div>
              <p className="text-xs text-blue-100">Target Syllabus: {user.targetExam}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        {!isFinished ? (
          <div className="p-6 overflow-y-auto space-y-5 flex-1">
            {/* Top Stat Ribbon & Timer */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/10">
                  Question {currentIndex + 1} / {questions.length}
                </span>
                {streak > 1 && (
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 animate-bounce">
                    <Flame className="w-3.5 h-3.5 fill-amber-500" /> {streak} Streak!
                  </span>
                )}
              </div>

              {/* Countdown Timer Badge */}
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold text-xs border border-blue-500/20">
                <Timer className={`w-4 h-4 ${timeLeft <= 5 ? 'text-rose-500 animate-ping' : ''}`} />
                <span className={timeLeft <= 5 ? 'text-rose-500 font-black' : ''}>
                  00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
                </span>
              </div>
            </div>

            {/* Timer Progress Bar */}
            <div className="w-full h-1.5 bg-slate-100 dark:bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-1000 ${
                  timeLeft <= 5 ? 'bg-rose-500' : 'bg-gradient-to-r from-blue-500 to-indigo-500'
                }`}
                style={{ width: `${(timeLeft / 20) * 100}%` }}
              />
            </div>

            {/* Question Text Card */}
            {currentQ && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-md border border-blue-500/20 tracking-wide">
                    {currentQ.subject} ({getSubjectHindiName(currentQ.subject)}) {currentQ.chapter ? `• ${currentQ.chapter}` : ''}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    Difficulty: {currentQ.difficulty}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {currentQ.questionText}
                  </h3>
                  {currentQ.questionTextHindi && (
                    <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-300 leading-snug bg-blue-50/70 dark:bg-blue-950/30 p-2.5 rounded-xl border border-blue-200/60 dark:border-blue-900/40">
                      🇮🇳 {currentQ.questionTextHindi}
                    </p>
                  )}
                </div>

                {/* Options Grid */}
                <div className="space-y-2.5 pt-2">
                  {currentQ.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentQ.correctAnswer;
                    const optHindi = currentQ.optionsHindi?.[idx];

                    let btnStyle =
                      'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 hover:border-blue-500/50 hover:bg-blue-500/5';

                    if (isAnswered) {
                      if (isCorrect) {
                        btnStyle =
                          'bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-300 font-bold shadow-sm';
                      } else if (isSelected && !isCorrect) {
                        btnStyle =
                          'bg-rose-500/15 border-rose-500 text-rose-800 dark:text-rose-300 font-bold';
                      } else {
                        btnStyle =
                          'bg-slate-50/50 dark:bg-white/5 border-slate-200/50 dark:border-white/5 opacity-50';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start justify-between gap-3 text-xs sm:text-sm ${btnStyle}`}
                      >
                        <div className="flex items-start gap-3 flex-1">
                          <span className="w-6 h-6 rounded-lg bg-black/5 dark:bg-white/10 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <div className="flex-1">
                            <div>{opt}</div>
                            {optHindi && optHindi !== opt && (
                              <div className="text-xs text-blue-600 dark:text-blue-300 font-normal mt-0.5">
                                ({optHindi})
                              </div>
                            )}
                          </div>
                        </div>

                        {isAnswered && (
                          <div className="shrink-0 mt-0.5">
                            {isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                            {isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-500" />}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Solution Explanation Box */}
                {isAnswered && (
                  <div className="p-3.5 rounded-2xl bg-blue-500/10 dark:bg-blue-500/20 border border-blue-500/30 space-y-1.5 animate-fade-in">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-300">
                      <HelpCircle className="w-4 h-4" />
                      <span>Explanation / उत्तर का विवरण:</span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      <strong>English:</strong> {currentQ.explanation}
                    </p>
                    {currentQ.explanationHindi && (
                      <p className="text-xs text-blue-800 dark:text-blue-200 leading-relaxed bg-blue-50 dark:bg-blue-950/40 p-2 rounded-xl border border-blue-200/60 dark:border-blue-900/40">
                        <strong>हिंदी:</strong> {currentQ.explanationHindi}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          /* Finished Screen */
          <div className="p-6 text-center space-y-6 flex-1 flex flex-col justify-center items-center animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 to-amber-200 text-amber-950 flex items-center justify-center shadow-xl shadow-amber-500/20 ring-4 ring-amber-300/30">
              <Trophy className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs border border-emerald-500/20">
                Rapid Round Completed!
              </span>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white pt-2">
                Score: {score} / {questions.length}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Accuracy: {Math.round((score / questions.length) * 100)}% • Max Streak: {maxStreak}
              </p>
            </div>

            {/* XP Reward Badge */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-purple-500/10 border border-blue-500/30 flex items-center justify-between w-full max-w-sm">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-500">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">XP Reward</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    +{xpGranted} XP Added to Profile
                  </span>
                </div>
              </div>
              <span className="text-xs font-black text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-lg">
                ⚡ Rapid XP
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-sm pt-2">
              <button
                onClick={startNewQuiz}
                className="w-full py-3 px-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-500/25"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Play Another Rapid Round ⚡</span>
              </button>
              <button
                onClick={onClose}
                className="w-full py-3 px-4 rounded-2xl bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-800 dark:text-white font-bold text-xs transition-all"
              >
                Done
              </button>
            </div>
          </div>
        )}

        {/* Footer Bar when answering */}
        {!isFinished && (
          <div className="p-4 bg-slate-50 dark:bg-white/5 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Score: <strong className="text-blue-600 dark:text-blue-400">{score}</strong> / {questions.length}
            </span>

            <button
              disabled={!isAnswered}
              onClick={handleNextQuestion}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                isAnswered
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md cursor-pointer'
                  : 'bg-slate-200 dark:bg-white/10 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>{currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
