import { motion } from 'motion/react';
import { Calendar, Clock, CheckCircle2, ChevronRight } from 'lucide-react';

interface HistoryItem {
  id: string;
  date: string;
  score: string;
  time: string;
  topic: string;
}

const MOCK_HISTORY: HistoryItem[] = [
  { id: '1', date: '07 Abr, 2026', score: '8/10', time: '14:20', topic: 'Sinais Vitais' },
  { id: '2', date: '05 Abr, 2026', score: '7/10', time: '12:45', topic: 'Simulado Geral' },
  { id: '3', date: '02 Abr, 2026', score: '9/10', time: '10:15', topic: 'Administração de Medicamentos' },
  { id: '4', date: '28 Mar, 2026', score: '6/10', time: '18:30', topic: 'Ética Profissional' },
];

export default function HistoryScreen({ key }: { key?: string }) {
  return (
    <motion.main 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 w-full max-w-2xl mx-auto px-6 pt-8 pb-32"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-black font-manrope text-on-surface tracking-tight">Histórico</h1>
        <p className="text-on-surface-variant mt-2">Acompanhe seu progresso ao longo do tempo.</p>
      </div>

      <div className="space-y-4">
        {MOCK_HISTORY.map((item) => (
          <button 
            key={item.id}
            className="w-full bg-surface-container-low p-5 rounded-xl border border-primary/5 hover:bg-surface-container-high transition-all text-left flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary-container/20 flex items-center justify-center text-primary">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h3 className="font-bold text-on-surface">{item.topic}</h3>
                <div className="flex items-center gap-3 mt-1 text-xs text-on-surface-variant">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} /> {item.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {item.time}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="block text-lg font-black text-primary font-manrope">{item.score}</span>
                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Acertos</span>
              </div>
              <ChevronRight size={20} className="text-surface-container-highest group-hover:text-primary transition-colors" />
            </div>
          </button>
        ))}
      </div>
    </motion.main>
  );
}
