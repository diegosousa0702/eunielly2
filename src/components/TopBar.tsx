import { Menu } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="w-full sticky top-0 z-50 bg-surface-container-low/80 backdrop-blur-md transition-colors duration-300 shadow-none">
      <div className="flex items-center justify-between px-6 py-4 w-full">
        <div className="flex items-center gap-4">
          <button className="text-primary-container hover:bg-surface-container-highest/50 transition-all p-2 rounded-xl active:scale-95 duration-200">
            <Menu size={24} />
          </button>
          <span className="text-2xl font-black text-primary tracking-tighter font-manrope">Eunielly</span>
        </div>
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-highest border-2 border-primary/20">
            <img 
              alt="Student Profile" 
              className="w-full h-full object-cover" 
              src="https://picsum.photos/seed/nurse/200/200"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
