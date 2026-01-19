import React, { useState } from 'react';
import { NAV_ITEMS } from '../constants';

const BottomNav: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-white via-sage-50/50 to-white/95 dark:from-background-dark dark:via-sage-900/20 dark:to-background-dark/95 backdrop-blur-2xl border-t-2 border-sage-200/50 dark:border-sage-800/30 px-6 py-4 pb-8 flex justify-between items-center z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
      {NAV_ITEMS.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`relative flex flex-col items-center gap-2 flex-1 transition-all duration-300 group ${
              isActive ? 'text-sage-600 dark:text-sage-400' : 'text-gray-400 hover:text-sage-500 dark:hover:text-sage-500'
            }`}
          >
            {/* Active indicator background */}
            {isActive && (
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-12 h-12 bg-sage-100/50 dark:bg-sage-800/30 rounded-full blur-sm"></div>
            )}
            <span className={`material-symbols-outlined text-2xl relative z-10 transition-all duration-300 ${isActive ? 'filled scale-110' : 'group-hover:scale-105'}`}>
              {item.icon}
            </span>
            <span className={`text-[10px] font-spectral relative z-10 ${isActive ? 'font-bold tracking-wide' : 'font-medium'}`}>
              {item.label}
            </span>
            {/* Bottom indicator line */}
            {isActive && (
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-transparent via-sage-500 to-transparent rounded-full"></div>
            )}
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;