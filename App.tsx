import React, { useState } from 'react';
import { Home as HomeIcon, Compass, User as UserIcon } from 'lucide-react';
import { SplashScreen } from './views/SplashScreen';
import { Onboarding } from './views/Onboarding';
import { Home } from './views/Home';
import { Detail } from './views/Detail';
import { Community } from './views/Community';
import { Profile } from './views/Profile';
import { ViewState, Pet } from './types';

export default function App() {
  const [view, setView] = useState<ViewState>('splash');
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  
  // Main Tab State (Only for Home, Community, Profile)
  const [mainTab, setMainTab] = useState<'home' | 'community' | 'profile'>('home');

  const handlePetClick = (pet: Pet) => {
    setSelectedPet(pet);
    setView('detail');
  };

  const handleBackFromDetail = () => {
    setSelectedPet(null);
    setView('home'); // Go back to main flow
  };

  const renderMainView = () => {
    switch (mainTab) {
      case 'home': return <Home onPetClick={handlePetClick} />;
      case 'community': return <Community />;
      case 'profile': return <Profile />;
      default: return <Home onPetClick={handlePetClick} />;
    }
  };

  // Views that take over the full screen
  if (view === 'splash') {
    return <SplashScreen onFinish={() => setView('onboarding')} />;
  }

  if (view === 'onboarding') {
    return <Onboarding onComplete={() => setView('home')} />;
  }

  if (view === 'detail' && selectedPet) {
    return <Detail pet={selectedPet} onBack={handleBackFromDetail} />;
  }

  // Main App Layout with TabBar
  return (
    <div className="relative max-w-md mx-auto bg-white shadow-2xl min-h-screen overflow-hidden">
      {renderMainView()}

      {/* Custom Bottom Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-brand-brown/5 h-20 pb-6 px-6 flex justify-around items-center z-40 max-w-md mx-auto">
        <button 
          onClick={() => setMainTab('home')}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${mainTab === 'home' ? 'text-brand-pink -translate-y-2' : 'text-brand-gray opacity-50'}`}
        >
          <div className={`p-2 rounded-full ${mainTab === 'home' ? 'bg-brand-pink/10' : ''}`}>
            <HomeIcon size={24} fill={mainTab === 'home' ? "currentColor" : "none"} />
          </div>
          <span className="text-[10px] font-bold">首页</span>
        </button>

        <button 
          onClick={() => setMainTab('community')}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${mainTab === 'community' ? 'text-brand-blue -translate-y-2' : 'text-brand-gray opacity-50'}`}
        >
          <div className={`p-2 rounded-full ${mainTab === 'community' ? 'bg-brand-blue/10' : ''}`}>
            <Compass size={24} fill={mainTab === 'community' ? "currentColor" : "none"} />
          </div>
          <span className="text-[10px] font-bold">发现</span>
        </button>

        <button 
          onClick={() => setMainTab('profile')}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${mainTab === 'profile' ? 'text-brand-yellow -translate-y-2' : 'text-brand-gray opacity-50'}`}
        >
          <div className={`p-2 rounded-full ${mainTab === 'profile' ? 'bg-brand-yellow/10' : ''}`}>
            <UserIcon size={24} fill={mainTab === 'profile' ? "currentColor" : "none"} />
          </div>
          <span className="text-[10px] font-bold">我的</span>
        </button>
      </div>
    </div>
  );
}
