import React from 'react';

const FloatingChatButton: React.FC = () => {
  return (
    <button 
      className="fixed bottom-32 right-6 size-14 bg-sage rounded-full shadow-lg shadow-sage/40 flex items-center justify-center text-white z-40 hover:bg-sage/90 hover:scale-105 active:scale-95 transition-all duration-300"
      aria-label="Chat"
    >
      <span className="material-symbols-outlined text-2xl">chat_bubble</span>
    </button>
  );
};

export default FloatingChatButton;