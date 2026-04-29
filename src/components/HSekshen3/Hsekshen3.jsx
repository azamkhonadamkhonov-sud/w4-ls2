import React from 'react';
import { useTranslation } from 'react-i18next';
import { Play } from 'lucide-react';

// Суратҳоро аз папкаи assets илова кун
import videoThumb from "../../assets/image copy 4.png"; 
import smallImg1 from "../../assets/image copy 5.png";
import smallImg2 from "../../assets/image copy 6.png";

export default function Hsekshen3() {
  const { t } = useTranslation();

  return (
    <section className="bg-[#1A1A1A] text-white py-10 md:py-20 px-6 md:px-20 lg:px-64">
      
      {/* 1. VIDEO SECTION */}
      <div className="relative w-full aspect-video mb-16 group cursor-pointer">
        <img 
          src={videoThumb} 
          alt="Video Preview" 
          className="w-full h-full object-cover rounded-sm grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
        />
        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-yellow-500 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
            <Play fill="black" size={28} className="text-black ml-1" />
          </div>
        </div>
      </div>

      {/* 2. QUOTE SECTION */}
      <div className="border border-yellow-500/30 p-8 md:p-16 mb-20 text-center max-w-4xl mx-auto">
        <p className="text-white/80 text-sm md:text-xl italic leading-relaxed mb-6 font-light">
          {t('quote_text')}
        </p>
        <span className="text-yellow-500 font-bold uppercase tracking-widest text-xs md:text-sm">
          — {t('quote_author')}
        </span>
      </div>

      {/* 3. TWO COLUMNS (Images + Text) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
        
        {/* Column 1 */}
        <div className="flex flex-col">
          <div className="aspect-[4/3] mb-8 overflow-hidden">
            <img 
              src={smallImg1} 
              alt="Interior" 
              className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all"
            />
          </div>
          <p className="text-white/40 text-xs md:text-sm leading-loose text-justify">
            {t('long_text_1')}
          </p>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col">
          <div className="aspect-[4/3] mb-8 overflow-hidden">
            <img 
              src={smallImg2} 
              alt="Pool side" 
              className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all"
            />
          </div>
          <p className="text-white/40 text-xs md:text-sm leading-loose text-justify">
            {t('long_text_2')}
          </p>
        </div>

      </div>

    </section>
  );
}