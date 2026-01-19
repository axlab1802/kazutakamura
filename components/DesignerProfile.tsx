import React from 'react';
import { DESIGNER_INFO } from '../constants';

const DesignerProfile: React.FC = () => {
  return (
    <section id="designer" className="py-20 px-6 bg-white dark:bg-background-dark overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-sage/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-rose/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-screen-lg mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-sage-600 dark:text-sage-400 font-bold tracking-[0.3em] text-xs uppercase block mb-4 font-spectral animate-fade-in">
            DESIGNER
          </span>
          <h2 className="text-4xl xs:text-5xl font-black font-playfair text-sage-900 dark:text-white animate-fade-in-up stagger-1">
            Meet the Artist
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-[2px] w-16 bg-gradient-to-r from-transparent via-rose-400 to-transparent"></div>
            <span className="material-symbols-outlined text-rose-400 text-xl">brush</span>
            <div className="h-[2px] w-16 bg-gradient-to-r from-transparent via-rose-400 to-transparent"></div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
          {/* Image Section */}
          <div className="relative group shrink-0">
            <div className="absolute inset-0 bg-sage/20 rounded-[2rem] rotate-6 transition-transform duration-500 group-hover:rotate-12"></div>
            <div className="relative w-64 h-80 md:w-80 md:h-96 overflow-hidden rounded-[2rem] shadow-xl">
              <img
                src={DESIGNER_INFO.image}
                alt={DESIGNER_INFO.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            {/* Qualification Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg border border-sage/10 max-w-[180px]">
              <p className="text-[10px] text-sage font-bold uppercase tracking-widest mb-1">Qualification</p>
              <p className="text-sm font-bold text-[#0d1b12] dark:text-white font-mincho">
                {DESIGNER_INFO.qualification}
              </p>
            </div>
          </div>

          {/* Text Section */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-5xl xs:text-6xl font-black font-playfair text-sage-900 dark:text-white mb-3 leading-tight tracking-tight">
              {DESIGNER_INFO.name}
            </h3>
            <p className="text-base text-rose-500 dark:text-rose-400 font-bold tracking-[0.15em] uppercase mb-8 font-spectral">
              {DESIGNER_INFO.role}
            </p>

            <p className="text-sage-700 dark:text-gray-300 leading-loose font-spectral mb-10 text-base md:text-lg">
              {DESIGNER_INFO.description}
            </p>

            <div className="bg-gradient-to-br from-sage-50/50 via-rose-50/30 to-amber-50/40 dark:from-white/5 dark:via-sage-900/20 dark:to-rose-900/10 rounded-2xl p-8 border-2 border-sage-100/50 dark:border-sage-800/30 hover-lift">
              <p className="text-sm text-sage-600 dark:text-sage-400 font-bold uppercase tracking-[0.2em] mb-6 font-spectral flex items-center gap-2 justify-center md:justify-start">
                <span className="material-symbols-outlined text-lg">psychology</span>
                Hobby & Inspiration
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                {DESIGNER_INFO.hobbies.map((hobby, index) => (
                  <span
                    key={index}
                    className="flex items-center gap-3 px-6 py-3 bg-white dark:bg-gray-800 rounded-full text-sm font-bold text-sage-800 dark:text-white shadow-md border-2 border-sage-200/50 dark:border-gray-700 hover:border-sage-400 dark:hover:border-sage-600 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-default font-spectral"
                  >
                    <span className="material-symbols-outlined text-xl text-sage-500 dark:text-sage-400">
                      {hobby === '天体観測' ? 'star' : hobby === 'ドラム' ? 'music_note' : hobby === 'カートレース' ? 'sports_motorsports' : 'favorite'}
                    </span>
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignerProfile;