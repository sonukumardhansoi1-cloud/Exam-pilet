import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import {
  defaultUser,
  sampleQuestions,
  sampleQuizzes,
  sampleMockTests,
  sampleArticles,
  sampleNotes,
  leaderboardUsers
} from './src/data/mockData.js';
import {
  Question,
  Quiz,
  MockTest,
  CurrentAffairsArticle,
  StudyNote,
  UserProfile,
  AISolverResult,
  QuizAttempt,
  MockTestAttempt
} from './src/types.js';

// Setup directory helper
const projectRoot = process.cwd();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '15mb' }));

// Initialize Google Gen AI
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    }
  }
  return aiClient;
}

// In-Memory Database Store with initial seed
let userStore: UserProfile = { ...defaultUser };
let questionsStore: Question[] = [...sampleQuestions];
let quizzesStore: Quiz[] = [...sampleQuizzes];
let mockTestsStore: MockTest[] = [...sampleMockTests];
let articlesStore: CurrentAffairsArticle[] = [...sampleArticles];
let notesStore: StudyNote[] = [...sampleNotes];
let quizAttemptsStore: QuizAttempt[] = [];
let mockTestAttemptsStore: MockTestAttempt[] = [];
let aiHistoryStore: AISolverResult[] = [];

// API ROUTES

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'ExamPilot Engine',
    version: '1.0.0',
    geminiConfigured: !!process.env.GEMINI_API_KEY
  });
});

// Gemini AI Status & Test Endpoint
app.get('/api/ai/status', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.json({
      connected: false,
      message: 'GEMINI_API_KEY is not set in environment.'
    });
  }

  const ai = getAIClient();
  if (!ai) {
    return res.json({
      connected: false,
      message: 'Failed to initialize Gemini AI client.'
    });
  }

  try {
    const testResponse = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: 'Respond with "OK".'
    });
    res.json({
      connected: true,
      model: 'gemini-3.6-flash',
      message: 'Gemini API is active and working properly!',
      sampleResponse: testResponse.text?.trim()
    });
  } catch (error: any) {
    res.json({
      connected: false,
      message: `Gemini API error: ${error.message || 'Unable to connect'}`
    });
  }
});

// User profile API
app.get('/api/user/profile', (req, res) => {
  res.json(userStore);
});

app.put('/api/user/profile', (req, res) => {
  const updates = req.body;
  userStore = { ...userStore, ...updates };
  res.json({ success: true, user: userStore });
});

// Toggle bookmark question
app.post('/api/user/bookmark', (req, res) => {
  const { questionId } = req.body;
  if (!questionId) return res.status(400).json({ error: 'questionId required' });

  const exists = userStore.savedQuestionIds.includes(questionId);
  if (exists) {
    userStore.savedQuestionIds = userStore.savedQuestionIds.filter((id) => id !== questionId);
  } else {
    userStore.savedQuestionIds.push(questionId);
  }
  res.json({ success: true, savedQuestionIds: userStore.savedQuestionIds });
});

