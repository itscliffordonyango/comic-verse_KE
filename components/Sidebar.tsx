import React from 'react';
import { Home, Library, Heart, Settings, LogOut, Zap, BookOpen, Layers } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, currentView, onNavigate }) => {
  const menuItems: { icon: any; label: string; view: ViewState }[] = [
    { icon: Home, label: 'Dashboard', view: 'dashboard' },
    { icon: BookOpen, label: 'My Comics', view: 'library' },
    { icon: Heart, label: 'Favorites', view: 'favorites' },
    { icon: Layers, label: 'Collections', view: 'collections' },
    { icon: Settings, label: 'Settings', view: 'settings' },
  ];

  const handleNav = (view: ViewState) => {
    onNavigate(view);
    if (window.innerWidth < 1024) {
        onClose();
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed top-0 left-0 z-50 h-full w-64 bg-white dark:bg-gray-800 border-r-2 border-black dark:border-gray-700
          transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:h-screen lg:shrink-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col
        `}
      >
        {/* Logo Area */}
        <div className="h-16 flex items-center px-6 border-b-2 border-black dark:border-gray-700 bg-yellow-400 shrink-0">
          <Zap className="w-8 h-8 mr-2 text-black fill-white" />
          <span className="font-['Bangers'] text-2xl tracking-wide pt-1 text-black">ComicVerse</span>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2 flex-grow overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = currentView === item.view;
            return (
              <button
                key={item.label}
                onClick={() => handleNav(item.view)}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 font-bold border-2 
                  transition-all duration-200
                  ${isActive 
                    ? 'bg-blue-600 text-white border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] translate-x-1 dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]' 
                    : 'bg-transparent text-gray-700 dark:text-gray-300 border-transparent hover:bg-blue-50 dark:hover:bg-gray-700 hover:border-black dark:hover:border-gray-500 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.2)]'
                  }
                `}
              >
                <item.icon size={20} className={isActive ? 'stroke-[2.5px]' : 'stroke-2'} />
                <span className="uppercase tracking-wider text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t-2 border-black dark:border-gray-700 bg-gray-50 dark:bg-gray-900 shrink-0">
          <a 
            href="/logout"
            className="w-full flex items-center justify-center space-x-2 bg-red-500 text-white font-bold py-2 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
          >
            <LogOut size={18} />
            <span>LOGOUT</span>
          </a>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
