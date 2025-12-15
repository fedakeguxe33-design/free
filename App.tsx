import React, { useState, useEffect, useRef } from 'react';
import TopNav from './components/TopNav';
import BottomNav from './components/BottomNav';
import NewsCard from './components/NewsCard';
import SavePage from './components/SavePage';
import CreatePage from './components/CreatePage';
import NewsDetailsPage from './components/NewsDetailsPage';
import NewsCardCreator from './components/NewsCardCreator';
import AdsCenter from './components/AdsCenter';
import { ARTICLES, CATEGORIES } from './constants';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Info } from 'lucide-react';
import { Article } from './types';

// Animation Variants for Page Transitions
const pageVariants = {
  initial: { opacity: 0, scale: 0.98, y: 10 },
  in: { opacity: 1, scale: 1, y: 0 },
  out: { opacity: 0, scale: 1.02, y: -10 }
};

const pageTransition = {
  type: "tween",
  ease: "circOut",
  duration: 0.4
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('news');
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // App State
  const [allArticles, setAllArticles] = useState<Article[]>(ARTICLES);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  
  // Notification State
  const [notification, setNotification] = useState<{show: boolean, msg: string, type: 'success' | 'info'}>({
    show: false, 
    msg: '', 
    type: 'success'
  });
  
  const [activeCategory, setActiveCategory] = useState('foryou');
  
  // Navigation State
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isCardCreatorOpen, setIsCardCreatorOpen] = useState(false);
  const [cardCreatorData, setCardCreatorData] = useState<{image: string, headline: string} | null>(null);

  // Scroll Handling
  const handleScroll = () => {
    if (scrollRef.current) {
      const currentScrollY = scrollRef.current.scrollTop;
      
      // Minimum scroll needed to toggle nav (prevents jitter)
      if (Math.abs(currentScrollY - lastScrollY) > 20) {
        if (currentScrollY > lastScrollY && currentScrollY > 50) {
          // Scrolling Down -> Hide Nav
          setShowNav(false);
        } else {
          // Scrolling Up -> Show Nav
          setShowNav(true);
        }
        setLastScrollY(currentScrollY);
      }
    }
  };

  const showToast = (msg: string, type: 'success' | 'info' = 'success') => {
    setNotification({ show: true, msg, type });
    setTimeout(() => setNotification(prev => ({ ...prev, show: false })), 2000);
  };

  const handleToggleBookmark = (id: string) => {
    if (savedIds.includes(id)) {
      setSavedIds(prev => prev.filter(itemId => itemId !== id));
      showToast('নিউজটি রিমুভ করা হয়েছে', 'info');
    } else {
      setSavedIds(prev => [...prev, id]);
      showToast('নিউজটি সেভ করা হয়েছে', 'success');
    }
  };

  const handleCommentClick = () => {
    showToast('Next Update', 'info');
  };

  const handleNewPost = (newArticle: Article) => {
    setAllArticles(prev => [newArticle, ...prev]);
    setActiveTab('news');
    setActiveCategory('foryou');
    setCardCreatorData(null);
    showToast('নিউজটি সফলভাবে পোস্ট হয়েছে', 'success');
  };

  const handleCardSelection = (image: string, headline: string, styleId: number) => {
    setCardCreatorData({ image, headline });
    setIsCardCreatorOpen(false); // Go back to create page
  };

  const savedArticles = allArticles.filter(article => savedIds.includes(article.id));

  // Filter Articles
  const filteredArticles = allArticles.filter(article => {
    if (activeCategory === 'foryou') return true;
    const categoryLabel = CATEGORIES.find(c => c.id === activeCategory)?.label;
    // Show Ads in 'foryou' or if categories match
    return article.category === categoryLabel || (article.isAd && activeCategory === 'foryou');
  });

  // Full Screen Overlays (Detail & Creator)
  if (selectedArticle) {
    return (
      <AnimatePresence>
         <NewsDetailsPage article={selectedArticle} onBack={() => setSelectedArticle(null)} />
      </AnimatePresence>
    );
  }

  if (isCardCreatorOpen) {
    return (
      <AnimatePresence>
        <NewsCardCreator onBack={() => setIsCardCreatorOpen(false)} onSelect={handleCardSelection} initialImage={cardCreatorData?.image} initialHeadline={cardCreatorData?.headline} />
      </AnimatePresence>
    );
  }

  const renderContent = () => {
    if (activeTab === 'ads') {
      return (
        <motion.div
          key="ads"
          initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}
        >
          <AdsCenter />
        </motion.div>
      );
    }

    if (activeTab === 'saved') {
      return (
        <motion.div
          key="saved"
          initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}
        >
          <SavePage savedArticles={savedArticles} onToggleBookmark={handleToggleBookmark} />
        </motion.div>
      );
    }
    
    if (activeTab === 'create') {
      return (
        <motion.div
          key="create"
          initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}
        >
          <CreatePage 
            onPost={handleNewPost} 
            onOpenCardCreator={() => setIsCardCreatorOpen(true)}
            preFilledData={cardCreatorData}
          />
        </motion.div>
      );
    }

    if (activeTab === 'news' || activeTab === 'foryou') {
       return (
         <motion.main 
           key="feed"
           initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}
           className="flex-1 px-4 pt-4 pb-24"
         >
              <motion.div
                 variants={{
                   hidden: { opacity: 0 },
                   visible: {
                     opacity: 1,
                     transition: { staggerChildren: 0.15 }
                   }
                 }}
                 initial="hidden"
                 animate="visible"
              >
                {filteredArticles.length > 0 ? (
                  filteredArticles.map((article, index) => (
                    <NewsCard 
                      key={article.id} 
                      article={article} 
                      index={index} 
                      onToggleBookmark={handleToggleBookmark}
                      onCommentClick={handleCommentClick}
                      isBookmarkedOverride={savedIds.includes(article.id)}
                      onClick={() => !article.isAd && setSelectedArticle(article)} 
                    />
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 opacity-50">
                    <p className="text-gray-500">এই ক্যাটাগরিতে কোনো নিউজ নেই</p>
                  </div>
                )}
                
                {filteredArticles.length > 0 && (
                  <div className="py-8 flex justify-center text-gray-300">
                     <div className="w-2 h-2 bg-gray-300 rounded-full mx-1 animate-bounce" style={{ animationDelay: '0s' }}></div>
                     <div className="w-2 h-2 bg-gray-300 rounded-full mx-1 animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                     <div className="w-2 h-2 bg-gray-300 rounded-full mx-1 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                )}
              </motion.div>
         </motion.main>
       );
    }
    
    return null;
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] relative selection:bg-black/10">
      <div className="max-w-md mx-auto min-h-screen flex flex-col relative shadow-2xl bg-[#F8F9FA] overflow-hidden">
        
        {/* Top Nav */}
        <AnimatePresence>
          {(activeTab === 'news' || activeTab === 'foryou') && (
            <TopNav 
              isVisible={showNav} 
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          )}
        </AnimatePresence>

        {/* Dynamic Content Area */}
        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex-1 flex flex-col h-full overflow-y-auto no-scrollbar scroll-smooth"
        >
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </div>

        {/* Gradient Fade */}
        <motion.div 
           animate={{ opacity: (showNav && activeTab === 'news') ? 1 : 0 }}
           className="absolute bottom-[0px] left-0 right-0 h-24 bg-gradient-to-t from-[#F8F9FA] to-transparent pointer-events-none z-10" 
        />

        {/* Bottom Navigation */}
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} isVisible={showNav} />

        {/* Notification Toast */}
        <AnimatePresence>
          {notification.show && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] bg-black/80 backdrop-blur-xl text-white px-6 py-3 rounded-full shadow-2xl flex items-center space-x-3 border border-white/10"
            >
              <div className={`${notification.type === 'success' ? 'bg-green-500' : 'bg-blue-500'} rounded-full p-1`}>
                {notification.type === 'success' ? <CheckCircle size={16} className="text-white" /> : <Info size={16} className="text-white" />}
              </div>
              <span className="font-bold text-sm tracking-wide">{notification.msg}</span>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default App;