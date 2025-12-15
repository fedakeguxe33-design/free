import React from 'react';
import { motion } from 'framer-motion';
import { USER_PROFILE, MY_POSTS } from '../constants';
import NewsCard from './NewsCard';
import { Settings, Upload, Facebook, Instagram, Phone, Save, Edit3 } from 'lucide-react';

const ProfilePage: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#F8F9FA] min-h-screen pb-32"
    >
      {/* Banner Section */}
      <div className="relative h-56 w-full">
        <img 
          src={USER_PROFILE.bannerUrl} 
          alt="Banner" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Profile Info Section */}
      <div className="px-5 relative">
        {/* Avatar */}
        <div className="relative -mt-20 mb-4 flex justify-between items-end">
          <div className="relative">
             <div className="w-36 h-36 rounded-[2.5rem] border-4 border-[#F8F9FA] overflow-hidden shadow-xl bg-white">
                <img 
                  src={USER_PROFILE.avatarUrl} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
             </div>
             <button className="absolute bottom-2 right-2 p-2 bg-black text-white rounded-full border-2 border-white shadow-lg">
                <Edit3 size={16} />
             </button>
          </div>
          
          {/* Social Icons (Floating Glass) */}
          <div className="flex space-x-3 mb-2">
            <button className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-md border border-white/50 flex items-center justify-center text-blue-600 shadow-sm hover:bg-white hover:scale-110 transition-all">
              <Facebook size={20} className="fill-current" />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-md border border-white/50 flex items-center justify-center text-pink-600 shadow-sm hover:bg-white hover:scale-110 transition-all">
              <Instagram size={20} />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-md border border-white/50 flex items-center justify-center text-green-500 shadow-sm hover:bg-white hover:scale-110 transition-all">
              <Phone size={18} className="fill-current" />
            </button>
          </div>
        </div>

        {/* Text Info */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">{USER_PROFILE.name}</h1>
          <p className="text-gray-500 font-medium">{USER_PROFILE.bio}</p>
        </div>

        {/* Action Buttons (Save & Upload) */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button className="flex items-center justify-center space-x-2 py-4 rounded-2xl bg-white border border-gray-200 shadow-sm hover:bg-gray-50 active:scale-95 transition-all text-gray-800 font-bold">
            <Save size={20} />
            <span>সংরক্ষণ করুন</span>
          </button>
          <button className="flex items-center justify-center space-x-2 py-4 rounded-2xl bg-black text-white shadow-lg hover:bg-gray-800 active:scale-95 transition-all font-bold">
            <Upload size={20} />
            <span>নিউজ আপলোড</span>
          </button>
        </div>

        {/* Stats Row - Glass Panel */}
        <div className="flex justify-around items-center p-4 bg-white/60 backdrop-blur-md rounded-3xl border border-white mb-8 shadow-sm">
           <div className="text-center">
             <span className="block text-xl font-bold text-black">১২০</span>
             <span className="text-xs text-gray-500 font-medium">পোস্ট</span>
           </div>
           <div className="w-px h-8 bg-gray-300"></div>
           <div className="text-center">
             <span className="block text-xl font-bold text-black">৫.২k</span>
             <span className="text-xs text-gray-500 font-medium">ফলোয়ার</span>
           </div>
           <div className="w-px h-8 bg-gray-300"></div>
           <div className="text-center">
             <span className="block text-xl font-bold text-black">৮৫০</span>
             <span className="text-xs text-gray-500 font-medium">ফলোয়িং</span>
           </div>
        </div>

        {/* My Posts Section */}
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-900 mb-4 px-1 flex items-center">
            <span className="bg-black w-1.5 h-6 rounded-full mr-2"></span>
            আমার পোস্ট
          </h2>
          
          <div className="space-y-6">
            {MY_POSTS.map((article, index) => (
              <NewsCard key={article.id} article={article} index={index} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfilePage;