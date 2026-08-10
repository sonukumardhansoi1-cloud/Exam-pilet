export type Role = 'student' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  targetExam: string;
  gradeOrCategory: string;
  xp: number;
  streak: number;
  lastActiveDate: string;
  level: number;
  badges: Badge[];
  savedQuestionIds: string[];
  membership: 'free' | 'premium';
  membershipExpiresAt?: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export type ExamCategory =
  | 'JEE'
  | 'NEET'
  | 'SSC'
  | 'Railway'
  | 'Banking'
  | 'UPSC'
  | 'State PSC'
  | 'Bihar Exams'
  | 'Class 6-12';

export type SubjectName =
  | 'Mathematics'
  | 'Physics'
  | 'Chemistry'
  | 'Biology'
  | 'History'
  | 'Geography'
  | 'Polity'
  | 'Economics'
  | 'General Science'
  | 'Computer'
  | 'Current Affairs'
  | 'Bihar GK';

export const SUBJECT_HINDI_MAP: Record<string, string> = {
  'Mathematics': 'गणित',
  'Quant Aptitude': 'अंकगणित / गणितीय अभियोग्यता',
  'Quantitative Aptitude': 'गणितीय अभियोग्यता',
  'Physics': 'भौतिक विज्ञान',
  'Chemistry': 'रसायन विज्ञान',
  'Biology': 'जीव विज्ञान',
  'History': 'इतिहास',
  'Geography': 'भूगोल',
  'Polity': 'राजव्यवस्था एवं संविधान',
  'Economics': 'अर्थशास्त्र',
  'General Science': 'सामान्य विज्ञान',
  'Computer': 'कंप्यूटर ज्ञान',
  'Current Affairs': 'समसामयिकी / करेंट अफेयर्स',
  'Bihar GK': 'बिहार सामान्य ज्ञान',
  'Bihar GK & GA': 'बिहार सामान्य ज्ञान एवं जागरूकता',
  'Reasoning': 'तर्कशक्ति / मानसिक क्षमता',
  'English': 'अंग्रेजी',
  'Hindi': 'हिन्दी',
  'Language': 'भाषा (हिन्दी / अंग्रेजी)',
  'English / Hindi Lang.': 'भाषा (हिन्दी / अंग्रेजी)',
  'All': 'सभी विषय'
};

export function getSubjectHindiName(subject: string): string {
  return SUBJECT_HINDI_MAP[subject] || 'सामान्य ज्ञान';
}

export interface Question {
  id: string;
  subject: SubjectName;
  chapter?: string;
  topic?: string;
  questionText: string;
  questionTextHindi?: string;
  options: string[];
  optionsHindi?: string[];
  correctAnswer: number; // 0-indexed index
  explanation: string;
  explanationHindi?: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  examCategories: ExamCategory[];
  isPyq?: boolean;
  year?: number;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  subject: SubjectName;
  examCategory: ExamCategory;
  questions: Question[];
  durationMinutes: number;
  totalMarks: number;
  createdAt: string;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  quizTitle: string;
  subject: SubjectName;
  score: number;
  maxScore: number;
  correctCount: number;
  incorrectCount: number;
  skippedCount: number;
  timeSpentSeconds: number;
  completedAt: string;
  userAnswers: Record<string, number>; // questionId -> selectedOption
}

export interface MockTestSection {
  id: string;
  name: SubjectName | string;
  questions: Question[];
}

export interface MockTest {
  id: string;
  title: string;
  examCategory: ExamCategory;
  durationMinutes: number;
  totalMarks: number;
  positiveMark: number;
  negativeMark: number;
  sections: MockTestSection[];
  totalQuestions: number;
  isPremium?: boolean;
}

export interface MockTestAttempt {
  id: string;
  mockTestId: string;
  mockTestTitle: string;
  examCategory: ExamCategory;
  score: number;
  totalMarks: number;
  accuracyPercentage: number;
  rankEstimate: number;
  totalCandidates: number;
  timeSpentSeconds: number;
  completedAt: string;
  sectionBreakdown: {
    sectionName: string;
    score: number;
    correct: number;
    incorrect: number;
    unattempted: number;
  }[];
  weakTopics: string[];
  strongTopics: string[];
  aiFeedback?: string;
}

export interface AISolveStep {
  stepNumber: number;
  title: string;
  description: string;
  formulaOrMath?: string;
}

export interface AISolverResult {
  id: string;
  questionInput: string;
  imagePreviewUrl?: string;
  topic: string;
  summary: string;
  methods: {
    methodName: string; // e.g. "Standard Method", "Short Trick / Vedic Math"
    steps: AISolveStep[];
    finalAnswer: string;
  }[];
  explanationEnglish: string;
  explanationHindi: string;
  relatedFormulae: string[];
  practiceQuestion: {
    text: string;
    options: string[];
    correctAnswerIndex: number;
    explanation: string;
  };
  timestamp: string;
}

export interface AIDoubtMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  subject?: SubjectName;
  timestamp: string;
  codeOrMath?: string;
}

export interface CurrentAffairsArticle {
  id: string;
  title: string;
  summary: string;
  category: 'National' | 'International' | 'Economy' | 'Science & Tech' | 'Sports' | 'Bihar Special';
  date: string;
  content: string;
  keyTakeaways: string[];
  quizQuestion?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface StudyNote {
  id: string;
  title: string;
  subject: SubjectName;
  chapter: string;
  examCategories: ExamCategory[];
  summaryPdfUrl?: string;
  contentMarkdown: string;
  readTimeMinutes: number;
  downloadable: boolean;
  isPremium?: boolean;
}

export interface LeaderboardUser {
  rank: number;
  userId: string;
  name: string;
  avatar: string;
  targetExam: string;
  xp: number;
  streak: number;
  testsCompleted: number;
}
