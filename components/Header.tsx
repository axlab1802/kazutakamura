import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 z-50 w-full bg-gradient-to-r from-background-light/90 via-sage-50/80 to-background-light/90 dark:bg-gradient-to-r dark:from-background-dark/90 dark:via-sage-900/20 dark:to-background-dark/90 backdrop-blur-lg border-b-2 border-sage-200/30 dark:border-sage-700/30 shadow-lg">
      <div className="flex items-center p-4 pb-4 justify-between max-w-screen-xl mx-auto">
        <div className="text-sage-800 dark:text-white flex size-12 shrink-0 items-center justify-start">
          <button className="rounded-full hover:bg-sage-100 dark:hover:bg-sage-800/30 p-2 transition-all duration-300 hover:scale-110">
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
        </div>
        <h2 className="text-sage-900 dark:text-white text-xl font-black leading-tight tracking-[0.2em] flex-1 text-center font-playfair">
          Flower Kazuhiro
        </h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 w-12 hover:bg-sage-100 dark:hover:bg-sage-800/30 transition-all duration-300 hover:scale-110 text-sage-800 dark:text-white relative">
            <span className="material-symbols-outlined text-2xl">shopping_bag</span>
            <div className="absolute top-1 right-1 w-2 h-2 bg-rose-400 rounded-full animate-pulse"></div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;