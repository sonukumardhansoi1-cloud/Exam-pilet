import React, { useState, useRef } from 'react';
import {
  Calculator,
  Camera,
  Upload,
  Sparkles,
  Languages,
  CheckCircle2,
  Copy,
  Bookmark,
  Share2,
  HelpCircle,
  ArrowRight,
  BookOpen,
  Zap,
  RefreshCw,
  Lightbulb,
  FileText
} from 'lucide-react';
import { AISolverResult, ExamCategory } from '../types';

interface AIMathSolverProps {
  onSaveBookmark: (questionId: string) => void;
  savedIds: string[];
}

export const AIMathSolver: React.FC<AIMathSolverProps> = ({ onSaveBookmark, savedIds }) => {
  const [inputText, setInputText] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64Raw, setImageBase64Raw] = useState<string | null>(null);
  const [selectedExam, setSelectedExam] = useState<ExamCategory>('SSC');
  const [loading, setLoading] = useState(false);
  const [solution, setSolution] = useState<AISolverResult | null>(null);
  const [language, setLanguage] = useState<'english' | 'hindi'>('english');
  const [activeMethodIndex, setActiveMethodIndex] = useState(0);
  const [selectedPracticeOption, setSelectedPracticeOption] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const sampleQuestionsList = [
    'Solve x² - 8x + 16 = 0 using factorization and discriminant method.',
    'Evaluate ∫₀^(π/2) sin²(x) dx.',
    'If A:B = 2:3 and B:C = 4:5, find the ratio A:B:C.',
    'Find the compound interest on ₹10,000 at 10% per annum for 2 years compounded annually.'
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const resultStr = reader.result as string;
        setImagePreview(resultStr);
        // Extract raw base64 data
        const base64Data = resultStr.split(',')[1];
        setImageBase64Raw(base64Data);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSolve = async () => {
    if (!inputText && !imageBase64Raw) {
      return;
    }

    setLoading(true);
    setSolution(null);
    setSelectedPracticeOption(null);

    try {
      const res = await fetch('/api/ai/solve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionText: inputText,
          imageBase64: imageBase64Raw,
          targetExam: selectedExam
        })
      });

      if (!res.ok) throw new Error('Solver failed');
      const data: AISolverResult = await res.json();
      setSolution(data);
      setActiveMethodIndex(0);
    } catch (err) {
      console.error(err);
      alert('Could not solve question. Please try typing the equation or re-uploading.');
    } finally {
      setLoading(false);
    }
  };

  const copySolutionToClipboard = () => {
    if (!solution) return;
    const textToCopy = `ExamPilot AI Solution:\nQuestion: ${solution.questionInput}\nFinal Answer: ${solution.methods[activeMethodIndex]?.finalAnswer}\n\nExplanation:\n${solution.explanationEnglish}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-blue-600/80 via-indigo-600/80 to-cyan-600/80 backdrop-blur-md p-6 md:p-8 text-white shadow-2xl overflow-hidden border border-white/20">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/20 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 border border-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>AI Camera & Text Solver</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Step-by-Step AI Math & Science Solver
          </h1>
          <p className="text-blue-100 text-sm md:text-base max-w-2xl leading-relaxed">
            Snap a photo or type any math, physics, or chemistry equation. ExamPilot delivers multiple solving methods, Vedic shortcuts, and explanations in both Hindi & English.
          </p>
        </div>
      </div>

      {/* Input Section */}
      <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-slate-200/80 dark:border-white/10 shadow-xl space-y-6">
        {/* Exam Stream Filter */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Target Exam Standard
          </label>
          <div className="flex flex-wrap gap-2">
            {(['Class 6-12', 'JEE', 'NEET', 'SSC', 'Railway', 'Banking', 'Bihar Exams', 'UPSC'] as ExamCategory[]).map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedExam(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    selectedExam === cat
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>
        </div>

        {/* Text Input area */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-slate-900 dark:text-white">
            Enter Math Question or Formula
          </label>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="e.g. Find the roots of equation 2x² - 5x + 3 = 0, or paste any physics numerical..."
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
          />
        </div>

        {/* Image Scanner & Upload */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              OR Upload Question Photo / Screenshot
            </span>
            {imagePreview && (
              <button
                onClick={() => {
                  setImagePreview(null);
                  setImageBase64Raw(null);
                }}
                className="text-xs font-medium text-rose-500 hover:underline"
              >
                Clear Image
              </button>
            )}
          </div>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />

          {!imagePreview ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 rounded-xl p-6 text-center cursor-pointer transition-colors bg-slate-50/50 dark:bg-slate-800/20 group"
            >
              <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-slate-800 flex items-center justify-center mx-auto mb-2 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                <Camera className="w-6 h-6" />
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Click to snap photo or upload image
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                PNG, JPG, JPEG supported (OCR auto-reads handwritten & printed formulas)
              </p>
            </div>
          ) : (
            <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 max-h-48 bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <img src={imagePreview} alt="Uploaded question" className="max-h-48 object-contain" />
            </div>
          )}
        </div>

        {/* Quick Sample Prompts */}
        <div>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-2">
            Try Sample Questions:
          </span>
          <div className="flex flex-wrap gap-2">
            {sampleQuestionsList.map((sample, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInputText(sample);
                  setImagePreview(null);
                  setImageBase64Raw(null);
                }}
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors text-left"
              >
                "{sample.slice(0, 42)}..."
              </button>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleSolve}
          disabled={loading || (!inputText && !imageBase64Raw)}
          className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:opacity-95 text-white font-bold text-base shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
        >
          {loading ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span>Analyzing with Gemini AI Engine...</span>
            </>
          ) : (
            <>
              <Zap className="w-5 h-5 fill-white" />
              <span>Solve Step-by-Step Now (+15 XP)</span>
            </>
          )}
        </button>
      </div>

      {/* Solution Result Panel */}
      {solution && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-md space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                  {solution.topic}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Solved in 1.2s
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {solution.summary}
              </h3>
            </div>

            {/* Language & Actions Toolbar */}
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-1 text-xs font-semibold">
                <button
                  onClick={() => setLanguage('english')}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    language === 'english'
                      ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLanguage('hindi')}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    language === 'hindi'
                      ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  हिंदी
                </button>
              </div>

              <button
                onClick={copySolutionToClipboard}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                title="Copy solution"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>

              <button
                onClick={() => {
                  onSaveBookmark(solution.id);
                  setSaved(!saved);
                }}
                className={`p-2 rounded-lg border transition-colors ${
                  saved
                    ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title="Bookmark Solution"
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Methods Switcher Tabs */}
          {solution.methods.length > 0 && (
            <div className="space-y-4">
              <div className="flex border-b border-slate-200 dark:border-slate-800 gap-4">
                {solution.methods.map((m, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveMethodIndex(idx)}
                    className={`pb-2 text-sm font-bold border-b-2 transition-all ${
                      activeMethodIndex === idx
                        ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                        : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    {m.methodName}
                  </button>
                ))}
              </div>

              {/* Active Method Steps */}
              {solution.methods[activeMethodIndex] && (
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-4">
                    {solution.methods[activeMethodIndex].steps.map((step) => (
                      <div key={step.stepNumber} className="flex gap-3 items-start">
                        <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {step.stepNumber}
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                            {step.title}
                          </h4>
                          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {step.description}
                          </p>
                          {step.formulaOrMath && (
                            <div className="p-2.5 rounded-lg bg-blue-50/80 dark:bg-slate-800 font-mono text-xs text-blue-900 dark:text-blue-300 font-semibold my-1">
                              {step.formulaOrMath}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}

                    <div className="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-300 flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider">Final Answer</span>
                      <span className="text-base font-extrabold font-mono">
                        {solution.methods[activeMethodIndex].finalAnswer}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Bilingual Explanation Block */}
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
              <Lightbulb className="w-4 h-4" />
              <span>Conceptual Explanation ({language === 'english' ? 'English' : 'हिंदी'})</span>
            </div>
            <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              {language === 'english' ? solution.explanationEnglish : solution.explanationHindi}
            </p>
          </div>

          {/* Related Formulas */}
          {solution.relatedFormulae.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Key Formulas & Identities to Remember:
              </span>
              <div className="flex flex-wrap gap-2">
                {solution.relatedFormulae.map((form, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-mono text-xs font-bold text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                  >
                    {form}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Practice Question derived by Gemini */}
          {solution.practiceQuestion && (
            <div className="p-5 rounded-xl border border-indigo-200 dark:border-indigo-900/50 bg-indigo-50/50 dark:bg-indigo-950/20 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" />
                  <span>Practice AI Follow-up Question</span>
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-600 text-white">
                  +10 XP
                </span>
              </div>

              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {solution.practiceQuestion.text}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {solution.practiceQuestion.options.map((opt, idx) => {
                  const isSelected = selectedPracticeOption === idx;
                  const isCorrect = idx === solution.practiceQuestion.correctAnswerIndex;
                  let btnStyle = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700';

                  if (selectedPracticeOption !== null) {
                    if (isCorrect) {
                      btnStyle = 'bg-emerald-500 text-white border-emerald-500 font-bold';
                    } else if (isSelected && !isCorrect) {
                      btnStyle = 'bg-rose-500 text-white border-rose-500 font-bold';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedPracticeOption(idx)}
                      disabled={selectedPracticeOption !== null}
                      className={`p-3 rounded-lg border text-xs text-left transition-all flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {selectedPracticeOption !== null && isCorrect && <CheckCircle2 className="w-4 h-4" />}
                    </button>
                  );
                })}
              </div>

              {selectedPracticeOption !== null && (
                <div className="p-3 rounded-lg bg-white dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  <span className="font-bold text-slate-900 dark:text-white block mb-1">
                    Explanation:
                  </span>
                  {solution.practiceQuestion.explanation}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
