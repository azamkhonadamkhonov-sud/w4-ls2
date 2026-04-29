import React from 'react';
import { useTranslation } from 'react-i18next';
import { Quote } from 'lucide-react';
import img  from "../../assets/image copy 18.png";

export default function Ssekshen2() {
  const { t } = useTranslation();

  return (
    <section className="bg-[#1A1A1A] text-white py-16 lg:py-24">
      <div className="px-6 md:px-20 lg:px-32 max-w-[1440px] mx-auto">
        
        {/* Акси асосӣ - Image Section */}
        <div className="w-full mb-16 lg:mb-24">
          <img 
            src={img}
            alt="Dubai View" 
            className="w-full h-auto object-cover shadow-2xl"
          />
        </div>

        {/* Матни асосӣ - Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="hidden lg:col-span-3 lg:block"></div>
          
          <div className="lg:col-span-9 max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 tracking-tight">
              {t('section2.title')}
            </h2>
            
            <div className="space-y-8 text-white/50 text-sm md:text-base leading-relaxed font-light">
              <p>{t('section2.p1')}</p>
              <p>{t('section2.p2')}</p>
            </div>

            {/* Блоки иқтибос - Quote Block */}
            <div className="mt-16 lg:mt-24 border border-[#F1C40F] p-8 md:p-12 relative">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                {/* Иконкаи иқтибос */}
                <div className="text-[#F1C40F] shrink-0">
                  <Quote size={40} fill="currentColor" />
                </div>
                
                <div className="space-y-6">
                  <blockquote className="text-lg md:text-xl font-medium leading-snug text-white/90">
                    {t('section2.quote')}
                  </blockquote>
                  
                  <div>
                    <cite className="not-italic block font-bold text-base">
                      {t('section2.author')}
                    </cite>
                    <span className="text-white/30 text-xs uppercase tracking-widest mt-1 block">
                      {t('section2.status')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>

      </div>
    </section>
  );
}