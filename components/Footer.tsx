import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-sage/5 dark:bg-background-dark p-12 pb-32 text-center border-t border-sage/10 dark:border-white/5">
      <div className="flex justify-center gap-8 mb-10 text-sage/60">
        <button className="hover:text-sage transition-colors">
          <span className="material-symbols-outlined text-xl">camera_alt</span>
        </button>
        <button className="hover:text-sage transition-colors">
          <span className="material-symbols-outlined text-xl">mail</span>
        </button>
        <button className="hover:text-sage transition-colors">
          <span className="material-symbols-outlined text-xl">location_on</span>
        </button>
      </div>
      <p className="text-[11px] text-sage font-bold tracking-[0.4em] uppercase mb-4 font-mincho">
        フラワーカズヒロ
      </p>
      <p className="text-[9px] text-gray-400 tracking-wider font-sans">
        © 2024 Flower Kazuhiro. Crafted for Elegance.
      </p>
    </footer>
  );
};

export default Footer;