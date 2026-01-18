import React, { useState } from 'react';
import { NAV_ITEMS } from '../constants';

const BottomNav: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-background-dark/90 backdrop-blur-xl border-t border-gray-100 dark:border-gray-800 px-4 py-3 pb-8 flex justify-between items-center z-50 shadow-lg-reverse">
      {NAV_ITEMS.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button 
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-1 flex-1 transition-colors duration-200 ${
              isActive ? 'text-sage' : 'text-gray-400 hover:text-sage/60'
            }`}
          >
            <span className={`material-symbols-outlined text-2xl ${isActive ? 'filled' : ''}`}>
              {item.icon}
            </span>
            <span className={`text-[9px] font-mincho ${isActive ? 'font-bold' : 'font-medium'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;