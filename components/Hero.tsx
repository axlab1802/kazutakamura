import React from 'react';
import { HERO_IMAGE } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="@container">
      <div className="xs:p-4">
        <div 
          className="flex min-h-[520px] flex-col gap-6 bg-cover bg-center bg-no-repeat xs:gap-8 xs:rounded-xl items-center justify-center p-6 relative overflow-hidden group"
          style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.5) 100%), url("${HERO_IMAGE}")` }}
        >
          {/* Subtle parallax or zoom effect on hover could go here via CSS, but we keep it static as per image instructions */}
          
          <div className="flex flex-col gap-4 text-center z-10 animate-fade-in-up">
            <h1 className="text-white text-4xl font-black leading-relaxed xs:text-6xl drop-shadow-lg font-mincho tracking-wider">
              心を込めて、花を。
            </h1>
            <p className="text-white/95 text-sm font-medium max-w-xs mx-auto leading-loose xs:text-lg tracking-[0.1em] font-sans">
              人生の大切な節目に寄り添う、<br />デザイナー kazu☆Takamuraによる<br/>オーダーメイド。
            </p>
          </div>
          <button className="z-10 flex min-w-[220px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-6 bg-white hover:bg-white/90 text-[#0d1b12] text-sm font-bold transition-all active:scale-95 shadow-xl font-mincho">
            <span className="truncate">相談会を予約する</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;