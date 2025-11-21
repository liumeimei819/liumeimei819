import React, { useState } from 'react';
import { ArrowRight, Heart, Home, Smile } from 'lucide-react';
import { Button } from '../components/Button';

interface Props {
  onComplete: () => void;
}

const SLIDES = [
  {
    icon: <Home size={80} className="text-brand-pink" />,
    title: "给它一个温暖的家",
    desc: "成千上万的流浪动物正在等待\n一个温暖的拥抱",
    color: "from-brand-pink/20 to-brand-yellow/20"
  },
  {
    icon: <Heart size={80} className="text-brand-blue" />,
    title: "传递爱的力量",
    desc: "每一次领养都是一次重生\n让爱心不断传递",
    color: "from-brand-blue/20 to-brand-green/20"
  },
  {
    icon: <Smile size={80} className="text-brand-yellow" />,
    title: "遇见命中注定",
    desc: "在这里找到你的灵魂伴侣\n开启全新生活",
    color: "from-brand-yellow/20 to-brand-pink/20"
  }
];

export const Onboarding: React.FC<Props> = ({ onComplete }) => {
  const [current, setCurrent] = useState(0);

  const handleNext = () => {
    if (current < SLIDES.length - 1) {
      setCurrent(current + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="h-screen w-full bg-brand-white flex flex-col relative">
      <div className="flex-1 relative overflow-hidden">
        {/* Slide Content */}
        <div 
          className="absolute inset-0 flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {SLIDES.map((slide, index) => (
            <div key={index} className="min-w-full h-full flex flex-col items-center justify-center p-8">
              <div className={`w-full aspect-square rounded-[40px] bg-gradient-to-br ${slide.color} flex items-center justify-center mb-12 animate-float`}>
                {slide.icon}
              </div>
              <h2 className="text-3xl font-bold text-brand-brown mb-4 text-center">{slide.title}</h2>
              <p className="text-brand-gray text-center whitespace-pre-line leading-relaxed text-lg">
                {slide.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="p-8 pb-12 flex flex-col items-center gap-8">
        <div className="flex gap-2">
          {SLIDES.map((_, idx) => (
            <div 
              key={idx}
              className={`h-2 rounded-full transition-all duration-300 ${
                current === idx ? 'w-8 bg-brand-pink' : 'w-2 bg-brand-brown/20'
              }`}
            />
          ))}
        </div>
        
        <div className="w-full flex justify-between items-center">
          <button 
            onClick={onComplete}
            className="text-brand-gray font-medium px-4 py-2"
          >
            跳过
          </button>
          <Button onClick={handleNext} size="lg" className="w-40 group">
            {current === SLIDES.length - 1 ? '立即体验' : '下一步'}
            {current !== SLIDES.length - 1 && <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />}
          </Button>
        </div>
      </div>
    </div>
  );
};
