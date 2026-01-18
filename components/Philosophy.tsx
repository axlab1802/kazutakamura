import React from 'react';

const Philosophy: React.FC = () => {
  return (
    <section className="px-6 py-16 text-center bg-cream dark:bg-background-dark/50">
      <span className="text-sage font-bold tracking-[0.3em] text-[10px] uppercase block mb-4 font-sans">
        PHILOSOPHY
      </span>
      <h3 className="text-xl font-bold mb-6 leading-relaxed font-mincho text-[#0d1b12] dark:text-white">
        日常に、特別な彩りを。
      </h3>
      <p className="text-sm text-[#4c5a4f] dark:text-gray-400 max-w-sm mx-auto leading-loose font-mincho italic">
        「一輪の花が語る物語。フラワーカズヒロは、旬の息吹を感じる花々を通じて、日々の何気ない瞬間を芸術に変えるお手伝いをいたします。」
      </p>
      <div className="mt-10 flex justify-center gap-4 items-center">
        <div className="h-[1px] w-12 bg-sage/30"></div>
        <span className="material-symbols-outlined text-sage text-sm">local_florist</span>
        <div className="h-[1px] w-12 bg-sage/30"></div>
      </div>
    </section>
  );
};

export default Philosophy;