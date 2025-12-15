import React from 'react';
import { CATEGORIES } from '../constants';
import { motion } from 'framer-motion';

interface TopNavProps {
  isVisible: boolean;
  activeCategory: string;
  onCategoryChange: (id: string) => void;
}

const TopNav: React.FC<TopNavProps> = ({ isVisible, activeCategory, onCategoryChange }) => {
  return (
    <motion.div 
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="sticky top-0 z-40 bg-[#F8F9FA]/80 backdrop-blur-xl border-b border-gray-200/50 pt-safe-top pb-2"
    >
      <div className="flex items-center px-4 py-2">
        {/* Logo/Icon Area */}
        <button className="w-10 h-10 -ml-1 flex items-center justify-center rounded-full bg-black text-white shadow-lg hover:bg-gray-800 transition-all mr-3">
          <span className="font-bold text-xl font-['Hind_Siliguri']">N</span>
        </button>

        {/* Scrollable Tabs */}
        <div className="flex-1 overflow-x-auto no-scrollbar">
          <div className="flex items-center space-x-3 pr-4">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => onCategoryChange(cat.id)}
                  className="relative group outline-none"
                >
                  <motion.div
                    className={`relative px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 border ${
                      isActive 
                        ? 'text-white border-black/0 shadow-md' 
                        : 'text-gray-500 bg-white/40 border-transparent hover:bg-white/80'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTabBg"
                        className="absolute inset-0 bg-black rounded-full"
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </motion.div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TopNav;