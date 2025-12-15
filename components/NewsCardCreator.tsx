import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Image as ImageIcon, Check, Wand2 } from 'lucide-react';

interface NewsCardCreatorProps {
  onBack: () => void;
  onSelect: (image: string, headline: string, styleId: number) => void;
  initialImage?: string | null;
  initialHeadline?: string;
}

const NewsCardCreator: React.FC<NewsCardCreatorProps> = ({ onBack, onSelect, initialImage, initialHeadline }) => {
  const [headline, setHeadline] = useState(initialHeadline || '');
  const [image, setImage] = useState<string | null>(initialImage || null);
  const [step, setStep] = useState(1);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const templates = [
    // Template 1: Classic Bottom Gradient
    { id: 1, class: "relative h-64 w-full rounded-xl overflow-hidden shadow-lg", content: (img: string, txt: string) => (
      <>
        <img src={img} className="w-full h-full object-cover" alt="t1"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white font-bold text-lg leading-tight">{txt}</h3>
        </div>
      </>
    )},
    // Template 2: Bold Red Box
    { id: 2, class: "relative h-64 w-full rounded-none overflow-hidden border-4 border-red-600", content: (img: string, txt: string) => (
      <>
        <img src={img} className="w-full h-full object-cover grayscale" alt="t2"/>
        <div className="absolute bottom-0 left-0 bg-red-600 text-white p-3 w-3/4">
          <h3 className="font-black text-lg uppercase leading-none">{txt}</h3>
        </div>
      </>
    )},
    // Template 3: Modern Glass
    { id: 3, class: "relative h-64 w-full rounded-2xl overflow-hidden", content: (img: string, txt: string) => (
      <>
        <img src={img} className="w-full h-full object-cover" alt="t3"/>
        <div className="absolute inset-x-4 bottom-4 bg-white/30 backdrop-blur-md p-4 rounded-xl border border-white/40">
          <h3 className="text-black font-extrabold text-lg drop-shadow-sm">{txt}</h3>
        </div>
      </>
    )},
    // Template 4: Top Heavy Yellow
    { id: 4, class: "relative h-64 w-full rounded-lg overflow-hidden flex flex-col", content: (img: string, txt: string) => (
      <>
         <div className="bg-yellow-400 p-4 flex items-center justify-center min-h-[40%]">
             <h3 className="text-black font-bold text-center text-lg leading-tight">{txt}</h3>
         </div>
         <div className="flex-1 relative">
            <img src={img} className="w-full h-full object-cover" alt="t4"/>
         </div>
      </>
    )},
     // Template 5: Breaking News Style
    { id: 5, class: "relative h-64 w-full rounded-sm overflow-hidden border-b-8 border-blue-600", content: (img: string, txt: string) => (
      <>
        <img src={img} className="w-full h-full object-cover" alt="t5"/>
        <div className="absolute top-4 right-0 bg-red-600 text-white px-4 py-1 font-bold text-xs uppercase animate-pulse">Breaking News</div>
        <div className="absolute bottom-0 inset-x-0 bg-black/80 p-3">
          <h3 className="text-white font-medium text-lg">{txt}</h3>
        </div>
      </>
    )},
    // Template 6: Center Focus
    { id: 6, class: "relative h-64 w-full rounded-xl overflow-hidden", content: (img: string, txt: string) => (
      <>
        <img src={img} className="w-full h-full object-cover blur-[2px] scale-110" alt="t6"/>
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center p-6 text-center border-2 border-white/20 m-2 rounded-lg">
           <h3 className="text-white font-black text-2xl shadow-xl">{txt}</h3>
        </div>
      </>
    )},
    // Template 7: Minimal Dark
    { id: 7, class: "relative h-64 w-full rounded-3xl overflow-hidden bg-gray-900", content: (img: string, txt: string) => (
      <>
        <div className="h-2/3 w-full">
            <img src={img} className="w-full h-full object-cover rounded-b-3xl" alt="t7"/>
        </div>
        <div className="h-1/3 p-4 flex items-center">
             <h3 className="text-white font-semibold text-base">{txt}</h3>
        </div>
      </>
    )},
    // Template 8: Quote Style
    { id: 8, class: "relative h-64 w-full rounded-xl overflow-hidden", content: (img: string, txt: string) => (
      <>
        <img src={img} className="w-full h-full object-cover brightness-50" alt="t8"/>
        <div className="absolute inset-0 p-6 flex flex-col justify-center">
             <span className="text-6xl text-white/20 font-serif absolute top-2 left-2">“</span>
             <h3 className="text-white font-serif italic text-xl text-center relative z-10">{txt}</h3>
        </div>
      </>
    )},
    // Template 9: Sidebar
    { id: 9, class: "relative h-64 w-full rounded-lg overflow-hidden flex", content: (img: string, txt: string) => (
      <>
        <div className="w-1/3 bg-purple-900 p-3 flex items-center">
            <h3 className="text-purple-100 font-bold text-sm">{txt}</h3>
        </div>
        <div className="w-2/3">
            <img src={img} className="w-full h-full object-cover" alt="t9"/>
        </div>
      </>
    )},
    // Template 10: Polaroid
    { id: 10, class: "relative h-64 w-full bg-white p-3 pb-12 shadow-md rotate-1 transform hover:rotate-0 transition-transform", content: (img: string, txt: string) => (
       <div className="h-full w-full flex flex-col">
          <img src={img} className="w-full h-4/5 object-cover bg-gray-100" alt="t10"/>
          <div className="h-1/5 flex items-center justify-center pt-2">
            <h3 className="text-black font-handwriting text-sm font-bold truncate">{txt}</h3>
          </div>
       </div>
    )},
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="bg-[#F8F9FA] min-h-screen px-4 pt-6 pb-safe-area"
    >
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm mr-4">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">News Card Creator</h1>
      </div>

      {step === 1 ? (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-[2rem] shadow-sm">
             <label className="block text-gray-700 font-bold mb-2">হেডলাইন দিন</label>
             <input 
               type="text" 
               value={headline}
               onChange={(e) => setHeadline(e.target.value)}
               placeholder="এখানে লিখুন..."
               className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black"
             />

             <label className="block text-gray-700 font-bold mt-4 mb-2">ফটো নির্বাচন করুন</label>
             <div className="relative h-48 bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                {image ? (
                  <img src={image} className="w-full h-full object-cover" alt="Preview" />
                ) : (
                  <div className="text-center text-gray-400">
                    <ImageIcon className="mx-auto mb-2" size={32} />
                    <span>Click to upload</span>
                  </div>
                )}
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer" 
                />
             </div>
          </div>

          <button 
            disabled={!headline || !image}
            onClick={() => setStep(2)}
            className="w-full py-4 bg-black text-white rounded-2xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
             <Wand2 size={20} />
             <span>কার্ড জেনারেট করুন</span>
          </button>
        </div>
      ) : (
        <div>
           <p className="text-gray-500 mb-4">পছন্দের ডিজাইনটি সিলেক্ট করুন:</p>
           <div className="grid grid-cols-1 gap-6 pb-20">
             {templates.map((t) => (
               <motion.div 
                 key={t.id}
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 whileTap={{ scale: 0.98 }}
                 onClick={() => image && onSelect(image, headline, t.id)}
                 className="cursor-pointer"
               >
                 <div className={t.class}>
                    {image && t.content(image, headline)}
                 </div>
               </motion.div>
             ))}
           </div>
        </div>
      )}
    </motion.div>
  );
};

export default NewsCardCreator;