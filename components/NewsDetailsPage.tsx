import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Article } from '../types';
import { ArrowLeft, Clock, Share2, Bookmark, ThumbsUp } from 'lucide-react';

interface NewsDetailsPageProps {
  article: Article;
  onBack: () => void;
}

const NewsDetailsPage: React.FC<NewsDetailsPageProps> = ({ article, onBack }) => {
  const [fontSize, setFontSize] = useState(18); // Default font size
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(article.likes);

  const increaseFont = () => setFontSize(prev => Math.min(prev + 4, 32));
  const decreaseFont = () => setFontSize(prev => Math.max(prev - 4, 14));

  const handleLike = () => {
    setLikeCount(prev => prev + 1);
    setIsLiked(true);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: '100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '100%' }}
      transition={{ type: "spring", stiffness: 150, damping: 25 }}
      className="fixed inset-0 z-[60] bg-[#F8F9FA] overflow-y-auto"
    >
      {/* Sticky Header with Controls */}
      <motion.div 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.2 }}
        className="sticky top-0 z-20 flex justify-between items-center p-4 bg-white/90 backdrop-blur-xl border-b border-gray-200/60 shadow-sm"
      >
        <button onClick={onBack} className="p-2.5 rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-100 transition-colors active:scale-90 transform">
          <ArrowLeft size={22} className="text-gray-900" />
        </button>
        
        {/* Font Controls */}
        <div className="flex items-center space-x-2 bg-gray-100 p-1.5 rounded-full border border-gray-200">
           <button 
             onClick={decreaseFont}
             className="w-9 h-9 flex items-center justify-center rounded-full bg-white text-black shadow-sm active:scale-90 transition-transform"
           >
             <span className="font-bold text-xs">A-</span>
           </button>
           <span className="text-xs font-bold text-gray-500 w-4 text-center">{fontSize}</span>
           <button 
             onClick={increaseFont}
             className="w-9 h-9 flex items-center justify-center rounded-full bg-white text-black shadow-sm active:scale-90 transition-transform"
           >
             <span className="font-bold text-lg">A+</span>
           </button>
        </div>

        <div className="flex space-x-2">
           <button className="p-2.5 rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-100 active:scale-90 transition-transform">
             <Bookmark size={22} className="text-gray-600" />
           </button>
           <button className="p-2.5 rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-100 active:scale-90 transition-transform">
             <Share2 size={22} className="text-gray-600" />
           </button>
        </div>
      </motion.div>

      <div className="pb-32 px-4 pt-4">
        {/* Main Content Card */}
        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ delay: 0.1 }}
           className="bg-white rounded-[2.5rem] shadow-sm border border-white/60 overflow-hidden min-h-screen"
        >
            
            {/* Header Image */}
            <div className="relative w-full h-72 sm:h-96">
              <motion.img 
                layoutId={`image-${article.id}`}
                src={article.imageUrl} 
                alt={article.category} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6">
                <span className="bg-blue-600/90 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-xs font-bold mb-3 inline-block shadow-lg border border-white/20">
                  {article.category}
                </span>
                {article.headline && (
                  <motion.h1 layoutId={`title-${article.id}`} className="text-2xl sm:text-3xl font-bold text-white leading-tight font-['Hind_Siliguri'] shadow-sm">
                    {article.headline}
                  </motion.h1>
                )}
              </div>
            </div>

            {/* Content Body */}
            <div className="px-6 py-8">
              {/* Metadata */}
              <div className="flex items-center text-gray-500 text-sm mb-8 bg-gray-50 p-3 rounded-2xl border border-gray-100 w-fit">
                 <Clock size={16} className="mr-2 text-blue-500" />
                 <span className="font-medium">{article.date} • {article.timeAgo}</span>
              </div>

              {/* Article Text */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="prose prose-lg text-gray-800 leading-relaxed font-['Noto_Serif_Bengali'] text-justify max-w-none
                [&>p]:mb-6 [&>p]:leading-loose
                [&>h1]:text-3xl [&>h1]:font-bold [&>h1]:mt-8 [&>h1]:mb-4
                [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:mt-8 [&>h2]:mb-4
                [&>h3]:text-xl [&>h3]:font-bold [&>h3]:mt-6 [&>h3]:mb-3
                [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-6
                [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-6
                [&>blockquote]:border-l-4 [&>blockquote]:border-blue-500 [&>blockquote]:pl-4 [&>blockquote]:italic [&>blockquote]:my-8 [&>blockquote]:bg-gray-50 [&>blockquote]:p-4 [&>blockquote]:rounded-r-lg
                [&>img]:rounded-2xl [&>img]:shadow-md [&>img]:my-8 [&>img]:w-full
                [&>pre]:bg-gray-900 [&>pre]:text-gray-100 [&>pre]:p-4 [&>pre]:rounded-xl [&>pre]:overflow-x-auto [&>pre]:mb-6 [&>pre]:font-mono [&>pre]:text-sm
                [&>a]:text-blue-600 [&>a]:underline [&>a]:decoration-blue-300 [&>a]:underline-offset-4
                "
                style={{ fontSize: `${fontSize}px`, lineHeight: '1.8' }}
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </div>
        </motion.div>
      </div>

      {/* Floating Bottom Bar - Glass & Small (ONLY LIKE BUTTON NOW) */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.5, type: 'spring' }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
      >
        <div className="bg-black/40 backdrop-blur-xl text-white rounded-full px-5 py-2 shadow-xl border border-white/20 flex items-center justify-center transition-all duration-300">
           <AnimatePresence>
             {!isLiked && (
               <motion.button 
                 initial={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 0, width: 0, padding: 0 }}
                 transition={{ duration: 0.3 }}
                 onClick={handleLike}
                 className="flex items-center space-x-2 active:scale-95 transition-transform hover:text-red-400 px-2"
               >
                  <ThumbsUp size={18} strokeWidth={2.5} />
                  <span className="font-bold text-sm">{likeCount}</span>
               </motion.button>
             )}
           </AnimatePresence>
           
           {isLiked && (
             <motion.div 
               initial={{ scale: 0 }} 
               animate={{ scale: 1 }} 
               className="text-red-400 font-bold text-sm px-4 flex items-center gap-2"
             >
                <ThumbsUp size={18} strokeWidth={2.5} className="fill-current" />
                <span>Liked</span>
             </motion.div>
           )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default NewsDetailsPage;