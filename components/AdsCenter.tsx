import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, MoreHorizontal, ArrowLeft, Phone, Video } from 'lucide-react';

const AdsCenter: React.FC = () => {
  const [messages, setMessages] = useState<{id: number, text: string, sender: 'bot' | 'user'}[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial Bot Message
    setIsTyping(true);
    setTimeout(() => {
      setMessages([{
        id: 1,
        text: "হ্যালো স্যার, আমি একজন AI Bot। আমাদের অ্যাডমিন কিছু সময়ের মধ্যেই আপনার সাথে যোগাযোগ করবে। আপনি কি কোনো নির্দিষ্ট বিষয়ে জানতে চান?",
        sender: 'bot'
      }]);
      setIsTyping(false);
    }, 1500);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newUserMsg = { id: Date.now(), text: inputValue, sender: 'user' as const };
    setMessages(prev => [...prev, newUserMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulated Bot Reply
    setTimeout(() => {
      const replies = [
        "ধন্যবাদ স্যার, আমি আপনার মেসেজটি অ্যাডমিনকে পাঠিয়ে দিয়েছি।",
        "দয়া করে কিছুক্ষণ অপেক্ষা করুন, আমাদের প্রতিনিধি জয়েন করছেন।",
        "আপনার আগ্রহের জন্য ধন্যবাদ। আমাদের টিম শীঘ্রই যোগাযোগ করবে।",
        "আমি কি আপনাকে আমাদের প্রমোশনাল প্যাকেজগুলো দেখাতে পারি?"
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      
      setMessages(prev => [...prev, { id: Date.now() + 1, text: randomReply, sender: 'bot' }]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#F8F9FA] min-h-screen flex flex-col pb-24"
    >
      {/* Chat Header */}
      <div className="bg-white/80 backdrop-blur-xl border-b border-gray-200 p-4 sticky top-0 z-30 shadow-sm pt-safe-top">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
             <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
                   <Bot className="text-white" size={24} />
                </div>
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
             </div>
             <div>
                <h1 className="font-bold text-lg text-gray-900 leading-tight">AI Support Bot</h1>
                <p className="text-xs text-green-600 font-bold">● Active Now</p>
             </div>
          </div>
          <div className="flex items-center space-x-3 text-blue-600">
             <button className="p-2 bg-blue-50 rounded-full hover:bg-blue-100 transition-colors"><Phone size={20} /></button>
             <button className="p-2 bg-blue-50 rounded-full hover:bg-blue-100 transition-colors"><Video size={20} /></button>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 p-4 space-y-6 overflow-y-auto">
         <div className="text-center text-xs text-gray-400 font-medium my-4">আজ, ১০:৩০ AM</div>
         
         <AnimatePresence>
            {messages.map((msg) => (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                 <div className={`max-w-[75%] px-5 py-3 rounded-2xl shadow-sm text-sm sm:text-base leading-relaxed font-['Hind_Siliguri'] ${
                   msg.sender === 'user' 
                     ? 'bg-blue-600 text-white rounded-tr-none' 
                     : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                 }`}>
                    {msg.text}
                 </div>
              </motion.div>
            ))}
         </AnimatePresence>

         {isTyping && (
           <motion.div 
             initial={{ opacity: 0 }} 
             animate={{ opacity: 1 }}
             className="flex justify-start"
           >
              <div className="bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex space-x-1 items-center">
                 <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                 <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                 <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
           </motion.div>
         )}
         <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white p-3 border-t border-gray-200 sticky bottom-24 mx-4 mb-4 rounded-3xl shadow-xl flex items-center space-x-2">
         <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <MoreHorizontal size={24} />
         </button>
         <input 
           type="text" 
           value={inputValue}
           onChange={(e) => setInputValue(e.target.value)}
           onKeyPress={(e) => e.key === 'Enter' && handleSend()}
           placeholder="মেসেজ লিখুন..." 
           className="flex-1 bg-gray-100 rounded-full px-5 py-3 outline-none text-gray-800 placeholder-gray-500 font-['Hind_Siliguri']"
         />
         <button 
           onClick={handleSend}
           className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-700 active:scale-90 transition-all"
         >
            <Send size={20} className={inputValue.trim() ? "translate-x-0.5" : ""} />
         </button>
      </div>
    </motion.div>
  );
};

export default AdsCenter;