import { Timer, TrendingUp, Award, RotateCcw } from 'lucide-react';
import ProgressOrb from '../components/ProgressOrb';
import { ExamResult } from '../types';
import { motion } from 'motion/react';

interface ResultScreenProps {
  result: ExamResult;
  onRestart: () => void;
  onHome: () => void;
  key?: string;
}

export default function ResultScreen({ result, onRestart, onHome }: ResultScreenProps) {
  const percentage = (result.score / result.total) * 100;

  return (
    <motion.main 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto px-6 pt-8 pb-32 space-y-12"
    >
      {/* Score Hero Section */}
      <section className="flex flex-col items-center text-center space-y-6">
        <ProgressOrb 
          percentage={percentage} 
          label={`${result.score}/${result.total}`} 
          subLabel="Acertos" 
          size="lg" 
        />
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-black font-manrope text-on-surface tracking-tight">
            {percentage}% de Aproveitamento
          </h1>
          <p className="text-lg md:text-xl text-tertiary font-medium">
            {percentage >= 70 ? 'Você está evoluindo, continue estudando!' : 'Continue praticando para melhorar seu desempenho!'}
          </p>
        </div>
      </section>

      {/* Bento Grid Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-low p-8 rounded-xl flex flex-col items-center justify-center space-y-2">
          <Timer className="text-primary" size={32} />
          <span className="text-2xl font-bold font-manrope">{result.timeSpent}</span>
          <span className="text-xs uppercase tracking-widest text-on-surface-variant font-medium">Tempo Total</span>
        </div>
        <div className="bg-surface-container-low p-8 rounded-xl flex flex-col items-center justify-center space-y-2">
          <TrendingUp className="text-primary" size={32} />
          <span className="text-2xl font-bold font-manrope">+{Math.round(percentage / 10)}%</span>
          <span className="text-xs uppercase tracking-widest text-on-surface-variant font-medium">Desempenho</span>
        </div>
        <div className="bg-surface-container-low p-8 rounded-xl flex flex-col items-center justify-center space-y-2">
          <Award className="text-primary" size={32} />
          <span className="text-2xl font-bold font-manrope">Nível {Math.floor(percentage / 20) + 1}</span>
          <span className="text-xs uppercase tracking-widest text-on-surface-variant font-medium">Rank Atual</span>
        </div>
      </section>

      {/* Review Section */}
      {result.wrongQuestions.length > 0 && (
        <section className="space-y-8">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold font-manrope text-primary">Revisão de Erros</h2>
            <div className="h-[2px] flex-grow bg-surface-container-highest"></div>
          </div>
          <div className="space-y-6">
            {result.wrongQuestions.map((item, idx) => (
              <div key={idx} className="bg-surface-container p-6 md:p-8 rounded-xl space-y-6">
                <div className="space-y-2">
                  <span className="inline-block px-3 py-1 bg-error-container/30 text-error text-[10px] uppercase font-bold tracking-widest rounded-full">
                    Questão {item.question.id.toString().padStart(2, '0')} - Errada
                  </span>
                  <h3 className="text-lg font-semibold text-on-surface leading-relaxed">
                    {item.question.text}
                  </h3>
                </div>
                <div className="grid gap-4">
                  <div className="p-4 rounded-xl bg-surface-container-highest/50 border border-error-container/20">
                    <span className="text-xs text-error font-bold uppercase block mb-1">Sua Resposta:</span>
                    <p className="text-on-surface-variant">
                      {item.question.options.find(o => o.id === item.userAnswerId)?.text}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-primary-container/10 border border-primary/20">
                    <span className="text-xs text-primary font-bold uppercase block mb-1">Resposta Correta:</span>
                    <p className="text-on-primary-container">
                      {item.question.options.find(o => o.id === item.question.correctOptionId)?.text}
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-surface-container-highest">
                  <p className="text-sm leading-relaxed text-tertiary">
                    <strong className="text-on-tertiary-container block mb-1 font-semibold">Racional Clínico:</strong>
                    {item.question.explanation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Action Button */}
      <div className="flex flex-col items-center pt-8">
        <button 
          onClick={onRestart}
          className="violet-gradient text-on-primary-container w-full md:w-auto md:min-w-[320px] py-6 px-12 rounded-xl text-xl font-bold font-manrope shadow-luminary-shadow active:scale-95 transition-all duration-300 flex items-center justify-center gap-3"
        >
          <RotateCcw size={24} />
          Refazer Simulado
        </button>
        <button 
          onClick={onHome}
          className="mt-4 text-primary font-medium hover:underline px-6 py-2"
        >
          Voltar ao Menu Principal
        </button>
      </div>
    </motion.main>
  );
}
