import React from 'react';
import { HERO_IMAGE } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="@container">
      <div className="xs:p-4">
        <div
          className="flex min-h-[580px] flex-col gap-6 bg-cover bg-center bg-no-repeat xs:gap-8 xs:rounded-xl items-center justify-center p-6 relative overflow-hidden group"
          style={{ backgroundImage: `linear-gradient(135deg, rgba(16, 34, 22, 0.75) 0%, rgba(76, 154, 102, 0.5) 50%, rgba(226, 169, 162, 0.3) 100%), url("${HERO_IMAGE}")` }}
        >
          {/* Decorative floating elements */}
          <div className="absolute top-10 left-10 w-32 h-32 bg-sage-300/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-rose-300/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>

          <div className="flex flex-col gap-6 text-center z-10">
            <div className="animate-fade-in-up">
              <h1 className="text-white text-5xl xs:text-7xl font-black leading-relaxed drop-shadow-2xl font-playfair tracking-wide mb-2">
                心を込めて、花を。
              </h1>
              <div className="flex items-center justify-center gap-3 mt-4">
                <div className="h-[2px] w-16 bg-gradient-to-r from-transparent via-white/60 to-transparent"></div>
                <span className="material-symbols-outlined text-white/80 text-2xl animate-float">local_florist</span>
                <div className="h-[2px] w-16 bg-gradient-to-r from-transparent via-white/60 to-transparent"></div>
              </div>
            </div>
            <p className="text-white/95 text-base font-normal max-w-md mx-auto leading-loose xs:text-xl tracking-[0.08em] font-spectral animate-fade-in-up stagger-2">
              人生の大切な節目に寄り添う、<br />デザイナー kazu☆Takamuraによる<br/>オーダーメイド。
            </p>
          </div>
          <button className="z-10 flex min-w-[240px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-16 px-8 bg-gradient-to-r from-white via-cream to-white hover:from-amber-50 hover:via-white hover:to-amber-50 text-sage-800 text-base font-bold transition-all duration-300 active:scale-95 shadow-2xl font-playfair tracking-wide hover-glow animate-fade-in-up stagger-3">
            <span className="truncate">相談会を予約する</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;