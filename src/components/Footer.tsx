import React from 'react';
import { Zap, Heart, Shield, FileText, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-slate-900/60 dark:bg-slate-950/60 backdrop-blur-xl text-slate-400 border-t border-slate-200/50 dark:border-white/10 text-sm mt-auto relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Zap className="w-5 h-5 fill-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">ExamPilot</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              India's AI-Powered Exam Preparation & Math Solution Platform. Tailored for JEE, NEET, SSC CGL, Railway RRB, BPSC, UPSC, and State Board Exams.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <MapPin className="w-4 h-4 text-slate-400" />
              <span>Patna • Delhi • Bengaluru</span>
            </div>
          </div>

          {/* Core Modules */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-xs uppercase tracking-wider">Features & AI Tools</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab('math-solver')} className="hover:text-white transition-colors">
                  AI Math & OCR Solver
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('ai-tutor')} className="hover:text-white transition-colors">
                  Subject-wise AI Doubt Tutor
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('mock-tests')} className="hover:text-white transition-colors">
                  Full Length Mock Tests
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('current-affairs')} className="hover:text-white transition-colors">
                  Daily Current Affairs & Bihar GK
                </button>
              </li>
            </ul>
          </div>

          {/* Exams Covered */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-xs uppercase tracking-wider">Exam Streams</h4>
            <ul className="space-y-2 text-xs">
              <li><span className="text-slate-300 font-medium">Class 6–12 Boards</span> (CBSE, BSEB)</li>
              <li><span className="text-slate-300 font-medium">SSC Exams</span> (CGL, CHSL, MTS, GD)</li>
              <li><span className="text-slate-300 font-medium">Bihar Exams</span> (BPSC, BSSC, Bihar Police)</li>
              <li><span className="text-slate-300 font-medium">Railway & Banking</span> (RRB NTPC, IBPS PO)</li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-xs uppercase tracking-wider">Support & Policies</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> support@exampilot.in</li>
              <li className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> +91 98765 43210</li>
              <li className="pt-2"><button onClick={() => setActiveTab('privacy')} className="hover:text-white">Privacy Policy</button></li>
              <li><button onClick={() => setActiveTab('terms')} className="hover:text-white">Terms of Service</button></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} ExamPilot EdTech. Built with Google Gemini AI.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Indian Aspirants
          </p>
        </div>
      </div>
    </footer>
  );
};
