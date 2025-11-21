import React, { useEffect, useState } from 'react';
import { PawPrint } from 'lucide-react';

interface Props {
  onFinish: () => void;
}

export const SplashScreen: React.FC<Props> = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onFinish, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <div className="h-screen w-full bg-brand-white flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-brand-pink/10 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl" />

      <div className="z-10 flex flex-col items-center animate-float">
        <div className="w-24 h-24 bg-brand-pink rounded-3xl flex items-center justify-center shadow-xl transform rotate-12 mb-6">
          <PawPrint size={48} className="text-white" />
        </div>
        <h1 className="text-4xl font-bold text-brand-brown mb-2 tracking-wider">WanderHome</h1>
        <p className="text-brand-pink text-lg font-medium">让爱不再流浪</p>
      </div>

      <div className="absolute bottom-12 w-48">
        <div className="h-2 bg-brand-brown/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-brand-yellow rounded-full transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
