import React from 'react';
import { Settings, Edit2, Award, ChevronRight, Clock, Heart, FileText, Grid } from 'lucide-react';
import { CURRENT_USER } from '../constants';

export const Profile: React.FC = () => {
  return (
    <div className="pb-24 bg-brand-white min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-brand-pink/10 to-brand-white pt-12 pb-6 px-6">
        <div className="flex justify-end mb-4">
          <Settings className="text-brand-brown opacity-60" size={24} />
        </div>
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <img src={CURRENT_USER.avatar} alt="avatar" className="w-20 h-20 rounded-full border-4 border-white shadow-md" />
            <div className="absolute bottom-0 right-0 bg-brand-yellow text-white text-xs px-2 py-0.5 rounded-full border-2 border-white">Lv.5</div>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-brand-brown flex items-center gap-2">
              {CURRENT_USER.name}
              <Edit2 size={16} className="text-brand-gray opacity-50" />
            </h2>
            <p className="text-sm text-brand-gray mt-1">{CURRENT_USER.bio}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex justify-between bg-white rounded-2xl p-4 shadow-sm border border-brand-brown/5">
          <div className="text-center flex-1 border-r border-gray-100">
            <div className="font-bold text-lg text-brand-brown">{CURRENT_USER.stats.likes}</div>
            <div className="text-xs text-brand-gray">获赞</div>
          </div>
          <div className="text-center flex-1 border-r border-gray-100">
            <div className="font-bold text-lg text-brand-brown">{CURRENT_USER.stats.following}</div>
            <div className="text-xs text-brand-gray">关注</div>
          </div>
          <div className="text-center flex-1 border-r border-gray-100">
            <div className="font-bold text-lg text-brand-brown">{CURRENT_USER.stats.followers}</div>
            <div className="text-xs text-brand-gray">粉丝</div>
          </div>
          <div className="text-center flex-1">
            <div className="font-bold text-lg text-brand-pink">{CURRENT_USER.stats.loveValue}</div>
            <div className="text-xs text-brand-gray">爱心值</div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="px-4 mb-6">
        <h3 className="text-lg font-bold text-brand-brown mb-3 px-2">我的服务</h3>
        <div className="grid grid-cols-4 gap-3">
          {[
            { name: '我的领养', icon: <Heart className="text-brand-pink" />, bg: 'bg-brand-pink/10' },
            { name: '我的发布', icon: <FileText className="text-brand-blue" />, bg: 'bg-brand-blue/10' },
            { name: '浏览历史', icon: <Clock className="text-brand-yellow" />, bg: 'bg-brand-yellow/10' },
            { name: '更多功能', icon: <Grid className="text-brand-green" />, bg: 'bg-brand-green/10' },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 p-3 rounded-xl active:bg-gray-50 transition-colors">
              <div className={`w-12 h-12 rounded-full ${item.bg} flex items-center justify-center mb-1`}>
                {item.icon}
              </div>
              <span className="text-xs text-brand-brown font-medium">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Menu List */}
      <div className="px-4 space-y-3">
        {[
          { icon: <Award size={20} />, text: '我的勋章', badge: '新获得' },
          { icon: <Heart size={20} />, text: '爱心捐助', badge: '' },
          { icon: <FileText size={20} />, text: '领养协议', badge: '' },
        ].map((item, idx) => (
          <div key={idx} className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-brand-brown/5 active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-3 text-brand-brown">
              <div className="bg-brand-gray/10 p-2 rounded-full text-brand-gray">
                {item.icon}
              </div>
              <span className="font-medium">{item.text}</span>
            </div>
            <div className="flex items-center gap-2">
              {item.badge && <span className="text-xs bg-red-100 text-red-500 px-2 py-0.5 rounded-full">{item.badge}</span>}
              <ChevronRight size={18} className="text-brand-gray/50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
