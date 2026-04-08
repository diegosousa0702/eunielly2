import { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Question, ExamResult } from '../types';
import { MOCK_QUESTIONS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';

interface ExamScreenProps {
  onFinish: (result: ExamResult) => void;
  key?: string;
}

export default function ExamScreen({ onFinish }: ExamScreenProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<{ question: Question; userAnswerId: string }[]>([]);
  const [timeLeft, setTimeLeft] = useState(900); // 15 minutes

  const currentQuestion = MOCK_QUESTIONS[currentQuestionIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNext = () => {
    if (!selectedOptionId) return;

    const newAnswers = [...userAnswers, { question: currentQuestion, userAnswerId: selectedOptionId }];
    setUserAnswers(newAnswers);

    if (currentQuestionIndex < MOCK_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOptionId(null);
    } else {
      const score = newAnswers.filter(a => a.userAnswerId === a.question.correctOptionId).length;
      onFinish({
        score,
        total: MOCK_QUESTIONS.length,
        timeSpent: formatTime(900 - timeLeft),
        wrongQuestions: newAnswers.filter(a => a.userAnswerId !== a.question.correctOptionId)
      });
    }
  };

  const progress = ((currentQuestionIndex + 1) / MOCK_QUESTIONS.length) * 100;

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 w-full max-w-2xl mx-auto px-6 pt-4 pb-32"
    >
      {/* Progress Section */}
      <div className="mb-10">
        <div className="flex justify-between items-end mb-4">
          <div>
            <span className="font-manrope font-bold text-primary text-sm tracking-widest uppercase">
              Questão {currentQuestionIndex + 1} de {MOCK_QUESTIONS.length}
            </span>
            <h2 className="font-manrope font-extrabold text-2xl mt-1">{currentQuestion.topic}</h2>
          </div>
          <div className="text-right">
            <span className="text-tertiary text-xs font-medium uppercase tracking-tighter">Tempo Restante</span>
            <p className="font-manrope font-bold text-on-surface tabular-nums">{formatTime(timeLeft)}</p>
          </div>
        </div>
        {/* Progress Bar */}
        <div className="h-3 w-full bg-surface-container rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full violet-gradient rounded-full shadow-[0_0_15px_rgba(203,190,255,0.3)]"
          />
        </div>
      </div>

      {/* Question Block */}
      <AnimatePresence mode="wait">
        <motion.section 
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-8"
        >
          <div className="bg-surface-container-low p-6 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
            <p className="text-on-surface-variant text-lg leading-relaxed font-medium">
              {currentQuestion.text}
            </p>
          </div>

          {/* Alternatives Grid */}
          <div className="grid grid-cols-1 gap-4">
            {currentQuestion.options.map((option) => {
              const isSelected = selectedOptionId === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => setSelectedOptionId(option.id)}
                  className={`group flex items-start gap-4 p-5 rounded-xl transition-all text-left outline-none border active:scale-[0.98] ${
                    isSelected 
                      ? 'bg-primary-container/20 border-primary-container luminary-shadow' 
                      : 'bg-surface-container-low hover:bg-surface-container-high border-primary/10'
                  }`}
                >
                  <div className={`w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-lg font-bold font-manrope ${
                    isSelected ? 'violet-gradient text-on-primary-container' : 'bg-surface-container-highest text-primary'
                  }`}>
                    {option.id}
                  </div>
                  <div className="flex-1">
                    <span className={`font-medium pt-0.5 ${isSelected ? 'text-on-primary-container font-semibold' : 'text-on-surface-variant'}`}>
                      {option.text}
                    </span>
                  </div>
                  {isSelected && <CheckCircle2 className="text-primary" size={24} />}
                </button>
              );
            })}
          </div>
        </motion.section>
      </AnimatePresence>

      {/* Action Button */}
      <div className="mt-12 flex justify-center">
        <button 
          onClick={handleNext}
          disabled={!selectedOptionId}
          className={`w-full py-5 rounded-xl violet-gradient text-on-primary-container font-manrope font-extrabold text-lg tracking-tight luminary-shadow active:scale-95 transition-all flex items-center justify-center gap-3 ${
            !selectedOptionId ? 'opacity-50 cursor-not-allowed grayscale' : ''
          }`}
        >
          {currentQuestionIndex === MOCK_QUESTIONS.length - 1 ? 'Finalizar' : 'Próxima'}
          <ArrowRight size={24} />
        </button>
      </div>
    </motion.main>
  );
}