// AI Math Solver Endpoint (Supports text and camera/upload image OCR)
app.post('/api/ai/solve', async (req, res) => {
  const { questionText, imageBase64, targetExam } = req.body;

  if (!questionText && !imageBase64) {
    return res.status(400).json({ error: 'Please provide either a math question text or an image.' });
  }

  const ai = getAIClient();

  if (!ai) {
    // Fallback response if GEMINI_API_KEY is not set
    const fallbackResult: AISolverResult = {
      id: `sol_${Date.now()}`,
      questionInput: questionText || 'Image based problem',
      imagePreviewUrl: imageBase64 ? `data:image/jpeg;base64,${imageBase64.slice(0, 100)}...` : undefined,
      topic: 'Algebra & Equations',
      summary: 'Step-by-step solution calculated using standard mathematical methods.',
      methods: [
        {
          methodName: 'Standard Method',
          steps: [
            { stepNumber: 1, title: 'Identify Given Parameters', description: 'Extract key values and identify target variable.' },
            { stepNumber: 2, title: 'Apply Algebraic Formula', description: 'Substitute parameters into standard formula.' },
            { stepNumber: 3, title: 'Simplify & Calculate', description: 'Perform arithmetic operations to arrive at final answer.' }
          ],
          finalAnswer: 'x = 16 (or solution derived)'
        },
        {
          methodName: 'Short Trick / Exam Method',
          steps: [
            { stepNumber: 1, title: 'Direct Shortcut', description: 'Use D = b² - 4ac = 0 shortcut for equal roots.' }
          ],
          finalAnswer: '16'
        }
      ],
      explanationEnglish: 'For a quadratic equation to have equal real roots, the discriminant D must equal zero.',
      explanationHindi: 'यदि द्विघात समीकरण के मूल वास्तविक और बराबर हैं, तो विविक्तकर (Discriminant) D = 0 होना चाहिए।',
      relatedFormulae: ['D = b² - 4ac', 'x = -b / 2a'],
      practiceQuestion: {
        text: 'If x² - 12x + m = 0 has equal roots, find the value of m.',
        options: ['12', '24', '36', '48'],
        correctAnswerIndex: 2,
        explanation: 'D = (-12)² - 4(1)(m) = 0 => 144 - 4m = 0 => m = 36.'
      },
      timestamp: new Date().toISOString()
    };

    aiHistoryStore.unshift(fallbackResult);
    return res.json(fallbackResult);
  }

  try {
    const promptText = `
You are ExamPilot AI - World Class Math & Science Solver for Indian Competitive Exams (${targetExam || 'General Competitive Exams'}).
Analyze the given question (text or image OCR) and return a structured JSON breakdown.

Required JSON Structure:
{
  "topic": "Specific Topic Name",
  "summary": "1-line summary of what the problem asks and key concept",
  "methods": [
    {
      "methodName": "Method 1: Standard Step-by-Step",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Step title",
          "description": "Clear step description",
          "formulaOrMath": "Optional LaTeX or math formula string"
        }
      ],
      "finalAnswer": "Final computed answer"
    },
    {
      "methodName": "Method 2: Short Trick / Vedic Math (for fast competitive exam solving)",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Shortcut logic",
          "description": "1-2 line rapid method",
          "formulaOrMath": "Shortcut formula"
        }
      ],
      "finalAnswer": "Final answer"
    }
  ],
  "explanationEnglish": "Thorough student-friendly conceptual explanation in English",
  "explanationHindi": "हिंदी में सरल, स्पष्ट और स्टेप-बाई-स्टेप व्याख्या",
  "relatedFormulae": ["Formula 1", "Formula 2"],
  "practiceQuestion": {
    "text": "A similar practice question based on this concept",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswerIndex": 0,
    "explanation": "Brief solution for the practice question"
  }
}
`;

    const parts: any[] = [{ text: promptText }];
    if (questionText) parts.push({ text: `Question text: ${questionText}` });
    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: 'image/jpeg',
          data: imageBase64
        }
      });
    }

    const aiResponse = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: { parts },
      config: {
        responseMimeType: 'application/json'
      }
    });

    const responseText = aiResponse.text || '{}';
    const parsedData = JSON.parse(responseText);

    const solverResult: AISolverResult = {
      id: `sol_${Date.now()}`,
      questionInput: questionText || 'Uploaded Image Question',
      imagePreviewUrl: imageBase64 ? `data:image/jpeg;base64,${imageBase64}` : undefined,
      topic: parsedData.topic || 'Math & Science Problem',
      summary: parsedData.summary || 'Step by step AI solution',
      methods: parsedData.methods || [],
      explanationEnglish: parsedData.explanationEnglish || 'Explanation completed.',
      explanationHindi: parsedData.explanationHindi || 'व्याख्या पूर्ण हुई।',
      relatedFormulae: parsedData.relatedFormulae || [],
      practiceQuestion: parsedData.practiceQuestion || {
        text: 'Practice similar concept question',
        options: ['A', 'B', 'C', 'D'],
        correctAnswerIndex: 0,
        explanation: 'Practice explanation'
      },
      timestamp: new Date().toISOString()
    };

    // Reward user XP for solving math problem
    userStore.xp += 15;
    if (userStore.xp >= userStore.level * 500) {
      userStore.level += 1;
    }

    aiHistoryStore.unshift(solverResult);
    res.json(solverResult);
  } catch (error: any) {
    console.error('AI Solver error:', error);
    res.status(500).json({ error: 'Failed to generate solution from AI. Please try again or refine the query.' });
  }
});

