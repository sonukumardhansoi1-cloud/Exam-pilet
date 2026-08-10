import React, { useState, useEffect } from 'react';
import {
  MessageSquareText,
  Send,
  Sparkles,
  Bot,
  User,
  BookOpen,
  RefreshCw,
  Lightbulb,
  CheckCircle,
  HelpCircle,
  Activity,
  AlertCircle
} from 'lucide-react';
import { SubjectName, AIDoubtMessage, getSubjectHindiName } from '../types';

interface AIDoubtChatProps {
  targetExam: string;
}

export const AIDoubtChat: React.FC<AIDoubtChatProps> = ({ targetExam }) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectName>('Mathematics');
  const [messages, setMessages] = useState<AIDoubtMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: `Hello! I am your AI Subject Tutor for ${targetExam || 'Competitive Exams'}. How can I assist you in ${selectedSubject} today? Feel free to ask conceptual doubts, shortcut tricks, or previous year questions!`,
      subject: selectedSubject,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiStatus, setAiStatus] = useState<{ connected: boolean; loading: boolean; message?: string }>({
    connected: false,
    loading: true
  });

  const checkAIConnection = async () => {
    setAiStatus({ connected: false, loading: true });
    try {
      const res = await fetch('/api/ai/status');
      const data = await res.json();
      setAiStatus({
        connected: !!data.connected,
        loading: false,
        message: data.message
      });
    } catch {
      setAiStatus({ connected: false, loading: false, message: 'Server connection failed' });
    }
  };

  useEffect(() => {
    checkAIConnection();
  }, []);

  const subjectsList: SubjectName[] = [
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'History',
    'Geography',
    'Polity',
    'Economics',
    'General Science',
    'Computer',
    'Current Affairs',
    'Bihar GK'
  ];

  const subjectQuickPrompts: Record<string, string[]> = {
    Mathematics: [
      'Explain shortcut method for Compound Interest (चक्रवृद्धि ब्याज की शॉर्टकट विधि)',
      'How to solve quadratic equations with negative discriminant? (द्विघात समीकरण)',
      'Quick tricks for Time, Speed and Distance (समय, चाल एवं दूरी)'
    ],
    'Bihar GK': [
      'List key facts about Champaran Satyagraha 1917 (चंपारण सत्याग्रह 1917)',
      'Explain geography and major rivers of Bihar (बिहार की प्रमुख नदियाँ)',
      'Who were the major rulers of Magadha Empire? (मगध साम्राज्य के शासक)'
    ],
    Polity: [
      'Explain Fundamental Rights vs Directive Principles (मौलिक अधिकार व नीति निदेशक तत्व)',
      'Procedure for Constitutional Amendment Art 368 (संविधान संशोधन प्रक्रिया)',
      'Differences between Repo Rate and Bank Rate (रेपो रेट व बैंक रेट)'
    ],
    Physics: [
      'Explain Total Internal Reflection with examples (पूर्ण आंतरिक परावर्तन)',
      'Derive equations of motion under gravity (गुरुत्वाकर्षण के नियम)',
      'Differences between Concave and Convex mirror (अवतल व उत्तल दर्पण)'
    ],
    History: [
      'Summary of Indus Valley Civilization sites (सिंधु घाटी सभ्यता)',
      'Key battles fought by Babur in Mughal History (मुगल इतिहास के युद्ध)',
      'Governor Generals and their major reforms (गवर्नर जनरल एवं सुधार)'
    ]
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg: AIDoubtMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text,
      subject: selectedSubject,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          subject: selectedSubject,
          targetExam,
          history: messages.slice(-6)
        })
      });

      if (!res.ok) throw new Error('Chat failed');
      const data = await res.json();

      const aiMsg: AIDoubtMessage = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: data.reply,
        codeOrMath: data.codeOrMath,
        subject: selectedSubject,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: AIDoubtMessage = {
        id: `err_${Date.now()}`,
        sender: 'ai',
        text: 'I encountered an issue processing your response. Please check your query or try selecting a different subject topic.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/80 dark:bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-blue-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              Subject AI Doubt Tutor
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-500 dark:text-indigo-300 border border-indigo-500/20 backdrop-blur-md">
                24/7 AI Guidance
              </span>
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Personalized concept explanations for {targetExam}
              </p>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              {aiStatus.loading ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                  <RefreshCw className="w-3 h-3 animate-spin text-indigo-500" /> Checking API...
                </span>
              ) : aiStatus.connected ? (
                <button
                  onClick={checkAIConnection}
                  title="Gemini API is active. Click to refresh status."
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Gemini API Connected
                </button>
              ) : (
                <button
                  onClick={checkAIConnection}
                  title={aiStatus.message || 'Click to re-test connection'}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-all"
                >
                  <AlertCircle className="w-3 h-3 text-amber-500" />
                  Key Not Active (Click to Retry)
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Subject Filter Dropdown / Pills */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">
            Subject:
          </label>
          <select
            value={selectedSubject}
            onChange={(e) => {
              const subj = e.target.value as SubjectName;
              setSelectedSubject(subj);
              setMessages([
                {
                  id: `m_${Date.now()}`,
                  sender: 'ai',
                  text: `Switched subject to **${subj}**. Ask me any doubt in ${subj}!`,
                  subject: subj,
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }
              ]);
            }}
            className="px-3.5 py-2 rounded-xl border border-slate-300/60 dark:border-white/10 bg-white/50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500 backdrop-blur-md"
          >
            {subjectsList.map((subj) => (
              <option key={subj} value={subj}>
                {subj} ({getSubjectHindiName(subj)})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Chat Box */}
      <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-xl flex flex-col h-[520px]">
        {/* Messages Stream */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-3xl ${
                msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-indigo-600 text-white'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200/80 dark:border-slate-700/50'
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>
                {msg.codeOrMath && (
                  <div className="mt-2 p-2.5 rounded-lg bg-slate-900 text-amber-300 font-mono text-xs overflow-x-auto">
                    {msg.codeOrMath}
                  </div>
                )}
                <span
                  className={`block text-[10px] mt-1.5 ${
                    msg.sender === 'user' ? 'text-blue-100 text-right' : 'text-slate-400'
                  }`}
                >
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-slate-500 text-xs italic">
              <div className="w-8 h-8 rounded-full bg-indigo-600/20 text-indigo-600 flex items-center justify-center animate-pulse">
                <Bot className="w-4 h-4" />
              </div>
              <p>AI Tutor is preparing detailed answer...</p>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        {subjectQuickPrompts[selectedSubject] && (
          <div className="px-6 py-2 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-800/30 flex items-center gap-2 overflow-x-auto text-xs">
            <span className="font-bold text-slate-400 whitespace-nowrap flex items-center gap-1">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> Prompts:
            </span>
            {subjectQuickPrompts[selectedSubject].map((p, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(p)}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 whitespace-nowrap transition-colors"
              >
                {p}
              </button>
            ))}
          </div>
        )}

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={`Ask any doubt in ${selectedSubject}...`}
            className="flex-1 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={loading || !inputMessage.trim()}
            className="p-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold disabled:opacity-50 transition-colors shadow-md shadow-indigo-500/20"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
