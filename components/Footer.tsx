import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-sage-50/50 via-rose-50/30 to-cream dark:from-background-dark dark:via-sage-900/20 dark:to-background-dark p-16 pb-32 text-center border-t-2 border-sage-200/50 dark:border-sage-800/30 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-sage-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-rose-200/20 rounded-full blur-3xl"></div>

      <div className="relative z-10">
        <div className="flex justify-center gap-10 mb-12">
          <button className="group relative">
            <div className="absolute inset-0 bg-sage-200/50 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative w-14 h-14 flex items-center justify-center rounded-full bg-white dark:bg-sage-900/50 border-2 border-sage-200/50 dark:border-sage-700/50 text-sage-600 dark:text-sage-400 hover:border-sage-400 dark:hover:border-sage-500 hover:scale-110 transition-all duration-300 shadow-md">
              <span className="material-symbols-outlined text-2xl">camera_alt</span>
            </div>
          </button>
          <button className="group relative">
            <div className="absolute inset-0 bg-rose-200/50 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative w-14 h-14 flex items-center justify-center rounded-full bg-white dark:bg-sage-900/50 border-2 border-sage-200/50 dark:border-sage-700/50 text-rose-500 dark:text-rose-400 hover:border-rose-400 dark:hover:border-rose-500 hover:scale-110 transition-all duration-300 shadow-md">
              <span className="material-symbols-outlined text-2xl">mail</span>
            </div>
          </button>
          <button className="group relative">
            <div className="absolute inset-0 bg-amber-200/50 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative w-14 h-14 flex items-center justify-center rounded-full bg-white dark:bg-sage-900/50 border-2 border-sage-200/50 dark:border-sage-700/50 text-amber-600 dark:text-amber-400 hover:border-amber-400 dark:hover:border-amber-500 hover:scale-110 transition-all duration-300 shadow-md">
              <span className="material-symbols-outlined text-2xl">location_on</span>
            </div>
          </button>
        </div>

        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-[2px] w-20 bg-gradient-to-r from-transparent via-sage-400 to-transparent"></div>
          <span className="material-symbols-outlined text-sage-500 text-2xl animate-float">local_florist</span>
          <div className="h-[2px] w-20 bg-gradient-to-r from-transparent via-sage-400 to-transparent"></div>
        </div>

        <p className="text-2xl text-sage-900 dark:text-white font-black tracking-[0.2em] mb-6 font-playfair">
          Flower Kazuhiro
        </p>
        <p className="text-xs text-sage-600 dark:text-sage-400 tracking-wider font-spectral">
          © 2024 Flower Kazuhiro. Crafted with ❤️ for Elegance.
        </p>
      </div>
    </footer>
  );
};

export default Footer;