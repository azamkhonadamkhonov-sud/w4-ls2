import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Quote } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

// Суратҳо
import bannerImg from "../../assets/image copy 7.png"; 
import article1 from "../../assets/image copy 8.png";
import article2 from "../../assets/image copy 9.png";
import user1 from "../../assets/image copy 10.png";
import user2 from "../../assets/image copy 11.png";

export default function Hsekshen4() {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState(0);

  const testimonials = [
    { id: 1, name: "Paul", role: "Owner in Paul.com", img: user1 },
    { id: 2, name: "Robert", role: "Founder in Apple Inc.", img: user2 },
    { id: 3, name: "Paul", role: "Owner in Paul.com", img: user1 },
    { id: 4, name: "Robert", role: "Founder in Apple Inc.", img: user2 },
  ];

  return (
    <section className="bg-[#1A1A1A] text-white pb-20">
      
      <div className="relative h-[300px] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <img src={bannerImg} className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale" alt="bg" />
        <div className="absolute inset-0 bg-yellow-500/80 mix-blend-multiply"></div>
        
        <div className="relative z-10">
          <p className="text-black text-xs font-bold uppercase mb-2">{t('contact_subtitle')}</p>
          <h2 className="text-4xl md:text-6xl font-bold text-black mb-8">{t('contact_title')}</h2>
          <div className="flex w-full max-w-md mx-auto shadow-2xl">
            <input 
              type="email" 
              placeholder="Enter your mail" 
              className="flex-1 p-4 bg-white text-black outline-none text-sm"
            />
            <button className="bg-[#222] px-8 py-4 text-white uppercase text-xs font-bold hover:bg-black transition-colors">
              {t('send')}
            </button>
          </div>
        </div>
      </div>

      <div className="px-6 md:px-20 lg:px-32 mt-20">
        
        {/* --- ARTICLES SECTION --- */}
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-3xl font-bold">{t('useful_articles')}</h2>
          <button className="text-white/40 text-xs flex items-center hover:text-white transition-colors">
            {t('view_all_articles')} <ChevronRight size={14} className="ml-1"/>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
          {/* Article 1 */}
          <div className="relative h-[350px] group overflow-hidden">
            <img src={article1} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="art" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <h3 className="font-bold text-lg leading-tight">{t('article_title')}</h3>
            </div>
          </div>
          
          {/* Article 2 (Text Style) */}
          <div className="border border-yellow-500/30 p-8 flex flex-col justify-center bg-[#222]/30">
            <p className="text-white/40 text-[10px] uppercase tracking-widest mb-4">{t('article_date')}</p>
            <h3 className="font-bold text-xl mb-4">{t('article_title')}</h3>
            <p className="text-white/50 text-sm mb-8 leading-relaxed">{t('article_desc')}</p>
            <button className="text-yellow-500 text-xs font-bold uppercase flex items-center group">
              {t('learn_more')} <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-all"/>
            </button>
          </div>

          {/* Article 3 */}
          <div className="relative h-[350px] group overflow-hidden">
            <img src={article2} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="art" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <h3 className="font-bold text-lg leading-tight">{t('article_title')}</h3>
            </div>
          </div>
        </div>

        {/* --- TESTIMONIALS (SWIPER) --- */}
        <div className="mb-32">
          <Swiper
            modules={[Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true, el: '.testi-pagination' }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 2.5 }
            }}
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="relative pt-12">
                  <img src={item.img} className="w-20 h-20 rounded-full border-4 border-[#1A1A1A] absolute top-0 left-10 z-10 " alt="user" />
                  <div className="border border-yellow-500/30 p-10 pt-14 relative bg-[#222]/20">
                    <Quote className="absolute top-8 right-8 text-yellow-500 opacity-40" size={40} />
                    <h4 className="font-bold text-xl mb-1">{item.name}</h4>
                    <p className="text-yellow-500 text-[10px] uppercase mb-6">{item.role}</p>
                    <p className="text-white/50 text-sm leading-relaxed">
                      {t('erw')}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="testi-pagination flex justify-center mt-10 space-x-2"></div>
        </div>

        {/* --- FAQ SECTION --- */}
        <div className="max-w-5xl">
          <h2 className="text-4xl font-bold mb-12">{t('faq_title')}</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="border-b border-white/10">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full py-6 flex justify-between items-center text-left hover:text-yellow-500 transition-colors"
                >
                  <span className={`text-sm md:text-base ${openFaq === i ? 'text-yellow-500' : 'text-white/70'}`}>
                    {t(`faq_${i}`)}
                  </span>
                  <ChevronRight size={18} className={`transition-transform ${openFaq === i ? 'rotate-90 text-yellow-500' : 'text-white/30'}`} />
                </button>
                {openFaq === i && (
                  <div className="pb-6 text-white/40 text-sm leading-relaxed animate-in fade-in slide-in-from-top-2">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}