// AI Doubt Chat Endpoint
app.post('/api/ai/chat', async (req, res) => {
  const { message, subject, targetExam, history } = req.body;
  if (!message) return res.status(400).json({ error: 'Message is required' });

  const ai = getAIClient();

  if (!ai) {
    return res.json({
      reply: `[AI Tutor - ${subject || 'General'}] Here is guidance for your query regarding "${message}": For competitive exams like ${
        targetExam || 'SSC/UPSC/JEE'
      }, focus on fundamental definitions, standard formulas, and previous years' question patterns. Practice daily quizzes to strengthen accuracy!`,
      codeOrMath: 'E = mc² \\quad \\text{or} \\quad x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'
    });
  }

  try {
    const systemPrompt = `You are ExamPilot AI Tutor, an expert tutor in ${subject || 'General Studies & Competitive Exams'} for Indian students preparing for ${
      targetExam || 'JEE, NEET, SSC, Railway, UPSC, Banking, Bihar PSC'
    }.
IMPORTANT: Always provide explanations in BILINGUAL format (both English and Hindi / हिंदी and English). Write explanations clearly with English text followed by Hindi translation (or Hinglish) so students studying in either language understand thoroughly. Use bullet points, bold highlights, and include relevant formulas or memory tricks.`;

    const formattedHistory = (history || []).map((h: any) => `${h.sender === 'user' ? 'Student' : 'Tutor'}: ${h.text}`).join('\n');
    const fullPrompt = `${systemPrompt}\n\nChat History:\n${formattedHistory}\n\nStudent Query: ${message}`;

    const aiResponse = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: fullPrompt
    });

    res.json({
      reply: aiResponse.text || 'I am happy to assist with your study doubts!',
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    console.error('AI Chat Error:', error);
    res.status(500).json({ error: 'Error processing chat response.' });
  }
});

// AI Weak Topic & Test Performance Evaluation
app.post('/api/ai/evaluate-test', async (req, res) => {
  const { mockTestTitle, score, maxScore, accuracy, sectionBreakdown, wrongTopics } = req.body;

  const ai = getAIClient();
  if (!ai) {
    return res.json({
      aiFeedback: `Great effort on ${mockTestTitle}! Your score is ${score}/${maxScore} (${accuracy}% accuracy). Focus on improving speed in high-time sections and revise weak topics like ${wrongTopics.join(', ') || 'General Science'}.`,
      weakTopics: wrongTopics.length ? wrongTopics : ['Time Management', 'Formula Recall'],
      strongTopics: ['Accuracy in Direct MCQs', 'General Awareness']
    });
  }

  try {
    const prompt = `Analyze this student mock test attempt for ${mockTestTitle}:
Score: ${score}/${maxScore}
Accuracy: ${accuracy}%
Section Breakdown: ${JSON.stringify(sectionBreakdown)}
Topics with Incorrect Answers: ${JSON.stringify(wrongTopics)}

Return JSON with:
{
  "aiFeedback": "Actionable 3-4 sentence strategic advice for improvement",
  "weakTopics": ["Topic 1", "Topic 2"],
  "strongTopics": ["Topic 1", "Topic 2"],
  "recommendedActionPlan": ["Step 1", "Step 2", "Step 3"]
}`;

    const aiResponse = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json' }
    });

    const parsed = JSON.parse(aiResponse.text || '{}');
    res.json(parsed);
  } catch (err) {
    res.json({
      aiFeedback: 'Keep practicing! Review incorrect solutions carefully to eliminate recurring errors.',
      weakTopics: wrongTopics || [],
      strongTopics: ['General Aptitude']
    });
  }
});

// Quizzes & Mock Tests endpoints
app.get('/api/quizzes', (req, res) => {
  const { examCategory, subject } = req.query;
  let result = [...quizzesStore];
  if (examCategory) result = result.filter((q) => q.examCategory === examCategory);
  if (subject) result = result.filter((q) => q.subject === subject);
  res.json(result);
});

app.post('/api/quizzes/submit', (req, res) => {
  const { quizId, quizTitle, subject, userAnswers, timeSpentSeconds } = req.body;
  const quiz = quizzesStore.find((q) => q.id === quizId);
  if (!quiz) return res.status(404).json({ error: 'Quiz not found' });

  let correctCount = 0;
  let incorrectCount = 0;
  let skippedCount = 0;

  quiz.questions.forEach((q) => {
    const ans = userAnswers[q.id];
    if (ans === undefined || ans === null) {
      skippedCount++;
    } else if (ans === q.correctAnswer) {
      correctCount++;
    } else {
      incorrectCount++;
    }
  });

  const score = correctCount * 2; // 2 marks per question
  const maxScore = quiz.questions.length * 2;

  const attempt: QuizAttempt = {
    id: `qa_${Date.now()}`,
    quizId,
    quizTitle,
    subject: subject || quiz.subject,
    score,
    maxScore,
    correctCount,
    incorrectCount,
    skippedCount,
    timeSpentSeconds,
    completedAt: new Date().toISOString(),
    userAnswers
  };

  quizAttemptsStore.unshift(attempt);

  // Update user XP & streak
  userStore.xp += score + 20;
  if (userStore.xp >= userStore.level * 500) {
    userStore.level += 1;
  }

  res.json({ success: true, attempt });
});

