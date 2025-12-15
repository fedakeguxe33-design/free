import React from 'react';
import { motion } from 'framer-motion';
import { Article } from '../types';
import NewsCard from './NewsCard';
import { Bookmark } from 'lucide-react';

interface SavePageProps {
  savedArticles: Article[];
  onToggleBookmark: (id: string) => void;
}

const SavePage: React.FC<SavePageProps> = ({ savedArticles, onToggleBookmark }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#F8F9FA] min-h-screen pb-32 px-4 pt-6"
    >
      <div className="flex items-center mb-8">
        <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center mr-4">
           <Bookmark className="text-yellow-600 fill-yellow-600" size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">সংরক্ষিত নিউজ</h1>
          <p className="text-sm text-gray-500">{savedArticles.length} টি নিউজ সেভ করা হয়েছে</p>
        </div>
      </div>

      {savedArticles.length > 0 ? (
        <div className="space-y-6">
          {savedArticles.map((article, index) => (
            <NewsCard 
              key={article.id} 
              article={article} 
              index={index} 
              onToggleBookmark={onToggleBookmark}
              isBookmarkedOverride={true}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center mt-20 opacity-50">
           <Bookmark size={64} className="text-gray-300 mb-4" />
           <p className="text-lg font-medium text-gray-400">কোনো নিউজ সেভ করা নেই</p>
        </div>
      )}
    </motion.div>
  );
};

export default SavePage;