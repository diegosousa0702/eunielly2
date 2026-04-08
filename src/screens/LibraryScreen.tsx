import { motion } from 'motion/react';
import { BookOpen, FileText, Zap, Search, ChevronRight } from 'lucide-react';

interface LibraryCategory {
  title: string;
  items: {
    id: string;
    title: string;
    description: string;
    type: 'summary' | 'flashcard' | 'article';
  }[];
}

const CATEGORIES: LibraryCategory[] = [
  {
    title: 'Resumos em Destaque',
    items: [
      { id: '1', title: 'Sinais Vitais', description: 'Guia rápido sobre valores de referência e técnicas.', type: 'summary' },
      { id: '2', title: 'Cálculo de Medicação', description: 'Fórmulas essenciais para gotejamento e diluição.', type: 'summary' },
    ]
  },
  {
    title: 'Flashcards',
    items: [
      { id: '3', title: 'Terminologia Técnica', description: '50 termos fundamentais para o dia a dia.', type: 'flashcard' },
      { id: '4', title: 'Anatomia Humana', description: 'Sistemas cardiovascular e respiratório.', type: 'flashcard' },
    ]
  }
];

export default function LibraryScreen({ key }: { key?: string }) {
  return (
    <motion.main 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 w-full max-w-2xl mx-auto px-6 pt-8 pb-32"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-black font-manrope text-on-surface tracking-tight">Biblioteca</h1>
        <p className="text-on-surface-variant mt-2">Materiais de estudo fundamentados para sua aprovação.</p>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
        <input 
          type="text" 
          placeholder="Buscar resumos, temas ou flashcards..."
          className="w-full bg-surface-container-low border border-primary/10 rounded-xl py-4 pl-12 pr-4 text-on-surface focus:outline-none focus:border-primary transition-colors"
        />
      </div>

      <div className="space-y-10">
        {CATEGORIES.map((category, idx) => (
          <div key={idx} className="space-y-4">
            <h2 className="text-xl font-bold font-manrope text-primary flex items-center gap-2">
              {category.title === 'Flashcards' ? <Zap size={20} /> : <BookOpen size={20} />}
              {category.title}
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {category.items.map((item) => (
                <button 
                  key={item.id}
                  className="bg-surface-container-low p-5 rounded-xl border border-primary/5 hover:bg-surface-container-high transition-all text-left flex items-center justify-between group"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      item.type === 'summary' ? 'bg-primary-container/20 text-primary' : 'bg-tertiary/20 text-tertiary'
                    }`}>
                      {item.type === 'summary' ? <FileText size={20} /> : <Zap size={20} />}
                    </div>
                    <div>
                      <h3 className="font-bold text-on-surface">{item.title}</h3>
                      <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-surface-container-highest group-hover:text-primary transition-colors" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.main>
  );
}
