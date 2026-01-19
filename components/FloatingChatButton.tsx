import React from 'react';

const FloatingChatButton: React.FC = () => {
  return (
    <button
      className="fixed bottom-32 right-6 size-16 bg-gradient-to-br from-sage-500 to-sage-700 rounded-full shadow-2xl shadow-sage-500/50 flex items-center justify-center text-white z-40 hover:from-sage-600 hover:to-sage-800 hover:scale-110 active:scale-95 transition-all duration-300 border-2 border-sage-300/30 group relative overflow-hidden"
      aria-label="Chat"
    >
      {/* Animated glow effect */}
      <div className="absolute inset-0 bg-white/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity animate-pulse"></div>
      <span className="material-symbols-outlined text-3xl relative z-10 group-hover:scale-110 transition-transform">chat_bubble</span>
      {/* Notification dot */}
      <div className="absolute top-1 right-1 w-3 h-3 bg-rose-400 rounded-full border-2 border-white animate-pulse"></div>
    </button>
  );
};

export default FloatingChatButton;