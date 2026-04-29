import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import img from "../../assets/image.png";

export default function Hsekshen1() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen w-full flex flex-col bg-[#1A1A1A] overflow-hidden">
      
      {/* 1. ҚИСМИ БОЛОӢ (СУРАТ) */}
      <div 
        className="relative h-[70vh] md:h-screen w-full flex flex-col justify-between bg-cover bg-center transition-all duration-500"
        style={{ backgroundImage: `url(${img})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Текст дар марказ */}
        <div className="relative z-10 flex-grow flex items-center px-6 md:px-20 lg:px-32">
          <div className="border-l-2 border-t-2 border-yellow-500 p-6 md:p-12 max-w-3xl">
            <p className="text-white text-[10px] md:text-sm uppercase tracking-[0.4em] mb-3 opacity-80 font-medium">
              {t('hero_lorem')}
            </p>
            <h1 className="text-white text-3xl md:text-7xl font-bold leading-tight mb-8">
              {t('hero_title_1')} <br />
              <span className="text-yellow-500 italic font-medium">{t('hero_to')}</span> {t('hero_title_2')}
            </h1>
            <button className="flex items-center text-white text-[10px] md:text-sm font-bold uppercase tracking-widest hover:text-yellow-500 transition-colors group">
              {t('book_consultation')} 
              <ChevronRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>

        {/* PREV | NEXT (Дар мобил дар болои блоки сиёҳ, дар компютер дар ҷои худаш) */}
        <div className="relative z-10 px-6 md:px-20 lg:px-32 mb-10 md:mb-16">
          <div className="flex items-center space-x-4 md:space-x-8 text-white font-bold text-[10px] md:text-xs tracking-[0.2em]">
            <button className="opacity-60 hover:opacity-100 transition-opacity uppercase">PREV</button>
            <span className="h-[1px] w-8 md:w-16 bg-white/30"></span>
            <button className="opacity-60 hover:opacity-100 transition-opacity uppercase">Next</button>
          </div>
        </div>

        {/* 2. БЛОКИ КОМПЮТЕРӢ (Desktop Only - Танҳо дар тарафи рост) */}
        <div className="hidden md:grid absolute bottom-0 right-0 z-20 w-[70%] grid-cols-3 bg-[#1A1A1A]/95 backdrop-blur-md">
          {[1, 2, 3].map((num) => (
            <div key={num} className={`flex items-center p-10 border-white/10 ${num !== 3 ? 'border-r' : ''}`}>
              <span className={`text-4xl font-bold mr-6 ${num === 1 ? 'text-yellow-500' : 'text-white/30'}`}>
                0{num}
              </span>
              <div>
                <h4 className="text-white font-bold text-sm uppercase tracking-wider">{t(`info_title_${num}`)}</h4>
                <p className="text-white/40 text-[10px] uppercase mt-1">{t(`info_subtitle_${num}`)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. БЛОКИ МОБИЛӢ (Mobile Only - Маҳз ба мисли сурати image_2f29dc.png) */}
      <div className="md:hidden relative z-10 w-full bg-[#1A1A1A] py-8 px-4 border-t border-yellow-500/50">
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex flex-col items-start">
              <span className={`text-2xl font-bold mb-2 ${num === 1 ? 'text-yellow-500' : 'text-white/70'}`}>
                0{num}
              </span>
              <h4 className="text-white font-bold text-[8px] uppercase leading-tight">
                {t(`info_title_${num}`)}
              </h4>
              <p className="text-white/40 text-[7px] uppercase mt-1">
                {t(`info_subtitle_${num}`)}
              </p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}