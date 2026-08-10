import {
  UserProfile,
  Badge,
  Question,
  Quiz,
  MockTest,
  CurrentAffairsArticle,
  StudyNote,
  LeaderboardUser
} from '../types';

export const initialBadges: Badge[] = [
  {
    id: 'b1',
    title: 'Math Maverick',
    description: 'Solved 10 AI Math problems with step-by-step methods',
    icon: 'Calculator',
    unlockedAt: '2026-08-01'
  },
  {
    id: 'b2',
    title: 'Daily Streak 7',
    description: 'Studied for 7 consecutive days',
    icon: 'Flame',
    unlockedAt: '2026-08-04'
  },
  {
    id: 'b3',
    title: 'GK Master',
    description: 'Scored 90%+ in 5 General Knowledge quizzes',
    icon: 'Globe',
    unlockedAt: '2026-08-02'
  },
  {
    id: 'b4',
    title: 'Bihar Special Ace',
    description: 'Completed 50 questions on Bihar GK & Current Affairs',
    icon: 'Award'
  },
  {
    id: 'b5',
    title: 'Mock Test Warrior',
    description: 'Attempted 3 full length mock tests',
    icon: 'Trophy'
  }
];

export const defaultUser: UserProfile = {
  id: 'u123',
  name: 'Aarav Kumar',
  email: 'student@exampilot.in',
  role: 'student',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  targetExam: 'SSC CGL & Bihar PSC',
  gradeOrCategory: 'Competitive Exams',
  xp: 1450,
  streak: 7,
  lastActiveDate: '2026-08-05',
  level: 4,
  badges: initialBadges,
  savedQuestionIds: ['q1', 'q5', 'q9'],
  membership: 'free'
};

