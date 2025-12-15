import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Image, Send, Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, List, Link as LinkIcon, Palette, Highlighter, PlusSquare, Type } from 'lucide-react';
import { Article } from '../types';

interface CreatePageProps {
  onPost: (newArticle: Article) => void;
  onOpenCardCreator: () => void;
  preFilledData?: { image: string, headline: string } | null;
}

const CreatePage: React.FC<CreatePageProps> = ({ onPost, onOpenCardCreator, preFilledData }) => {
  const [headline, setHeadline] = useState(preFilledData?.headline || '');
  const [media, setMedia] = useState<string | null>(preFilledData?.image || null);
  const editorRef = useRef<HTMLDivElement>(null);

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setMedia(URL.createObjectURL(e.target.files[0]));
    }
  };

  const execCommand = (command: string, value: string | undefined = undefined) => {
    document.execCommand(command, false, value);
    if (editorRef.current) editorRef.current.focus();
  };

  const handlePost = () => {
    if (!headline || (!editorRef.current?.innerHTML && !media)) return;

    const newArticle: Article = {
      id: Date.now().toString(),
      category: 'সদ্যপ্রাপ্ত',
      imageUrl: media || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1000',
      date: new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }),
      timeAgo: 'মাত্রই',
      headline: headline,
      content: editorRef.current?.innerHTML || '',
      likes: 0,
      comments: 0,
      isBookmarked: false,
    };

    onPost(newArticle);
  };

  const ToolbarButton = ({ icon: Icon, cmd, val, color, isActive }: any) => (
    <button 
      onClick={() => execCommand(cmd, val)}
      className={`p-2 rounded-lg hover:bg-gray-100 transition-colors ${color ? '' : 'text-gray-600'}`}
      style={{ color: color }}
      title={cmd}
    >
      <Icon size={18} />
    </button>
  );

  const colors = [
    { name: 'Red', val: '#EF4444' },
    { name: 'Blue', val: '#3B82F6' },
    { name: 'Green', val: '#10B981' },
    { name: 'Orange', val: '#F97316' },
    { name: 'Purple', val: '#8B5CF6' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="bg-[#F8F9FA] min-h-screen pb-32 px-4 pt-4"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">নিউজ লিখুন</h1>
        <button 
           onClick={onOpenCardCreator}
           className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-purple-200 active:scale-95 transition-transform flex items-center space-x-1"
        >
           <PlusSquare size={16} />
           <span>News Card Create</span>
        </button>
      </div>
      
      <div className="bg-white rounded-[2rem] shadow-sm border border-white/50 overflow-hidden">
         {/* Media Preview */}
         {media ? (
           <div className="relative w-full h-56 bg-gray-100 group">
             <img src={media} className="w-full h-full object-cover" alt="Selected" />
             <button 
               onClick={() => setMedia(null)}
               className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
             >
               <PlusSquare size={20} className="rotate-45" />
             </button>
           </div>
         ) : (
           <div className="w-full h-24 bg-gray-50 flex items-center justify-center border-b border-gray-100">
              <label className="flex items-center space-x-2 text-gray-400 cursor-pointer px-4 py-2 rounded-xl hover:bg-gray-100 transition-colors">
                <Image size={24} />
                <span className="font-medium">ফটো/ভিডিও যুক্ত করুন</span>
                <input type="file" accept="image/*,video/*" className="hidden" onChange={handleMediaUpload} />
              </label>
           </div>
         )}

         <div className="p-4">
             {/* Headline Input */}
             <input 
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                placeholder="শিরোনাম লিখুন..." 
                className="w-full text-xl font-bold text-gray-900 placeholder-gray-400 border-none outline-none mb-4 bg-transparent font-['Hind_Siliguri']"
             />

             {/* Rich Text Toolbar */}
             <div className="mb-4 p-3 bg-gray-50 rounded-2xl border border-gray-100 space-y-3">
                {/* Formatting Icons */}
                <div className="flex flex-wrap gap-1 items-center border-b border-gray-200 pb-2">
                    <ToolbarButton icon={Bold} cmd="bold" />
                    <ToolbarButton icon={Italic} cmd="italic" />
                    <ToolbarButton icon={Underline} cmd="underline" />
                    <div className="w-px h-5 bg-gray-300 mx-1"></div>
                    <ToolbarButton icon={AlignLeft} cmd="justifyLeft" />
                    <ToolbarButton icon={AlignCenter} cmd="justifyCenter" />
                    <ToolbarButton icon={AlignRight} cmd="justifyRight" />
                    <div className="w-px h-5 bg-gray-300 mx-1"></div>
                    <ToolbarButton icon={List} cmd="insertUnorderedList" />
                    <ToolbarButton icon={LinkIcon} cmd="createLink" val={prompt('Enter URL:', 'http://') || undefined} />
                </div>

                {/* Colors Row */}
                <div className="flex items-center space-x-4">
                   {/* Text Color */}
                   <div className="flex items-center space-x-1">
                      <Type size={16} className="text-gray-400 mr-1" />
                      {colors.map(c => (
                        <button 
                          key={`text-${c.name}`}
                          onClick={() => execCommand("foreColor", c.val)}
                          className="w-6 h-6 rounded-full border border-gray-200 shadow-sm transition-transform active:scale-90"
                          style={{ backgroundColor: c.val }}
                          title={`Text ${c.name}`}
                        />
                      ))}
                      <button onClick={() => execCommand("foreColor", "black")} className="w-6 h-6 rounded-full bg-black border border-gray-200 shadow-sm" title="Text Black" />
                   </div>

                   <div className="w-px h-5 bg-gray-300"></div>

                   {/* Highlight Color */}
                   <div className="flex items-center space-x-1">
                      <Highlighter size={16} className="text-gray-400 mr-1" />
                      {colors.map(c => (
                        <button 
                          key={`bg-${c.name}`}
                          onClick={() => execCommand("hiliteColor", c.val)}
                          className="w-6 h-6 rounded-full border border-gray-200 shadow-sm opacity-60 hover:opacity-100 transition-all active:scale-90"
                          style={{ backgroundColor: c.val }}
                          title={`Highlight ${c.name}`}
                        />
                      ))}
                      <button onClick={() => execCommand("hiliteColor", "yellow")} className="w-6 h-6 rounded-full bg-yellow-300 border border-gray-200 shadow-sm" title="Highlight Yellow" />
                      <button onClick={() => execCommand("hiliteColor", "transparent")} className="w-6 h-6 rounded-full bg-white border border-gray-300 flex items-center justify-center" title="Clear Highlight">
                          <span className="text-[10px] text-red-500 font-bold">X</span>
                      </button>
                   </div>
                </div>
             </div>
             
             {/* Content Editable Area */}
             <div 
                ref={editorRef}
                contentEditable
                className="w-full min-h-[250px] text-lg text-gray-800 leading-relaxed outline-none font-['Noto_Serif_Bengali'] empty:before:content-[attr(placeholder)] empty:before:text-gray-400 p-2"
                placeholder="এখানে বিস্তারিত লিখুন..."
             ></div>
         </div>
         
         <div className="h-px w-full bg-gray-100"></div>
         
         <div className="flex justify-end p-4">
            <button 
              onClick={handlePost}
              className="bg-black text-white px-8 py-3 rounded-2xl font-bold flex items-center space-x-2 active:scale-95 transition-transform shadow-lg hover:bg-gray-800"
            >
               <span>আপলোড করুন</span>
               <Send size={18} />
            </button>
         </div>
      </div>
    </motion.div>
  );
};

export default CreatePage;