import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Gamepad2, 
  Home, 
  Settings, 
  Moon, 
  Sun, 
  Volume2, 
  X, 
  CheckCircle2, 
  Flame, 
  Trophy,
  ChevronRight,
  Info
} from 'lucide-react';
import { 
  HIRAGANA_DATA, 
  KATAKANA_DATA, 
  DAILY_WORDS, 
  GRAMMAR_LESSONS, 
  QUIZ_DATA,
  Character, 
  Word 
} from './constants';

// --- Types ---
type Section = 'home' | 'hiragana' | 'katakana' | 'words' | 'grammar' | 'quiz';

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('home');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedChar, setSelectedChar] = useState<Character | null>(null);
  const [streak, setStreak] = useState(0);
  const [progress, setProgress] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [showQuizResult, setShowQuizResult] = useState(false);

  // --- Persistence ---
  useEffect(() => {
    const savedStreak = localStorage.getItem('chandu_streak');
    const savedProgress = localStorage.getItem('chandu_progress');
    const lastVisit = localStorage.getItem('chandu_last_visit');
    const theme = localStorage.getItem('chandu_theme');

    if (savedStreak) setStreak(parseInt(savedStreak));
    if (savedProgress) setProgress(parseInt(savedProgress));
    if (theme === 'dark') setIsDarkMode(true);

    // Simple streak logic
    const today = new Date().toDateString();
    if (lastVisit !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (lastVisit === yesterday.toDateString()) {
        const newStreak = (parseInt(savedStreak || '0')) + 1;
        setStreak(newStreak);
        localStorage.setItem('chandu_streak', newStreak.toString());
      } else {
        setStreak(1);
        localStorage.setItem('chandu_streak', '1');
      }
      localStorage.setItem('chandu_last_visit', today);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    localStorage.setItem('chandu_theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // --- Sakura Background ---
  const sakuraPetals = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: `${Math.random() * 10 + 5}s`,
      delay: `${Math.random() * 5}s`,
      size: `${Math.random() * 10 + 5}px`
    }));
  }, []);

  // --- Audio Simulation ---
  const playAudio = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    window.speechSynthesis.speak(utterance);
  };

  // --- Progress Logic ---
  const updateProgress = (amount: number) => {
    const newProgress = Math.min(100, progress + amount);
    setProgress(newProgress);
    localStorage.setItem('chandu_progress', newProgress.toString());
  };

  return (
    <div className={`min-h-screen font-sans overflow-x-hidden selection:bg-jp-red selection:text-white`}>
      {/* Sakura Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {sakuraPetals.map(p => (
          <div 
            key={p.id} 
            className="sakura" 
            style={{ 
              left: p.left, 
              animationDuration: p.duration, 
              animationDelay: p.delay,
              width: p.size,
              height: p.size
            }} 
          />
        ))}
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
        <div className="max-w-6xl mx-auto glass rounded-2xl px-6 py-3 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setActiveSection('home')}
          >
            <div className="w-10 h-10 bg-jp-red rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
              C
            </div>
            <span className="hidden sm:block font-bold text-lg tracking-tight">Chandu School</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 bg-orange-100 dark:bg-orange-900/30 px-3 py-1 rounded-full text-orange-600 dark:text-orange-400 font-bold text-sm">
              <Flame size={16} fill="currentColor" />
              <span>{streak}</span>
            </div>
            
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-24 pb-32 px-4 max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          {activeSection === 'home' && <HomeSection onStart={() => setActiveSection('hiragana')} />}
          {activeSection === 'hiragana' && (
            <LearningSection 
              title="Hiragana (হিরাগানা)" 
              data={HIRAGANA_DATA} 
              onSelect={setSelectedChar} 
              onComplete={() => updateProgress(2)}
            />
          )}
          {activeSection === 'katakana' && (
            <LearningSection 
              title="Katakana (কাতাকানা)" 
              data={KATAKANA_DATA} 
              onSelect={setSelectedChar} 
              onComplete={() => updateProgress(2)}
            />
          )}
          {activeSection === 'words' && <WordsSection data={DAILY_WORDS} />}
          {activeSection === 'grammar' && <GrammarSection data={GRAMMAR_LESSONS} />}
          {activeSection === 'quiz' && (
            <QuizSection 
              onFinish={(score) => {
                setQuizScore(score);
                setShowQuizResult(true);
              }} 
            />
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md">
        <div className="glass rounded-3xl p-2 flex items-center justify-around shadow-2xl">
          <NavButton active={activeSection === 'home'} onClick={() => setActiveSection('home')} icon={<Home size={20} />} label="হোম" />
          <NavButton active={activeSection === 'hiragana'} onClick={() => setActiveSection('hiragana')} icon={<BookOpen size={20} />} label="বর্ণ" />
          <NavButton active={activeSection === 'words'} onClick={() => setActiveSection('words')} icon={<Info size={20} />} label="শব্দ" />
          <NavButton active={activeSection === 'quiz'} onClick={() => setActiveSection('quiz')} icon={<Gamepad2 size={20} />} label="কুইজ" />
        </div>
      </div>

      {/* Character Detail Modal */}
      <AnimatePresence>
        {selectedChar && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass max-w-sm w-full rounded-3xl p-8 relative overflow-hidden"
            >
              <button 
                onClick={() => setSelectedChar(null)}
                className="absolute top-4 right-4 p-2 hover:bg-black/5 rounded-full"
              >
                <X size={24} />
              </button>

              <div className="text-center space-y-6">
                <div className="text-8xl font-bold text-jp-red mb-2">{selectedChar.char}</div>
                <div className="flex justify-center gap-4">
                  <div className="bg-jp-red/10 text-jp-red px-4 py-1 rounded-full font-bold">
                    {selectedChar.romaji.toUpperCase()}
                  </div>
                  <div className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full font-bold">
                    উচ্চারণ: {selectedChar.bangla}
                  </div>
                </div>

                <div className="space-y-4 text-left">
                  <div className="p-4 bg-white/50 dark:bg-slate-700/50 rounded-2xl border border-white/20">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">দেখতে অনেকটা:</h4>
                    <p className="text-lg font-medium">"{selectedChar.similar}" এর মতো</p>
                  </div>
                  
                  <div className="p-4 bg-white/50 dark:bg-slate-700/50 rounded-2xl border border-white/20">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">মনে রাখার ট্রিক:</h4>
                    <p className="text-sm leading-relaxed">{selectedChar.trick}</p>
                  </div>
                </div>

                <button 
                  onClick={() => playAudio(selectedChar.char)}
                  className="w-full py-4 bg-jp-red text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-700 transition-all shadow-lg"
                >
                  <Volume2 size={20} />
                  শুনুন (Listen)
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Quiz Result Modal */}
      <AnimatePresence>
        {showQuizResult && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="glass max-w-sm w-full rounded-3xl p-8 text-center space-y-6"
            >
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto text-yellow-600">
                <Trophy size={40} />
              </div>
              <h2 className="text-2xl font-bold">কুইজ শেষ!</h2>
              <div className="text-5xl font-black text-jp-red">{quizScore}/5</div>
              <p className="text-lg font-medium">
                {quizScore >= 4 ? "ভালো করছো চান্দু 😎" : "আরেকটু চেষ্টা করো 🐸"}
              </p>
              <button 
                onClick={() => {
                  setShowQuizResult(false);
                  setActiveSection('home');
                }}
                className="w-full py-3 bg-jp-red text-white rounded-xl font-bold"
              >
                ঠিক আছে
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Sub-components ---

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all ${active ? 'text-jp-red bg-jp-red/10' : 'text-gray-500 hover:text-gray-700'}`}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
    </button>
  );
}

function HomeSection({ onStart }: { onStart: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="text-center space-y-8 py-12"
    >
      <div className="relative inline-block">
        <div className="absolute -inset-4 bg-jp-red/20 blur-3xl rounded-full" />
        <h1 className="text-5xl sm:text-7xl font-black tracking-tighter relative">
          Chandu <span className="text-jp-red">Japanese</span> School 🇯🇵
        </h1>
      </div>
      
      <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
        সহজ বাংলায় জাপানিজ শেখার সেরা প্ল্যাটফর্ম। <br className="hidden sm:block" />
        মজার সব ট্রিকস দিয়ে জাপানিজ বর্ণমালা শিখুন একদম শুরু থেকে।
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <button 
          onClick={onStart}
          className="btn-primary text-lg px-10 py-4 flex items-center gap-2 group"
        >
          শুরু করুন 
          <ChevronRight className="group-hover:translate-x-1 transition-transform" />
        </button>
        
        <div className="flex items-center gap-3 px-6 py-4 glass rounded-full">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
            <CheckCircle2 size={24} />
          </div>
          <div className="text-left">
            <div className="text-xs font-bold text-gray-500 uppercase">সম্পূর্ণ ফ্রি</div>
            <div className="font-bold">১০০% বাংলা ভাষায়</div>
          </div>
        </div>
      </div>

      {/* Mascot Placeholder */}
      <div className="pt-12">
        <div className="w-32 h-32 bg-white rounded-full mx-auto shadow-xl flex items-center justify-center border-4 border-jp-red/10 relative">
          <span className="text-6xl">🐸</span>
          <div className="absolute -bottom-2 -right-2 bg-jp-red text-white text-xs font-bold px-2 py-1 rounded-lg">
            চান্দু
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function LearningSection({ title, data, onSelect, onComplete }: { title: string, data: Character[], onSelect: (c: Character) => void, onComplete: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">{title}</h2>
        <div className="text-sm font-bold text-gray-500 bg-white/50 px-4 py-2 rounded-full glass">
          {data.length} টি বর্ণ
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4">
        {data.map((item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -5, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              onSelect(item);
              onComplete();
            }}
            className="glass aspect-square rounded-2xl flex flex-col items-center justify-center cursor-pointer group transition-all hover:bg-jp-red/5 hover:border-jp-red/30"
          >
            <span className="text-4xl sm:text-5xl font-bold text-gray-800 dark:text-white group-hover:text-jp-red transition-colors">
              {item.char}
            </span>
            <span className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-widest">
              {item.romaji}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function WordsSection({ data }: { data: Word[] }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <h2 className="text-3xl font-bold">দৈনিক প্রয়োজনীয় শব্দ (Daily Words)</h2>
      <div className="grid gap-4">
        {data.map((word, idx) => (
          <div key={idx} className="glass p-6 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-jp-red">{word.jp}</span>
                <span className="text-sm font-bold text-gray-400">({word.romaji})</span>
              </div>
              <p className="text-lg font-semibold">উচ্চারণ: {word.banglaSound}</p>
              <p className="text-gray-600 dark:text-gray-400">{word.meaning}</p>
            </div>
            <div className="bg-white/50 dark:bg-slate-700/50 p-4 rounded-2xl border border-white/20 flex-1 max-w-md">
              <h4 className="text-xs font-bold text-gray-500 uppercase mb-1">উদাহরণ:</h4>
              <p className="text-sm italic">"{word.example}"</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function GrammarSection({ data }: { data: any[] }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <h2 className="text-3xl font-bold">সহজ ব্যাকরণ (Simple Grammar)</h2>
      <div className="grid gap-6">
        {data.map((lesson, idx) => (
          <div key={idx} className="glass p-8 rounded-3xl space-y-6">
            <h3 className="text-2xl font-bold text-jp-red">{lesson.title}</h3>
            <p className="text-lg leading-relaxed">{lesson.explanation}</p>
            
            <div className="space-y-4">
              <h4 className="font-bold text-gray-500 uppercase text-xs">উদাহরণসমূহ:</h4>
              {lesson.examples.map((ex: any, i: number) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-4 bg-white/30 rounded-xl border border-white/10">
                  <span className="text-xl font-bold text-jp-red">{ex.jp}</span>
                  <span className="text-sm text-gray-500">({ex.romaji})</span>
                  <span className="hidden sm:block text-gray-300">|</span>
                  <span className="font-medium">{ex.bangla}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function QuizSection({ onFinish }: { onFinish: (score: number) => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  // Randomly pick 10 questions for each session
  const questions = useMemo(() => {
    const shuffled = [...QUIZ_DATA].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 10);
  }, []);

  const handleAnswer = (idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    const correct = idx === questions[currentStep].correct;
    setIsCorrect(correct);
    if (correct) setScore(s => s + 1);

    setTimeout(() => {
      if (currentStep < questions.length - 1) {
        setCurrentStep(s => s + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        onFinish(score + (correct ? 1 : 0));
      }
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-xl mx-auto glass p-8 rounded-3xl space-y-8"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">প্রশ্ন {currentStep + 1} / {questions.length}</span>
        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-jp-red transition-all duration-500" 
            style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <h3 className="text-2xl font-bold text-center py-4">{questions[currentStep].q}</h3>

      <div className="grid gap-3">
        {questions[currentStep].options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleAnswer(idx)}
            className={`w-full p-5 rounded-2xl text-left font-bold transition-all border-2 ${
              selectedAnswer === idx 
                ? (isCorrect ? 'bg-green-100 border-green-500 text-green-700' : 'bg-red-100 border-red-500 text-red-700')
                : 'bg-white/50 border-transparent hover:border-jp-red/30'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      {isCorrect !== null && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-center font-bold text-lg ${isCorrect ? 'text-green-600' : 'text-red-600'}`}
        >
          {isCorrect ? 'সঠিক উত্তর! 🎉' : 'ভুল হয়েছে! 🐸'}
        </motion.div>
      )}
    </motion.div>
  );
}