export const sampleQuestions: Question[] = [
  {
    id: 'q1',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations',
    topic: 'Roots of Quadratic Equation',
    questionText: 'If the roots of the equation x² - 8x + k = 0 are real and equal, find the value of k.',
    questionTextHindi: 'यदि समीकरण x² - 8x + k = 0 के मूल वास्तविक और समान हैं, तो k का मान ज्ञात कीजिए।',
    options: ['8', '16', '32', '64'],
    optionsHindi: ['8', '16', '32', '64'],
    correctAnswer: 1,
    explanation: 'For equal real roots, discriminant D = b² - 4ac = 0. Here, (-8)² - 4(1)(k) = 0 => 64 - 4k = 0 => k = 16.',
    explanationHindi: 'समान वास्तविक मूलों के लिए विविक्तकर (D) = b² - 4ac = 0 होता है। यहाँ (-8)² - 4(1)(k) = 0 => 64 - 4k = 0 => k = 16.',
    difficulty: 'Easy',
    examCategories: ['Class 6-12', 'JEE', 'SSC'],
    isPyq: true,
    year: 2023
  },
  {
    id: 'q2',
    subject: 'Mathematics',
    chapter: 'Calculus',
    topic: 'Definite Integrals',
    questionText: 'Evaluate the integral ∫₀^½ (dx / √(1 - x²)).',
    questionTextHindi: 'समाकलन ∫₀^½ (dx / √(1 - x²)) का मान ज्ञात कीजिए।',
    options: ['π/6', 'π/3', 'π/4', 'π/2'],
    optionsHindi: ['π/6', 'π/3', 'π/4', 'π/2'],
    correctAnswer: 0,
    explanation: '∫ (dx / √(1 - x²)) = arcsin(x). Evaluating from 0 to ½ gives arcsin(1/2) - arcsin(0) = π/6 - 0 = π/6.',
    explanationHindi: '∫ (dx / √(1 - x²)) = arcsin(x). 0 से ½ मान रखने पर arcsin(1/2) - arcsin(0) = π/6 - 0 = π/6 प्राप्त होता है।',
    difficulty: 'Medium',
    examCategories: ['JEE', 'Class 6-12'],
    isPyq: true,
    year: 2024
  },
  {
    id: 'q3',
    subject: 'General Science',
    chapter: 'Physics - Optics',
    topic: 'Refraction & Total Internal Reflection',
    questionText: 'Which optical phenomenon is primarily responsible for the sparkling of diamonds?',
    questionTextHindi: 'हीरे के अत्यधिक चमकने (जगमगाने) के लिए मुख्य रूप से कौन सी प्रकाशिक घटना उत्तरदायी है?',
    options: ['Refraction (अपवर्तन)', 'Interference (व्यतिकरण)', 'Total Internal Reflection (पूर्ण आंतरिक परावर्तन)', 'Diffraction (विवर्तन)'],
    optionsHindi: ['अपवर्तन (Refraction)', 'व्यतिकरण (Interference)', 'पूर्ण आंतरिक परावर्तन (Total Internal Reflection)', 'विवर्तन (Diffraction)'],
    correctAnswer: 2,
    explanation: 'Diamond has a high refractive index (~2.42) and a very small critical angle (~24.4°). Light entering the diamond undergoes multiple Total Internal Reflections.',
    explanationHindi: 'हीरे का अपवर्तनांक उच्च (~2.42) और क्रांतिक कोण छोटा (~24.4°) होता है। इसमें प्रवेश करने वाला प्रकाश बार-बार पूर्ण आंतरिक परावर्तित होता है।',
    difficulty: 'Easy',
    examCategories: ['SSC', 'Railway', 'Class 6-12', 'UPSC'],
    isPyq: true,
    year: 2022
  },
  {
    id: 'q4',
    subject: 'Bihar GK',
    chapter: 'History of Bihar',
    topic: 'Ancient Universities',
    questionText: 'Nalanda University was established during the reign of which Gupta emperor?',
    questionTextHindi: 'प्रसिद्ध नालंदा विश्वविद्यालय की स्थापना किस गुप्त शासक के शासनकाल के दौरान हुई थी?',
    options: ['Chandragupta I (चंद्रगुप्त प्रथम)', 'Samudragupta (समुद्रगुप्त)', 'Kumaragupta I (कुमारगुप्त प्रथम)', 'Skandagupta (स्कंदगुप्त)'],
    optionsHindi: ['चंद्रगुप्त प्रथम', 'समुद्रगुप्त', 'कुमारगुप्त प्रथम', 'स्कंदगुप्त'],
    correctAnswer: 2,
    explanation: 'Nalanda Mahavihara was founded by Gupta Emperor Kumaragupta I in the 5th century CE in modern Rajgir/Nalanda, Bihar.',
    explanationHindi: 'नालंदा महाविहार की स्थापना 5वीं शताब्दी ईस्वी में गुप्त सम्राट कुमारगुप्त प्रथम द्वारा प्राचीन बिहार (राजगीर/नालंदा) में की गई थी।',
    difficulty: 'Medium',
    examCategories: ['Bihar Exams', 'State PSC', 'UPSC', 'SSC'],
    isPyq: true,
    year: 2023
  },
  {
    id: 'q5',
    subject: 'Bihar GK',
    chapter: 'Modern Bihar History',
    topic: 'Freedom Struggle',
    questionText: 'Mahatma Gandhi launched his first Satyagraha in India in 1917 at which location in Bihar?',
    questionTextHindi: 'महात्मा गांधी ने 1917 में भारत में अपना पहला सत्याग्रह आंदोलन बिहार के किस स्थान से प्रारंभ किया था?',
    options: ['Patna (पटना)', 'Champaran (चंपारण)', 'Munger (मुंगेर)', 'Gaya (गया)'],
    optionsHindi: ['पटना', 'चंपारण', 'मुंगेर', 'गया'],
    correctAnswer: 1,
    explanation: 'The Champaran Satyagraha of 1917 was Gandhi\'s first satyagraha movement in India, protesting against the Tinkathia system imposed on indigo farmers in Bihar.',
    explanationHindi: '1917 का चंपारण सत्याग्रह भारत में महात्मा गांधी जी का पहला सत्याग्रह आंदोलन था, जो नील किसानों पर थोपी गई तिनकठिया प्रथा के विरुद्ध था।',
    difficulty: 'Easy',
    examCategories: ['Bihar Exams', 'State PSC', 'UPSC', 'SSC', 'Railway'],
    isPyq: true,
    year: 2021
  },
  {
    id: 'q6',
    subject: 'Polity',
    chapter: 'Indian Constitution',
    topic: 'Fundamental Rights',
    questionText: 'Which article of the Indian Constitution prohibits discrimination on grounds of religion, race, caste, sex, or place of birth?',
    questionTextHindi: 'भारतीय संविधान का कौन सा अनुच्छेद धर्म, मूलवंश, जाति, लिंग या जन्म स्थान के आधार पर भेदभाव का प्रतिषेध करता है?',
    options: ['Article 14 (अनुच्छेद 14)', 'Article 15 (अनुच्छेद 15)', 'Article 17 (अनुच्छेद 17)', 'Article 19 (अनुच्छेद 19)'],
    optionsHindi: ['अनुच्छेद 14', 'अनुच्छेद 15', 'अनुच्छेद 17', 'अनुच्छेद 19'],
    correctAnswer: 1,
    explanation: 'Article 15 guarantees non-discrimination on grounds of religion, race, caste, sex, or place of birth.',
    explanationHindi: 'अनुच्छेद 15 राज्य को किसी भी नागरिक के साथ केवल धर्म, मूलवंश, जाति, लिंग या जन्म स्थान के आधार पर भेदभाव करने से रोकता है।',
    difficulty: 'Easy',
    examCategories: ['UPSC', 'State PSC', 'SSC', 'Banking'],
    isPyq: true,
    year: 2022
  },
  {
    id: 'q7',
    subject: 'Current Affairs',
    chapter: 'Science & Technology',
    topic: 'Space Exploration',
    questionText: 'What is the name of ISRO\'s solar observatory space mission launched to study the Sun?',
    questionTextHindi: 'सूर्य का अध्ययन करने के लिए प्रक्षेपित किए गए इसरो (ISRO) के भारत के पहले सौर अंतरिक्ष मिशन का क्या नाम है?',
    options: ['Gaganyaan (गगनयान)', 'Aditya-L1 (आदित्य-L1)', 'Chandrayaan-3 (चंद्रयान-3)', 'NISAR (निसार)'],
    optionsHindi: ['गगनयान', 'आदित्य-L1', 'चंद्रयान-3', 'निसार'],
    correctAnswer: 1,
    explanation: 'Aditya-L1 is India\'s first solar space observatory placed around the Sun-Earth Lagrange point L1.',
    explanationHindi: 'आदित्य-L1 भारत की पहली सौर अंतरिक्ष वेधशाला है जिसे सूर्य-पृथ्वी लैग्रेंज बिंदु L1 के चारों ओर हेलो कक्षा में स्थापित किया गया है।',
    difficulty: 'Easy',
    examCategories: ['UPSC', 'SSC', 'Banking', 'Railway', 'Bihar Exams'],
    isPyq: false
  },
  {
    id: 'q8',
    subject: 'Economics',
    chapter: 'Monetary Policy',
    topic: 'RBI Policy Rates',
    questionText: 'What is the rate at which the Reserve Bank of India lends money to commercial banks against government securities?',
    questionTextHindi: 'भारतीय रिजर्व बैंक (RBI) जिस दर पर सरकारी प्रतिभूतियों के बदले वाणिज्यिक बैंकों को अल्पकालिक ऋण प्रदान करता है, उसे क्या कहते हैं?',
    options: ['Reverse Repo Rate (रिवर्स रेपो दर)', 'Repo Rate (रेपो दर)', 'Bank Rate (बैंक दर)', 'CRR (नकद आरक्षित अनुपात)'],
    optionsHindi: ['रिवर्स रेपो दर', 'रेपो दर', 'बैंक दर', 'नकद आरक्षित अनुपात (CRR)'],
    correctAnswer: 1,
    explanation: 'Repo Rate (Repurchase Option rate) is the key policy interest rate at which RBI lends short-term money to commercial banks against eligible collateral.',
    explanationHindi: 'रेपो दर वह प्रमुख नीतिगत ब्याज दर है जिस पर आरबीआई पात्र प्रतिभूतियों के बदले वाणिज्यिक बैंकों को अल्पकालिक निधि उधार देता है।',
    difficulty: 'Medium',
    examCategories: ['Banking', 'UPSC', 'SSC'],
    isPyq: true,
    year: 2023
  },
  {
    id: 'q9',
    subject: 'History',
    chapter: 'Modern India',
    topic: 'Governor Generals',
    questionText: 'Who was the first Governor-General of independent India?',
    questionTextHindi: 'स्वतंत्र भारत के प्रथम गवर्नर-जनरल कौन थे?',
    options: ['C. Rajagopalachari (सी. राजगोपालाचारी)', 'Lord Mountbatten (लॉर्ड माउंटबेटन)', 'Dr. Rajendra Prasad (डॉ. राजेंद्र प्रसाद)', 'Jawaharlal Nehru (जवाहरलाल नेहरू)'],
    optionsHindi: ['सी. राजगोपालाचारी', 'लॉर्ड माउंटबेटन', 'डॉ. राजेंद्र प्रसाद', 'जवाहरलाल नेहरू'],
    correctAnswer: 1,
    explanation: 'Lord Mountbatten served as the first Governor-General of independent India until June 1948, after which C. Rajagopalachari became the first Indian Governor-General.',
    explanationHindi: 'लॉर्ड माउंटबेटन ने जून 1948 तक स्वतंत्र भारत के प्रथम गवर्नर-जनरल के रूप में कार्य किया, जिसके बाद सी. राजगोपालाचारी प्रथम भारतीय गवर्नर-जनरल बने।',
    difficulty: 'Easy',
    examCategories: ['SSC', 'Railway', 'UPSC', 'State PSC', 'Bihar Exams'],
    isPyq: true,
    year: 2022
  },
  {
    id: 'q10',
    subject: 'Geography',
    chapter: 'Physical Geography',
    topic: 'Rivers of India',
    questionText: 'Which Indian river is known as the "Sorrow of Bihar" due to its frequent devastating floods?',
    questionTextHindi: 'बार-बार आने वाली विनाशकारी बाढ़ एवं मार्ग परिवर्तन के कारण किस नदी को "बिहार का शोक" कहा जाता है?',
    options: ['Gandak River (गंडक नदी)', 'Kosi River (कोसी नदी)', 'Son River (सोन नदी)', 'Bagmati River (बागमती नदी)'],
    optionsHindi: ['गंडक नदी', 'कोसी नदी', 'सोन नदी', 'बागमती नदी'],
    correctAnswer: 1,
    explanation: 'The Kosi River originates in Tibet and shifts its path frequently, causing heavy siltation and floods in Bihar, earning it the title "Sorrow of Bihar".',
    explanationHindi: 'कोसी नदी तिब्बत से निकलती है और अक्सर अपना मार्ग बदलती है, जिससे उत्तर बिहार में भयंकर बाढ़ आती है। इसलिए इसे "बिहार का शोक" कहा जाता है।',
    difficulty: 'Easy',
    examCategories: ['Bihar Exams', 'SSC', 'Railway', 'State PSC', 'Class 6-12'],
    isPyq: true,
    year: 2021
  },
  {
    id: 'q11',
    subject: 'General Science',
    chapter: 'Chemistry',
    topic: 'Acids and Bases',
    questionText: 'Which acid is naturally present in human stomach to aid digestion?',
    questionTextHindi: 'पाचन क्रिया में सहायता के लिए मानव आमाशय (पेट) में प्राकृतिक रूप से कौन सा अम्ल स्रावित होता है?',
    options: ['Sulfuric Acid (सल्फ्यूरिक अम्ल)', 'Nitric Acid (नाइट्रिक अम्ल)', 'Hydrochloric Acid (हाइड्रोक्लोरिक अम्ल)', 'Acetic Acid (एसिटिक अम्ल)'],
    optionsHindi: ['सल्फ्यूरिक अम्ल', 'नाइट्रिक अम्ल', 'हाइड्रोक्लोरिक अम्ल (HCl)', 'एसिटिक अम्ल'],
    correctAnswer: 2,
    explanation: 'Hydrochloric acid (HCl) is produced by parietal cells in the stomach. It creates an acidic pH (1.5 - 3.5) necessary for pepsin enzyme activation.',
    explanationHindi: 'आमाशय की पेरिएटल कोशिकाओं द्वारा हाइड्रोक्लोरिक अम्ल (HCl) स्रावित होता है। यह पेप्सिन एंजाइम को सक्रिय करने हेतु अम्लीय माध्यम (pH 1.5 - 3.5) बनाता है।',
    difficulty: 'Easy',
    examCategories: ['Class 6-12', 'NEET', 'SSC', 'Railway'],
    isPyq: true,
    year: 2023
  },
  {
    id: 'q12',
    subject: 'Computer',
    chapter: 'Fundamentals',
    topic: 'Computer Networks',
    questionText: 'What does HTTP stand for in web address protocols?',
    questionTextHindi: 'कंप्यूटर नेटवर्क एवं वेब एड्रेस में HTTP का पूर्ण रूप (Full Form) क्या है?',
    options: ['HyperText Transfer Protocol', 'High Technical Transfer Program', 'Hyperlink Text Transfer Language', 'Home Tool Transfer Process'],
    optionsHindi: ['हाइपरटेक्स्ट ट्रांसफर प्रोटोकॉल (HyperText Transfer Protocol)', 'हाई टेक्निकल ट्रांसफर प्रोग्राम', 'हाइपरलिंक टेक्स्ट ट्रांसफर लैंग्वेज', 'होम टूल ट्रांसफर प्रोसेस'],
    correctAnswer: 0,
    explanation: 'HTTP stands for HyperText Transfer Protocol, the foundational communication protocol used on the World Wide Web.',
    explanationHindi: 'HTTP का पूर्ण रूप हाइपरटेक्स्ट ट्रांसफर प्रोटोकॉल (HyperText Transfer Protocol) है, जो इंटरनेट/वेब पर डेटा ट्रांसफर का मुख्य प्रोटोकॉल है।',
    difficulty: 'Easy',
    examCategories: ['Banking', 'SSC', 'Railway'],
    isPyq: true,
    year: 2022
  },
  {
    id: 'q13',
    subject: 'Mathematics',
    chapter: 'Arithmetic',
    topic: 'Percentage & Profit Loss',
    questionText: 'If an item is bought for ₹800 and sold for ₹1000, what is the profit percentage?',
    questionTextHindi: 'यदि कोई वस्तु ₹800 में खरीदी जाती है और ₹1000 में बेची जाती है, तो लाभ प्रतिशत की गणना कीजिए।',
    options: ['20%', '25%', '15%', '30%'],
    optionsHindi: ['20%', '25%', '15%', '30%'],
    correctAnswer: 1,
    explanation: 'Profit = Selling Price - Cost Price = 1000 - 800 = 200. Profit % = (200 / 800) * 100 = 25%.',
    explanationHindi: 'लाभ = विक्रय मूल्य - क्रय मूल्य = 1000 - 800 = ₹200. लाभ % = (200 / 800) * 100 = 25%.',
    difficulty: 'Easy',
    examCategories: ['SSC', 'Banking', 'Railway', 'Class 6-12'],
    isPyq: true,
    year: 2024
  },
  {
    id: 'q14',
    subject: 'Polity',
    chapter: 'Preamble & Rights',
    topic: 'Constitutional Amendments',
    questionText: 'Which Constitutional Amendment Act added the terms "Socialist", "Secular", and "Integrity" to the Preamble?',
    questionTextHindi: 'किस संविधान संशोधन अधिनियम द्वारा भारतीय संविधान की प्रस्तावना में "समाजवादी", "धर्मनिरपेक्ष" और "अखंडता" शब्द जोड़े गए थे?',
    options: ['42nd Amendment 1976 (42वां संशोधन 1976)', '44th Amendment 1978 (44वां संशोधन 1978)', '86th Amendment 2002 (86वां संशोधन 2002)', '73rd Amendment 1992 (73वां संशोधन 1992)'],
    optionsHindi: ['42वां संशोधन (1976)', '44वां संशोधन (1978)', '86वां संशोधन (2002)', '73वां संशोधन (1992)'],
    correctAnswer: 0,
    explanation: 'The 42nd Constitutional Amendment Act of 1976 added "Socialist", "Secular", and "Integrity" to the Preamble of the Indian Constitution.',
    explanationHindi: 'वर्ष 1976 के 42वें संविधान संशोधन अधिनियम द्वारा संविधान की प्रस्तावना में "समाजवादी", "पंथनिरपेक्ष" और "अखंडता" शब्द शामिल किए गए थे।',
    difficulty: 'Medium',
    examCategories: ['UPSC', 'State PSC', 'SSC', 'Bihar Exams'],
    isPyq: true,
    year: 2023
  },
  {
    id: 'q15',
    subject: 'Bihar GK',
    chapter: 'Geography of Bihar',
    topic: 'Districts and Borders',
    questionText: 'How many districts are there in the state of Bihar?',
    questionTextHindi: 'वर्तमान में बिहार राज्य में कुल कितने प्रशासनिक जिले हैं?',
    options: ['35', '38', '40', '32'],
    optionsHindi: ['35', '38', '40', '32'],
    correctAnswer: 1,
    explanation: 'Bihar consists of 38 administrative districts grouped into 9 divisions.',
    explanationHindi: 'बिहार राज्य में 9 प्रशासनिक मंडलों (प्रमंडलों) में कुल 38 जिले हैं।',
    difficulty: 'Easy',
    examCategories: ['Bihar Exams', 'State PSC'],
    isPyq: true,
    year: 2022
  }
];

