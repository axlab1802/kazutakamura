import React from 'react';
import { DESIGNER_INFO } from '../constants';

const DesignerProfile: React.FC = () => {
  return (
    <section id="designer" className="py-20 px-6 bg-white dark:bg-background-dark overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-sage/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-rose/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-screen-lg mx-auto relative z-10">
        <div className="text-center mb-12">
          <span className="text-sage font-bold tracking-[0.3em] text-[10px] uppercase block mb-3 font-sans">
            DESIGNER
          </span>
          <h2 className="text-3xl font-bold font-mincho text-[#0d1b12] dark:text-white">
            Meet the Artist
          </h2>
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
            <h3 className="text-4xl font-bold font-mincho text-[#0d1b12] dark:text-white mb-2 leading-tight">
              {DESIGNER_INFO.name}
            </h3>
            <p className="text-sm text-sage font-medium tracking-widest uppercase mb-6">
              {DESIGNER_INFO.role}
            </p>
            
            <p className="text-[#4c5a4f] dark:text-gray-300 leading-loose font-mincho mb-8 text-sm md:text-base">
              {DESIGNER_INFO.description}
            </p>

            <div className="bg-sage/5 dark:bg-white/5 rounded-2xl p-6">
              <p className="text-xs text-sage font-bold uppercase tracking-widest mb-4 border-b border-sage/10 pb-2 inline-block">
                Hobby & Inspiration
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                {DESIGNER_INFO.hobbies.map((hobby, index) => (
                  <span 
                    key={index}
                    className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-full text-xs font-bold text-[#0d1b12] dark:text-white shadow-sm border border-gray-100 dark:border-gray-700 hover:border-sage/50 transition-colors cursor-default"
                  >
                    <span className="material-symbols-outlined text-base text-sage">
                      {hobby === '天体観測' ? 'star' : hobby === 'ドラム' ? 'music_note' : 'favorite'}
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