import React from 'react';

const Philosophy: React.FC = () => {
  return (
    <section className="px-6 py-20 text-center relative overflow-hidden bg-gradient-to-br from-cream via-sage-50 to-rose-50 dark:bg-gradient-to-br dark:from-background-dark/50 dark:via-sage-900/30 dark:to-background-dark">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-sage-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-rose-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="relative z-10">
        <span className="text-sage-600 dark:text-sage-400 font-bold tracking-[0.3em] text-xs uppercase block mb-6 font-spectral animate-fade-in">
          PHILOSOPHY
        </span>
        <h3 className="text-3xl xs:text-4xl font-bold mb-8 leading-relaxed font-playfair text-sage-900 dark:text-white animate-fade-in-up stagger-1">
          日常に、特別な彩りを。
        </h3>
        <p className="text-base xs:text-lg text-sage-700 dark:text-gray-300 max-w-2xl mx-auto leading-loose font-spectral italic animate-fade-in-up stagger-2 px-4">
          「一輪の花が語る物語。フラワーカズヒロは、旬の息吹を感じる花々を通じて、<br className="hidden sm:block" />日々の何気ない瞬間を芸術に変えるお手伝いをいたします。」
        </p>
        <div className="mt-12 flex justify-center gap-6 items-center animate-fade-in stagger-3">
          <div className="h-[2px] w-20 bg-gradient-to-r from-transparent via-sage-400 to-transparent"></div>
          <span className="material-symbols-outlined text-sage-500 text-2xl animate-float">local_florist</span>
          <div className="h-[2px] w-20 bg-gradient-to-r from-transparent via-sage-400 to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;