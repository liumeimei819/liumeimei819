import React from 'react';
import { MapPin, Search, Bell, Heart } from 'lucide-react';
import { MOCK_PETS, CATEGORIES } from '../constants';
import { Pet } from '../types';

interface Props {
  onPetClick: (pet: Pet) => void;
}

export const Home: React.FC<Props> = ({ onPetClick }) => {
  return (
    <div className="pb-24 bg-brand-white min-h-screen">
      {/* Top Nav */}
      <div className="sticky top-0 z-20 bg-brand-white/80 backdrop-blur-md px-4 py-3 flex flex-col gap-3 border-b border-brand-brown/5">
        <div className="flex justify-between items-center">
          <div className="flex items-center text-brand-brown font-bold">
            <MapPin size={18} className="text-brand-pink mr-1" />
            <span>北京市 · 朝阳区</span>
          </div>
          <div className="relative">
            <Bell size={24} className="text-brand-brown" />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-brand-white"></span>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray" size={18} />
          <input 
            type="text" 
            placeholder="搜索品种、救助站..." 
            className="w-full h-10 bg-white pl-10 pr-4 rounded-full border border-brand-brown/5 focus:outline-none focus:border-brand-pink/50 text-sm"
          />
        </div>
      </div>

      {/* Banner */}
      <div className="p-4">
        <div className="w-full h-40 rounded-2xl bg-gradient-to-r from-brand-pink to-brand-yellow relative overflow-hidden shadow-lg group cursor-pointer">
          <img src="https://picsum.photos/800/400?random=100" alt="Banner" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 p-6 flex flex-col justify-center text-white">
            <h3 className="text-2xl font-bold mb-2 drop-shadow-md">领养代替购买</h3>
            <p className="opacity-90 font-medium">给流浪的它一个温暖的家 ❤️</p>
          </div>
        </div>
      </div>

      {/* Categories (King Kong Area) */}
      <div className="flex overflow-x-auto no-scrollbar px-4 gap-6 pb-4">
        {CATEGORIES.map((cat) => (
          <div key={cat.id} className="flex flex-col items-center min-w-[64px] space-y-2 group cursor-pointer">
            <div className="w-14 h-14 rounded-full bg-white shadow-sm flex items-center justify-center text-2xl border border-brand-brown/5 group-hover:-translate-y-1 transition-transform duration-300">
              {cat.icon}
            </div>
            <span className="text-xs font-medium text-brand-brown">{cat.name}</span>
          </div>
        ))}
      </div>

      {/* Recommendation List */}
      <div className="px-4 mt-2">
        <h3 className="text-lg font-bold text-brand-brown mb-4">缘分推荐 ✨</h3>
        <div className="grid grid-cols-2 gap-4">
          {MOCK_PETS.map((pet) => (
            <div 
              key={pet.id} 
              onClick={() => onPetClick(pet)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer group"
            >
              <div className="relative h-40 overflow-hidden">
                <img src={pet.image} alt={pet.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <button className="absolute top-2 right-2 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-brand-gray hover:text-brand-pink transition-colors">
                  <Heart size={16} />
                </button>
              </div>
              <div className="p-3">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-brand-brown truncate">{pet.name}</h4>
                  <span className="text-xs text-brand-pink bg-brand-pink/10 px-1.5 py-0.5 rounded">{pet.gender === 'male' ? '♂' : '♀'}</span>
                </div>
                <p className="text-xs text-brand-gray mb-2">{pet.breed} · {pet.age}</p>
                <div className="flex flex-wrap gap-1 mb-2">
                  {pet.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="text-[10px] text-brand-blue border border-brand-blue/30 px-1.5 py-0.5 rounded-md">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center text-[10px] text-brand-gray">
                  <MapPin size={10} className="mr-1" />
                  {pet.distance}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
