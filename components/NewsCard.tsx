import React, { useState, useRef, useEffect } from 'react';
import { Article } from '../types';
import { Clock, ThumbsUp, MessageCircle, Bookmark, Share2, ArrowRight, Zap, ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface NewsCardProps {
  article: Article;
  index: number;
  onToggleBookmark?: (id: string) => void;
  onCommentClick?: () => void;
  isBookmarkedOverride?: boolean;
  onClick?: () => void;
}

const NewsCard: React.FC<NewsCardProps> = ({ article, index, onToggleBookmark, onCommentClick, isBookmarkedOverride, onClick }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(article.likes);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Use override if provided, otherwise use article state
  const isBookmarked = isBookmarkedOverride !== undefined ? isBookmarkedOverride : article.isBookmarked;

  useEffect(() => {
    if (article.isVideo && videoRef.current) {
      videoRef.current.play().catch(e => console.log("Autoplay prevented:", e));
    }
  }, [article.isVideo]);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLiked) {
      setLikeCount(prev => prev - 1);
      setIsLiked(false);
    } else {
      setLikeCount(prev => prev + 1);
      setIsLiked(true);
    }
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleBookmark) onToggleBookmark(article.id);
  }
  
  const handleComment = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onCommentClick) onCommentClick();
  }

  // Safe Text Extractor: Creates a temp DOM element to get pure text
  const getPlainText = (html: string) => {
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = html;
    return tempDiv.textContent || tempDiv.innerText || "";
  };

  const plainTextContent = getPlainText(article.content);

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    const shareUrl = `${window.location.origin}/news/${article.id}`;
    const shareData = {
      title: article.headline || 'News Update',
      text: plainTextContent.slice(0, 100) + '...',
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  const isAd = article.isAd;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileTap={isAd ? { scale: 0.98 } : { scale: 0.98 }}
      transition={{ duration: 0.5, delay: index * 0.05, type: "spring", stiffness: 100, damping: 20 }}
      className={`relative mb-8 rounded-[2.5rem] ${isAd ? 'z-10' : ''}`}
      onClick={onClick}
    >
      {/* --- ADS SPECIAL EFFECTS --- */}
      {isAd && (
        <>
          {/* Neon Glow Behind */}
          <motion.div 
            animate={{ 
              opacity: [0.4, 0.7, 0.4],
              scale: [0.98, 1.03, 0.98]
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-1.5 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 rounded-[2.7rem] blur-2xl -z-10"
          />
          {/* Rotating Gradient Border */}
          <motion.div 
             animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
             transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
             className="absolute -inset-[3px] bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-yellow-400 rounded-[2.6rem] -z-10 bg-[length:200%_200%]"
          />
        </>
      )}

      {/* Main Card Content */}
      <div className={`relative z-10 rounded-[2.5rem] h-full overflow-hidden ${isAd ? 'bg-white/95 backdrop-blur-md' : 'bg-white shadow-sm hover:shadow-xl'}`}>
        
        {/* Ad Shine Overlay */}
        {isAd && (
           <motion.div
             className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -z-0 pointer-events-none"
             animate={{ x: ['-100%', '200%'] }}
             transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
           />
        )}

        {/* Media Container */}
        <div className="relative w-full h-72 overflow-hidden mb-5 shadow-inner group">
          {article.isVideo ? (
            <video
              ref={videoRef}
              src={article.videoUrl}
              className="w-full h-full object-cover"
              loop
              muted
              playsInline
              autoPlay
            />
          ) : (
            <motion.img
              layoutId={`image-${article.id}`}
              src={article.imageUrl}
              alt={article.category}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4 z-20">
            {isAd ? (
               <motion.span 
                 animate={{ scale: [1, 1.1, 1], boxShadow: ['0px 0px 0px rgba(0,0,0,0)', '0px 0px 15px rgba(250, 204, 21, 0.6)', '0px 0px 0px rgba(0,0,0,0)'] }}
                 transition={{ duration: 2, repeat: Infinity }}
                 className="bg-black/80 backdrop-blur-xl text-yellow-400 px-5 py-2 rounded-full text-sm font-black border border-yellow-400/50 shadow-lg flex items-center gap-2 uppercase tracking-wider"
               >
                 <Zap size={16} className="fill-current" />
                 স্পন্সরড
               </motion.span>
            ) : (
              <span className="bg-white/20 backdrop-blur-xl text-white px-5 py-2 rounded-full text-sm font-semibold border border-white/30 shadow-lg">
                {article.category}
              </span>
            )}
          </div>

          {/* Date/Time (Hide for Ads to keep it clean, show for news) */}
          {!isAd && (
            <div className="absolute bottom-4 left-4 right-4 z-20">
              <div className="bg-black/30 backdrop-blur-md rounded-2xl p-3 flex items-center text-white/95 text-sm font-medium border border-white/10">
                <Clock size={16} className="mr-2" />
                <span>{article.date} • {article.timeAgo}</span>
              </div>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="px-4 pb-4">
          {article.headline && (
            <motion.h2 layoutId={`title-${article.id}`} className="text-xl font-bold text-gray-900 mb-3 leading-tight font-['Hind_Siliguri']">{article.headline}</motion.h2>
          )}
          <p className="text-gray-800 text-lg leading-relaxed font-normal tracking-wide text-justify mb-5 font-['Hind_Siliguri'] line-clamp-4">
            {plainTextContent}
          </p>

          {/* Action Button: Click Now (High FX) vs Read More */}
          {isAd ? (
            <motion.button 
              animate={{ 
                scale: [1, 1.05, 1],
                boxShadow: [
                  '0 0 0 rgba(99, 102, 241, 0)',
                  '0 0 25px rgba(236, 72, 153, 0.6)',
                  '0 0 0 rgba(99, 102, 241, 0)'
                ]
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="relative w-full mb-6 group overflow-hidden rounded-2xl border-none bg-gradient-to-r from-violet-600 via-fuchsia-600 to-orange-500 text-white"
            >
               <div className="relative flex items-center justify-center py-4 px-6 space-x-2 z-10">
                  <Sparkles size={20} className="animate-spin-slow" />
                  <span className="font-extrabold text-xl tracking-wider uppercase">{article.ctaText || "Click Now"}</span>
                  <ExternalLink size={24} className="group-hover:translate-x-1 transition-transform" />
               </div>
               {/* Button Internal Shine */}
               <motion.div 
                 animate={{ x: ['-100%', '200%'] }}
                 transition={{ duration: 1.2, repeat: Infinity, delay: 0.5, ease: 'easeInOut' }}
                 className="absolute top-0 bottom-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 z-0"
               />
            </motion.button>
          ) : (
            <button className="relative w-full mb-6 group overflow-hidden rounded-2xl shadow-sm border border-gray-100 active:scale-95 transition-all duration-200">
               <div className="absolute inset-0 bg-gray-50/80 backdrop-blur-md group-hover:bg-gray-100/90 transition-colors"></div>
               <div className="relative flex items-center justify-center py-4 px-6 space-x-2 text-gray-900">
                  <span className="font-bold text-base tracking-wide">আরও পড়ুন</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
               </div>
            </button>
          )}

          {/* Footer Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <motion.button 
                onClick={handleLike}
                whileTap={{ scale: 0.8 }}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full backdrop-blur-md border transition-all duration-300 ${
                  isLiked 
                    ? 'bg-red-50/80 border-red-200 text-red-500 shadow-red-100' 
                    : 'bg-gray-50/80 border-gray-100 text-gray-500 hover:bg-gray-100'
                }`}
              >
                <motion.div
                  animate={isLiked ? { scale: [1, 1.4, 1], rotate: [0, -15, 15, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  <ThumbsUp 
                    size={20} 
                    className={isLiked ? 'fill-current' : ''} 
                    strokeWidth={2.5}
                  />
                </motion.div>
                <span className="text-base font-bold tabular-nums">{likeCount}</span>
              </motion.button>
              
              <motion.button 
                onClick={handleComment}
                whileTap={{ scale: 0.8 }}
                className="flex items-center space-x-2 px-4 py-2 rounded-full bg-gray-50/80 backdrop-blur-md border border-gray-100 text-gray-500 hover:bg-blue-50 hover:text-blue-500 hover:border-blue-200 transition-all duration-300"
              >
                <MessageCircle size={20} strokeWidth={2.5} />
                <span className="text-base font-bold">{article.comments}</span>
              </motion.button>
            </div>

            <div className="flex items-center space-x-3">
              <motion.button 
                onClick={handleShare}
                whileTap={{ scale: 0.8, rotate: 10 }}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-50/80 backdrop-blur-md border border-gray-100 text-gray-500 hover:text-black hover:bg-gray-200 transition-all shadow-sm"
              >
                <Share2 size={22} strokeWidth={2} />
              </motion.button>

              <motion.button 
                onClick={handleBookmark}
                whileTap={{ scale: 0.8 }}
                className={`w-12 h-12 flex items-center justify-center rounded-full backdrop-blur-md border transition-all shadow-sm ${
                  isBookmarked 
                  ? 'bg-yellow-50 border-yellow-200 text-yellow-600'
                  : 'bg-gray-50/80 border-gray-100 text-gray-500 hover:bg-yellow-50 hover:text-yellow-600'
                }`}
              >
                 <Bookmark 
                   size={22} 
                   strokeWidth={2} 
                   className={`transition-all duration-300 ${isBookmarked ? "fill-current scale-110" : ""}`} 
                 />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default NewsCard;