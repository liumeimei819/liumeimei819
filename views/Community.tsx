import React, { useState } from 'react';
import { MessageCircle, Heart, Share2, Plus, MapPin } from 'lucide-react';
import { MOCK_POSTS } from '../constants';

export const Community: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'recommend' | 'local'>('recommend');

  return (
    <div className="pb-24 bg-brand-white min-h-screen">
      {/* Header Tabs */}
      <div className="sticky top-0 z-20 bg-brand-white/90 backdrop-blur-md pt-12 pb-2 px-4 border-b border-brand-brown/5">
        <div className="flex justify-center gap-8 relative">
          <button 
            onClick={() => setActiveTab('recommend')}
            className={`text-lg font-bold transition-colors ${activeTab === 'recommend' ? 'text-brand-brown scale-110' : 'text-brand-gray'}`}
          >
            推荐
          </button>
          <button 
            onClick={() => setActiveTab('local')}
            className={`text-lg font-bold transition-colors ${activeTab === 'local' ? 'text-brand-brown scale-110' : 'text-brand-gray'}`}
          >
            同城
          </button>
          
          {/* Indicator */}
          <div 
            className={`absolute bottom-[-8px] w-6 h-1 bg-brand-pink rounded-full transition-all duration-300 ${
              activeTab === 'recommend' ? 'left-[calc(50%-4rem)]' : 'left-[calc(50%+2.5rem)]'
            }`} 
          />
        </div>
      </div>

      {/* Feed */}
      <div className="p-4 space-y-6">
        {MOCK_POSTS.map((post) => (
          <div key={post.id} className="bg-white rounded-3xl p-5 shadow-sm border border-brand-brown/5">
            {/* Post Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <img src={post.user.avatar} alt={post.user.name} className="w-10 h-10 rounded-full border border-brand-brown/10" />
                <div>
                  <div className="font-bold text-brand-brown text-sm flex items-center gap-1">
                    {post.user.name}
                    {post.user.verified && <span className="text-brand-blue text-[10px]">✓</span>}
                  </div>
                  <div className="text-xs text-brand-gray">{post.time}</div>
                </div>
              </div>
              <button className="text-brand-gray hover:bg-brand-gray/10 p-1 rounded-full">•••</button>
            </div>

            {/* Content */}
            <p className="text-brand-brown mb-3 leading-relaxed text-sm">
              {post.content}
            </p>

            {/* Images */}
            {post.images.length > 0 && (
              <div className="flex gap-2 overflow-x-auto no-scrollbar mb-3 rounded-xl">
                {post.images.map((img, idx) => (
                  <img key={idx} src={img} alt="post" className="h-48 w-auto rounded-xl object-cover" />
                ))}
              </div>
            )}

            {/* Location Tag */}
            <div className="inline-flex items-center gap-1 bg-brand-blue/5 text-brand-blue text-xs px-2 py-1 rounded-full mb-4">
              <MapPin size={10} />
              {post.location}
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center border-t border-brand-brown/5 pt-3">
              <button className="flex items-center gap-1 text-brand-gray hover:text-brand-pink transition-colors group">
                <Heart size={20} className="group-hover:scale-110 transition-transform" />
                <span className="text-xs">{post.likes}</span>
              </button>
              <button className="flex items-center gap-1 text-brand-gray hover:text-brand-blue transition-colors group">
                <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
                <span className="text-xs">{post.comments}</span>
              </button>
              <button className="flex items-center gap-1 text-brand-gray hover:text-brand-yellow transition-colors group">
                <Share2 size={20} className="group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* FAB */}
      <button className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-brand-pink to-brand-yellow rounded-full shadow-lg shadow-brand-pink/30 flex items-center justify-center text-white hover:scale-110 transition-transform active:scale-95 z-20">
        <Plus size={28} />
      </button>
    </div>
  );
};
