import React from 'react';
import { useTranslation } from 'react-i18next';
import img from "./../../assets/image copy 17.png";

export default function Ssekshen1() {
  const { t } = useTranslation();

  return (
    <div className="bg-[#1A1A1A] text-white font-sans">
      
      {/* 1. HERO SECTION (image_23c8f4.jpg) */}
      <div 
        className="relative h-[450px] md:h-[550px] lg:h-[650px] bg-cover bg-center flex flex-col justify-end"
       style={{ backgroundImage: `url(${img})` }}
      >
        {/* Category Badge */}
        <div className="absolute top-8 left-6 md:left-20 lg:left-32 border border-white/20 px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] bg-black/30 backdrop-blur-sm">
          {t('apartments.category')}
        </div>

        <div className="px-6 md:px-20 lg:px-32 pb-16">
          <p className="text-xs md:text-sm uppercase tracking-[0.4em] mb-4 text-white/80">
            {t('apartments.rent')}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight">
            {t('apartments.title_main')} <br />
            <span className="text-[#F1C40F]">{t('apartments.title_sub')}</span>
          </h1>
        </div>
      </div>

      {/* 2. BREADCRUMBS (image_23b9b0.png) */}
      <div className="px-6 md:px-20 lg:px-32 py-5 border-b border-white/5 bg-[#1A1A1A]">
        <nav className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/40">
          {t('apartments.breadcrumb')}
        </nav>
      </div>

      {/* 3. CONTENT SECTION (image_23b974.png) */}
      <div className="px-6 md:px-20 lg:px-32 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left spacing for desktop to match the layout */}
        <div className="hidden lg:block lg:col-span-3"></div>

        <div className="lg:col-span-9 max-w-4xl">
          {/* Service Info */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-white/30 uppercase tracking-[0.2em] text-[10px] md:text-xs">
                {t('apartments.service_label')}
              </span>
              <span className="h-[1px] w-8 bg-white/20"></span>
              <span className="text-white/60 uppercase tracking-[0.2em] text-[10px] md:text-xs">
                {t('apartments.service_name')}
              </span>
            </div>
            
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-snug">
              {t('apartments.content_title')}
            </h2>
          </div>

          {/* Main Text */}
          <div className="space-y-10 text-white/50 text-sm md:text-base leading-relaxed font-light">
            <p className="first-letter:text-2xl first-letter:font-bold first-letter:text-white/80">
              {t('apartments.text_p1')}
            </p>
            <p>
              {t('apartments.text_p2')}
            </p>

            {/* Repeating text as seen in the design */}
            <div className="pt-10 border-t border-white/5 space-y-10 opacity-60">
               <p>{t('apartments.text_p1')}</p>
               <p>{t('apartments.text_p2')}</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}