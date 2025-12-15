import React from 'react';
import { NAV_ITEMS } from '../constants';
import { motion } from 'framer-motion';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (id: string) => void;
  isVisible: boolean;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange, isVisible }) => {
  return (
    <motion.div 
      animate={{ y: isVisible ? 0 : 200 }} // Increased offset to 200 to fully hide it
      transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }} // Smooth cubic-bezier
      className="fixed bottom-0 left-0 right-0 z-50"
    >
      {/* Glass Gradient Fade for smooth integration */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#F8F9FA] via-[#F8F9FA]/90 to-transparent pointer-events-none" />
      
      {/* Floating Glass Bar */}
      <div className="relative mx-4 mb-6 rounded-[2.5rem] bg-white/80 backdrop-blur-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.1)]">
        <div className="flex justify-between items-center px-6 py-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className="relative flex flex-col items-center justify-center w-14 h-14 group"
              >
                {isActive && (
                  <motion.div
                    layoutId="navBubble"
                    className="absolute inset-0 bg-black/5 rounded-2xl"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                <div className="relative z-10 flex flex-col items-center">
                  <Icon 
                    size={26} 
                    strokeWidth={isActive ? 2.5 : 2}
                    className={`transition-colors duration-300 ${
                      isActive ? 'text-black' : 'text-gray-400 group-hover:text-gray-600'
                    }`} 
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default BottomNav;