app.get('/api/mock-tests', (req, res) => {
  const { examCategory } = req.query;
  let result = [...mockTestsStore];
  if (examCategory) result = result.filter((m) => m.examCategory === examCategory);
  res.json(result);
});

app.post('/api/mock-tests/submit', (req, res) => {
  const { mockTestId, userAnswers, timeSpentSeconds } = req.body;
  const test = mockTestsStore.find((m) => m.id === mockTestId);
  if (!test) return res.status(404).json({ error: 'Mock test not found' });

  let totalScore = 0;
  let totalCorrect = 0;
  let totalIncorrect = 0;
  let totalUnattempted = 0;

  const wrongTopicsList: string[] = [];
  const correctTopicsList: string[] = [];

  const sectionBreakdown = test.sections.map((sec) => {
    let secCorrect = 0;
    let secIncorrect = 0;
    let secUnattempted = 0;
    let secScore = 0;

    sec.questions.forEach((q) => {
      const ans = userAnswers[q.id];
      if (ans === undefined || ans === null) {
        secUnattempted++;
        totalUnattempted++;
      } else if (ans === q.correctAnswer) {
        secCorrect++;
        totalCorrect++;
        secScore += test.positiveMark;
        if (q.topic) correctTopicsList.push(q.topic);
      } else {
        secIncorrect++;
        totalIncorrect++;
        secScore -= test.negativeMark;
        if (q.topic) wrongTopicsList.push(q.topic);
      }
    });

    totalScore += secScore;
    return {
      sectionName: sec.name,
      score: Math.max(0, secScore),
      correct: secCorrect,
      incorrect: secIncorrect,
      unattempted: secUnattempted
    };
  });

  const attemptedCount = totalCorrect + totalIncorrect;
  const accuracyPercentage = attemptedCount > 0 ? Math.round((totalCorrect / attemptedCount) * 100) : 0;
  const rankEstimate = Math.max(1, Math.floor(100 - (totalScore / test.totalMarks) * 85));

  const attempt: MockTestAttempt = {
    id: `mta_${Date.now()}`,
    mockTestId,
    mockTestTitle: test.title,
    examCategory: test.examCategory,
    score: Math.max(0, Math.round(totalScore * 10) / 10),
    totalMarks: test.totalMarks,
    accuracyPercentage,
    rankEstimate,
    totalCandidates: 12500,
    timeSpentSeconds,
    completedAt: new Date().toISOString(),
    sectionBreakdown,
    weakTopics: Array.from(new Set(wrongTopicsList)),
    strongTopics: Array.from(new Set(correctTopicsList))
  };

  mockTestAttemptsStore.unshift(attempt);

  // Update XP
  userStore.xp += Math.round(attempt.score) + 50;

  res.json({ success: true, attempt });
});

app.get('/api/articles', (req, res) => {
  res.json(articlesStore);
});

app.get('/api/notes', (req, res) => {
  res.json(notesStore);
});

app.get('/api/leaderboard', (req, res) => {
  res.json(leaderboardUsers);
});

app.get('/api/user/history', (req, res) => {
  res.json({
    quizAttempts: quizAttemptsStore,
    mockTestAttempts: mockTestAttemptsStore,
    aiSolverHistory: aiHistoryStore
  });
});

// ADMIN ROUTES
app.get('/api/admin/analytics', (req, res) => {
  res.json({
    totalStudents: 18450,
    activeToday: 3420,
    aiQueriesSolved: 124800,
    mockTestsAttempted: 45200,
    questionsCount: questionsStore.length,
    quizzesCount: quizzesStore.length,
    mockTestsCount: mockTestsStore.length,
    premiumSubscribers: 1850
  });
});

app.post('/api/admin/questions', (req, res) => {
  const newQ: Question = {
    id: `q_${Date.now()}`,
    ...req.body
  };
  questionsStore.unshift(newQ);
  res.json({ success: true, question: newQ });
});

app.post('/api/admin/current-affairs', (req, res) => {
  const newArt: CurrentAffairsArticle = {
    id: `ca_${Date.now()}`,
    ...req.body,
    date: new Date().toISOString().split('T')[0]
  };
  articlesStore.unshift(newArt);
  res.json({ success: true, article: newArt });
});

  // VITE SERVING MIDDLEWARE (Dev mode vs Production dist)
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ExamPilot Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start ExamPilot server:', err);
});