export function getQuickQuizQuestions(targetExam: string, count = 5): Question[] {
  // Normalize target exam string
  const targetLower = targetExam.toLowerCase();

  // Filter relevant questions matching exam category or keywords
  const filtered = sampleQuestions.filter((q) => {
    return q.examCategories.some((cat) => {
      const catLower = cat.toLowerCase();
      return (
        targetLower.includes(catLower) ||
        catLower.includes(targetLower) ||
        (targetLower.includes('ssc') && catLower.includes('ssc')) ||
        (targetLower.includes('bihar') && (catLower.includes('bihar') || catLower.includes('state psc'))) ||
        (targetLower.includes('upsc') && catLower.includes('upsc')) ||
        (targetLower.includes('jee') && catLower.includes('jee')) ||
        (targetLower.includes('railway') && catLower.includes('railway')) ||
        (targetLower.includes('bank') && catLower.includes('banking'))
      );
    });
  });

  // If we have enough matching questions, pick random 'count' questions
  const pool = filtered.length >= count ? filtered : sampleQuestions;

  // Fisher-Yates shuffle copy
  const shuffled = [...pool].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export const sampleQuizzes: Quiz[] = [
  {
    id: 'qz1',
    title: 'Daily Math Speed Quiz - Quadratics & Algebra',
    description: 'Quick 10-minute quiz to master quadratic equations, factorization, and discriminants.',
    subject: 'Mathematics',
    examCategory: 'SSC',
    questions: [sampleQuestions[0], sampleQuestions[1]],
    durationMinutes: 10,
    totalMarks: 20,
    createdAt: '2026-08-05'
  },
  {
    id: 'qz2',
    title: 'Bihar GK Special - History & Freedom Movement',
    description: 'Essential ancient and modern Bihar history questions for BPSC, BSSC, and Bihar Police exams.',
    subject: 'Bihar GK',
    examCategory: 'Bihar Exams',
    questions: [sampleQuestions[3], sampleQuestions[4]],
    durationMinutes: 12,
    totalMarks: 20,
    createdAt: '2026-08-05'
  },
  {
    id: 'qz3',
    title: 'General Science Booster - Physics & Optics',
    description: 'High-yield optics, light reflection, and refraction concepts for Railway RRB & SSC CGL.',
    subject: 'General Science',
    examCategory: 'Railway',
    questions: [sampleQuestions[2], sampleQuestions[6]],
    durationMinutes: 10,
    totalMarks: 20,
    createdAt: '2026-08-04'
  }
];

export const sampleMockTests: MockTest[] = [
  {
    id: 'mt1',
    title: 'SSC CGL Tier-1 Full Mock Test 2026 (Grand Test)',
    examCategory: 'SSC',
    durationMinutes: 60,
    totalMarks: 200,
    positiveMark: 2,
    negativeMark: 0.5,
    totalQuestions: 100,
    sections: [
      {
        id: 's1',
        name: 'Mathematics',
        questions: [sampleQuestions[0], sampleQuestions[1]]
      },
      {
        id: 's2',
        name: 'General Science',
        questions: [sampleQuestions[2], sampleQuestions[6]]
      },
      {
        id: 's3',
        name: 'Polity & GK',
        questions: [sampleQuestions[5], sampleQuestions[7]]
      },
      {
        id: 's4',
        name: 'Bihar & Regional Special',
        questions: [sampleQuestions[3], sampleQuestions[4]]
      }
    ]
  },
  {
    id: 'mt2',
    title: 'Bihar PSC (BPSC) Prelims GS Paper-1 Practice Test',
    examCategory: 'Bihar Exams',
    durationMinutes: 120,
    totalMarks: 150,
    positiveMark: 1,
    negativeMark: 0.25,
    totalQuestions: 150,
    isPremium: false,
    sections: [
      {
        id: 'bs1',
        name: 'Bihar History & Culture',
        questions: [sampleQuestions[3], sampleQuestions[4]]
      },
      {
        id: 'bs2',
        name: 'Indian Polity & Economy',
        questions: [sampleQuestions[5], sampleQuestions[7]]
      },
      {
        id: 'bs3',
        name: 'General Science & Environment',
        questions: [sampleQuestions[2]]
      }
    ]
  },
  {
    id: 'mt3',
    title: 'RRB NTPC CBT-1 Full Length Mock',
    examCategory: 'Railway',
    durationMinutes: 90,
    totalMarks: 100,
    positiveMark: 1,
    negativeMark: 0.33,
    totalQuestions: 100,
    sections: [
      {
        id: 'rs1',
        name: 'General Science & Tech',
        questions: [sampleQuestions[2], sampleQuestions[6]]
      },
      {
        id: 'rs2',
        name: 'Mathematics',
        questions: [sampleQuestions[0]]
      }
    ]
  },
  {
    id: 'mt4',
    title: 'JEE Main Full Practice Test - Mathematics & Physics',
    examCategory: 'JEE',
    durationMinutes: 180,
    totalMarks: 300,
    positiveMark: 4,
    negativeMark: 1,
    totalQuestions: 75,
    isPremium: true,
    sections: [
      {
        id: 'js1',
        name: 'Mathematics',
        questions: [sampleQuestions[0], sampleQuestions[1]]
      },
      {
        id: 'js2',
        name: 'Physics',
        questions: [sampleQuestions[2]]
      }
    ]
  }
];

export const sampleArticles: CurrentAffairsArticle[] = [
  {
    id: 'ca1',
    title: 'Union Budget 2026-27 Key Highlights for Competitive Exams',
    summary: 'A detailed breakdown of infrastructure allocations, education spending, and tax revisions essential for UPSC, SSC, and Banking exams.',
    category: 'Economy',
    date: '2026-08-04',
    content: 'The Ministry of Finance presented the Union Budget emphasizing capital expenditure, green energy transition, and tech-driven education. Key metrics include GDP growth projection at 7.2%, fiscal deficit target at 4.5% of GDP, and national skill hubs establishing AI centers of excellence across top universities.',
    keyTakeaways: [
      'Fiscal Deficit Target: 4.5% of GDP for FY 2026-27.',
      'Infrastructure CapEx increased by 11.1%.',
      'PM e-VIDYA expansion to 50 new regional exam preparatory portals.'
    ],
    quizQuestion: {
      question: 'What is the Fiscal Deficit target announced in the Union Budget for 2026-27?',
      options: ['5.1%', '4.5%', '3.9%', '4.8%'],
      correctIndex: 1,
      explanation: 'The Union Budget targeted a fiscal deficit of 4.5% of GDP for FY 2026-27.'
    }
  },
  {
    id: 'ca2',
    title: 'Bihar Semiconductor & Clean Tech Policy 2026 Approved',
    summary: 'Cabinet approves capital subsidies and electricity tariff rebates to establish hardware manufacturing hubs near Patna and Rajgir.',
    category: 'Bihar Special',
    date: '2026-08-03',
    content: 'In a landmark decision for industrial development, the Government of Bihar approved the Bihar Semiconductor and Electronics Policy 2026. The policy aims to attract ₹15,000 Crore investment with dedicated electronics parks in Bihta and Muzaffarpur.',
    keyTakeaways: [
      'Focus hubs: Bihta (Patna) and Muzaffarpur.',
      'Target investment: ₹15,000 Crore.',
      'Key for BPSC Mains and Bihar State Exams.'
    ],
    quizQuestion: {
      question: 'Where will the premier electronics hardware park be established under Bihar\'s new policy?',
      options: ['Gaya', 'Bihta (Patna)', 'Purnia', 'Bhagalpur'],
      correctIndex: 1,
      explanation: 'Bihta near Patna was designated as the primary industrial park for electronics and semiconductor assembly.'
    }
  },
  {
    id: 'ca3',
    title: 'Aditya-L1 Completes 2 Years at Sun-Earth L1 Orbit',
    summary: 'ISRO reports 10,000+ solar flare spectra captured by VELC and SUIT payloads.',
    category: 'Science & Tech',
    date: '2026-08-02',
    content: 'India\'s inaugural solar space mission Aditya-L1 has successfully completed two years in a halo orbit around the Sun-Earth Lagrange Point 1 (L1), providing unprecedented space weather forecasting data.',
    keyTakeaways: [
      'L1 distance from Earth: ~1.5 million kilometers.',
      'Primary payload: Visible Emission Line Coronagraph (VELC).',
      'Crucial science topic for UPSC CSE & State PSC.'
    ]
  }
];

export const sampleNotes: StudyNote[] = [
  {
    id: 'n1',
    title: 'Complete Formulas Cheat Sheet - Quadratic Equations & Polynomials',
    subject: 'Mathematics',
    chapter: 'Algebra',
    examCategories: ['Class 6-12', 'JEE', 'SSC'],
    contentMarkdown: `
# Quadratic Equations Formula Sheet

## 1. Standard Form
$$ ax^2 + bx + c = 0 \\quad (a \\neq 0) $$

## 2. Quadratic Formula
$$ x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} $$

## 3. Discriminant ($D$)
- $D = b^2 - 4ac$
- If $D > 0$: Two distinct real roots
- If $D = 0$: Two equal real roots ($x = -b / 2a$)
- If $D < 0$: Complex conjugate roots

## 4. Sum & Product of Roots
If $\\alpha, \\beta$ are the roots:
- $\\alpha + \\beta = -b / a$
- $\\alpha \\cdot \\beta = c / a$
- Equation: $x^2 - (\\text{Sum})x + (\\text{Product}) = 0$
`,
    readTimeMinutes: 5,
    downloadable: true
  },
  {
    id: 'n2',
    title: 'Bihar Special History Quick Revision Notes (Ancient to Modern)',
    subject: 'Bihar GK',
    chapter: 'Bihar History',
    examCategories: ['Bihar Exams', 'State PSC', 'UPSC'],
    contentMarkdown: `
# Ancient & Modern History of Bihar

## Ancient Period
- **Magadha Empire**: Bimbisara & Ajatashatru (Haryanka Dynasty), Mahapadma Nanda (Nanda Dynasty), Chandragupta Maurya & Ashoka (Maurya Empire).
- **Vaidic Era & Mahajanapadas**: Magadha, Vajji (first republic in Vaishali), Anga (Champa).
- **Religions**: Gautam Buddha attained enlightenment in Bodh Gaya. Lord Mahavira born in Vaishali, attained Nirvana in Pawapuri.

## Freedom Movement in Bihar
- **1857 Revolt**: Babu Veer Kunwar Singh of Jagdishpur led the uprising in Bihar.
- **1917 Champaran Satyagraha**: Raj Kumar Shukla invited Gandhiji to Champaran against the Indigo Tinkathia system.
- **1942 Quit India Movement**: Sacrifices at Patna Secretariat (Saat Shahid).
`,
    readTimeMinutes: 8,
    downloadable: true
  },
  {
    id: 'n3',
    title: 'Indian Polity - Articles 1 to 51A Mind Map & Memory Tricks',
    subject: 'Polity',
    chapter: 'Constitutional Framework',
    examCategories: ['UPSC', 'SSC', 'State PSC', 'Banking'],
    contentMarkdown: `
# Indian Constitution Key Articles Summary

## Part I: Union & Territories (Articles 1-4)
- Article 1: India, that is Bharat, shall be a Union of States.

## Part II: Citizenship (Articles 5-11)
- Single citizenship derived from UK model.

## Part III: Fundamental Rights (Articles 12-35)
- Right to Equality (Art 14-18)
- Right to Freedom (Art 19-22)
- Right against Exploitation (Art 23-24)
- Right to Freedom of Religion (Art 25-28)
- Cultural and Educational Rights (Art 29-30)
- Right to Constitutional Remedies (Art 32 - Heart and Soul of Constitution)

## Part IV: Directive Principles (DPSP - Articles 36-51)
- Borrowed from Ireland.

## Part IV-A: Fundamental Duties (Article 51A)
- 11 duties added by 42nd Amendment 1976 (Swaran Singh Committee).
`,
    readTimeMinutes: 7,
    downloadable: true
  }
];

export const leaderboardUsers: LeaderboardUser[] = [
  {
    rank: 1,
    userId: 'u101',
    name: 'Priya Sharma',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    targetExam: 'UPSC & BPSC',
    xp: 3420,
    streak: 28,
    testsCompleted: 42
  },
  {
    rank: 2,
    userId: 'u102',
    name: 'Vikram Rajput',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    targetExam: 'JEE Advanced',
    xp: 3150,
    streak: 21,
    testsCompleted: 38
  },
  {
    rank: 3,
    userId: 'u123',
    name: 'Aarav Kumar (You)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    targetExam: 'SSC CGL & Bihar PSC',
    xp: 1450,
    streak: 7,
    testsCompleted: 15
  },
  {
    rank: 4,
    userId: 'u104',
    name: 'Sneha Patel',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    targetExam: 'Banking IBPS PO',
    xp: 1380,
    streak: 12,
    testsCompleted: 19
  },
  {
    rank: 5,
    userId: 'u105',
    name: 'Rahul Verma',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    targetExam: 'RRB NTPC',
    xp: 1210,
    streak: 5,
    testsCompleted: 11
  }
];
