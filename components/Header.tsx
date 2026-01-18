import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 z-50 w-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-100/50">
      <div className="flex items-center p-4 pb-4 justify-between max-w-screen-xl mx-auto">
        <div className="text-[#0d1b12] dark:text-white flex size-12 shrink-0 items-center justify-start">
          <button className="rounded-full hover:bg-gray-100 dark:hover:bg-white/10 p-2 transition-colors">
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
        </div>
        <h2 className="text-[#0d1b12] dark:text-white text-lg font-bold leading-tight tracking-[0.25em] flex-1 text-center font-mincho uppercase">
          Flower Kazuhiro
        </h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 w-12 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-[#0d1b12] dark:text-white">
            <span className="material-symbols-outlined text-2xl">shopping_bag</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;