import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import SeasonalRecommend from './components/SeasonalRecommend';
import DesignerProfile from './components/DesignerProfile';
import ServiceSection from './components/ServiceSection';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';
import FloatingChatButton from './components/FloatingChatButton';

const App: React.FC = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark">
      <Header />
      
      <main className="pt-16 flex-1 w-full max-w-screen-xl mx-auto">
        <Hero />
        <Philosophy />
        <DesignerProfile />
        <SeasonalRecommend />
        <ServiceSection />
        <Footer />
      </main>

      <FloatingChatButton />
      <BottomNav />
    </div>
  );
};

export default App;