import { ClipboardList, TrendingUp, BookOpen } from 'lucide-react';
import ProgressOrb from '../components/ProgressOrb';
import { motion } from 'motion/react';

interface HomeScreenProps {
  onStartExam: () => void;
  key?: string;
}

export default function HomeScreen({ onStartExam }: HomeScreenProps) {
  return (
    <motion.main 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-6 pb-24 relative overflow-hidden"
    >
      {/* Abstract Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-container/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-tertiary/10 rounded-full blur-[120px]"></div>
      
      <div className="max-w-4xl w-full flex flex-col items-center text-center space-y-12 relative z-10">
        {/* Hero Branding Section */}
        <div className="space-y-4">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-surface-container-high border border-primary/10 mb-6">
            <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase">Plataforma Acadêmica</span>
          </div>
          <h1 className="text-7xl md:text-8xl font-extrabold text-on-surface tracking-tighter leading-none font-manrope">
            Eunielly
          </h1>
          <p className="text-xl md:text-2xl text-on-surface-variant font-light tracking-wide max-w-2xl mx-auto">
            Simulador de Provas de Enfermagem
          </p>
        </div>

        {/* Signature Eunielly Progress Orb */}
        <ProgressOrb percentage={75} label="75%" subLabel="Meta Diária" size="lg" />

        {/* Primary Action */}
        <div className="w-full max-w-sm">
          <button 
            onClick={onStartExam}
            className="violet-gradient w-full py-6 rounded-xl text-on-primary-container font-bold text-xl shadow-luminary-shadow active:scale-95 transition-all duration-200"
          >
            Iniciar Simulado
          </button>
          <p className="mt-6 text-sm text-tertiary font-medium tracking-normal opacity-80">
            Prepare-se com as questões mais recentes do COFEN/COREN
          </p>
        </div>

        {/* Bento Grid Stats / Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-16 text-left">
          <div className="bg-surface-container-low p-8 rounded-xl border-l-4 border-primary">
            <div className="text-primary mb-4">
              <ClipboardList size={32} />
            </div>
            <h3 className="text-lg font-bold text-on-surface mb-2">Questões Reais</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">Banco de dados atualizado com exames de concursos e residências.</p>
          </div>
          <div className="bg-surface-container-low p-8 rounded-xl border-l-4 border-tertiary">
            <div className="text-tertiary mb-4">
              <TrendingUp size={32} />
            </div>
            <h3 className="text-lg font-bold text-on-surface mb-2">Desempenho</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">Análise detalhada por área de conhecimento e tempo de resposta.</p>
          </div>
          <div className="bg-surface-container-low p-8 rounded-xl border-l-4 border-primary-container">
            <div className="text-primary-container mb-4">
              <BookOpen size={32} />
            </div>
            <h3 className="text-lg font-bold text-on-surface mb-2">Resumos</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">Flashcards e explicações fundamentadas para cada alternativa.</p>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
