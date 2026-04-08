import { motion } from 'motion/react';
import { Settings, Bell, Shield, LogOut, Award, Star, Target } from 'lucide-react';

export default function ProfileScreen({ key }: { key?: string }) {
  return (
    <motion.main 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 w-full max-w-2xl mx-auto px-6 pt-8 pb-32"
    >
      {/* Profile Header */}
      <div className="flex flex-col items-center text-center mb-10">
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary/20 p-1">
            <img 
              src="https://picsum.photos/seed/nurse/200/200" 
              alt="Profile" 
              className="w-full h-full rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 bg-primary text-on-primary-fixed p-1.5 rounded-full shadow-lg">
            <Award size={16} />
          </div>
        </div>
        <h1 className="text-2xl font-black font-manrope text-on-surface mt-4">Diego Sousa</h1>
        <p className="text-on-surface-variant text-sm">Estudante de Enfermagem • Nível 4</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        <div className="bg-surface-container-low p-4 rounded-xl text-center">
          <Star className="text-primary mx-auto mb-1" size={20} />
          <span className="block text-lg font-bold text-on-surface">1.2k</span>
          <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">XP</span>
        </div>
        <div className="bg-surface-container-low p-4 rounded-xl text-center">
          <Target className="text-primary mx-auto mb-1" size={20} />
          <span className="block text-lg font-bold text-on-surface">85%</span>
          <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Precisão</span>
        </div>
        <div className="bg-surface-container-low p-4 rounded-xl text-center">
          <Award className="text-primary mx-auto mb-1" size={20} />
          <span className="block text-lg font-bold text-on-surface">12</span>
          <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Conquistas</span>
        </div>
      </div>

      {/* Settings List */}
      <div className="space-y-2">
        <h2 className="text-xs uppercase tracking-[0.2em] text-on-surface-variant font-bold mb-4 px-2">Configurações</h2>
        
        <button className="w-full flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-primary/5 hover:bg-surface-container-high transition-all">
          <div className="flex items-center gap-4">
            <Settings size={20} className="text-on-surface-variant" />
            <span className="font-medium text-on-surface">Dados da Conta</span>
          </div>
          <ChevronRight size={18} className="text-surface-container-highest" />
        </button>

        <button className="w-full flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-primary/5 hover:bg-surface-container-high transition-all">
          <div className="flex items-center gap-4">
            <Bell size={20} className="text-on-surface-variant" />
            <span className="font-medium text-on-surface">Notificações</span>
          </div>
          <ChevronRight size={18} className="text-surface-container-highest" />
        </button>

        <button className="w-full flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-primary/5 hover:bg-surface-container-high transition-all">
          <div className="flex items-center gap-4">
            <Shield size={20} className="text-on-surface-variant" />
            <span className="font-medium text-on-surface">Privacidade e Segurança</span>
          </div>
          <ChevronRight size={18} className="text-surface-container-highest" />
        </button>

        <button className="w-full flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-primary/5 hover:bg-error/10 transition-all mt-6">
          <div className="flex items-center gap-4">
            <LogOut size={20} className="text-error" />
            <span className="font-medium text-error">Sair da Conta</span>
          </div>
        </button>
      </div>
    </motion.main>
  );
}

function ChevronRight({ size, className }: { size: number; className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
