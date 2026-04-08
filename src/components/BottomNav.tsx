import { ClipboardList, History, Library, User } from 'lucide-react';
import { Screen } from '../types';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export default function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  const navItems = [
    { id: 'exam' as Screen, label: 'Simulado', icon: ClipboardList },
    { id: 'history' as Screen, label: 'Histórico', icon: History },
    { id: 'library' as Screen, label: 'Biblioteca', icon: Library },
    { id: 'profile' as Screen, label: 'Perfil', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 pb-safe glass-panel rounded-t-[24px] border-t border-primary-container/15 shadow-luminary-shadow">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentScreen === item.id || (currentScreen === 'home' && item.id === 'exam');
        
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center justify-center px-4 py-1 rounded-xl active:scale-90 transition-all ${
              isActive 
                ? 'text-primary bg-primary-container/20' 
                : 'text-surface-container-highest hover:text-primary'
            }`}
          >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="font-public-sans text-[10px] font-medium uppercase tracking-widest mt-1">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
