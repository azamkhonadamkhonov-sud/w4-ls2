import React from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

// Стилҳои Swiper
import 'swiper/css';
import 'swiper/css/pagination';

// Суратҳо
import project1 from "../../assets/image copy.png"; 
import project2 from "../../assets/image copy 2.png";
import project3 from "../../assets/image copy 3.png";

export default function Hsekshen2() {
  const { t } = useTranslation();

  const projects = [
    { id: 1, type: 'image', img: project1, title: 'Villas' },
    { id: 2, type: 'content', title: t('project_dubai'), text: t('expertise_text') },
    { id: 3, type: 'image', img: project2, title: 'Houses' },
    { id: 4, type: 'image', img: project3, title: 'Villas' },
    { id: 5, type: 'image', img: project1, title: 'Villas' },
  ];

  return (
    <section className="bg-[#1A1A1A] text-white py-16">
      <div className="px-6 md:px-20 lg:px-32">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 space-y-4 md:space-y-0">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t('latest_projects')}</h2>
          <div className="flex items-center space-x-6 text-[10px] md:text-xs font-bold uppercase tracking-widest">
            <button className="text-yellow-500 border-b border-yellow-500 pb-1">{t('all')}</button>
            <button className="opacity-60 hover:opacity-100 transition-opacity">{t('building')}</button>
            <button className="opacity-60 hover:opacity-100 transition-opacity">{t('interior')}</button>
            <button className="hidden md:block opacity-40 hover:opacity-100 transition-opacity ml-4 border-l border-white/20 pl-6">
              {t('view_all')}
            </button>
          </div>
        </div>

        {/* SWIPER SECTION */}
        <Swiper
          modules={[Pagination]}
          spaceBetween={20}
          slidesPerView={1.2} // Дар телефон як қисми блоки дигар намоён мешавад
          pagination={{ clickable: true, el: '.custom-pagination' }}
          breakpoints={{
            640: { slidesPerView: 2 }, // Планшет (2 блок)
            1024: { slidesPerView: 4 }, // Компютер (4 блок)
          }}
          className="pb-16"
        >
          {projects.map((item) => (
            <SwiperSlide key={item.id}>
              {item.type === 'image' ? (
                <div className="relative group overflow-hidden h-[350px] md:h-[400px]">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all"></div>
                  <span className="absolute bottom-6 left-6 font-bold text-lg">{item.title}</span>
                </div>
              ) : (
                <div className="bg-yellow-500 text-black p-8 flex flex-col justify-between h-[350px] md:h-[400px]">
                  <div>
                    <h3 className="font-bold text-xl mb-4">{item.title}</h3>
                    <p className="text-[11px] md:text-sm leading-relaxed opacity-90">
                      {item.text.substring(0, 140)}...
                    </p>
                  </div>
                  <button className="flex items-center text-[10px] md:text-xs font-bold uppercase tracking-tighter group">
                    {t('see_project')} 
                    <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="custom-pagination flex justify-center space-x-2 mt-4"></div>

        <div className="mt-24 max-w-4xl">
          <p className="text-yellow-500 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] mb-6">
            {t('our_expertise')}
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
            {t('expertise_title')}
          </h2>
          <p className="text-white/50 text-sm md:text-base leading-relaxed">
            {t('expertise_text')}
          </p>
        </div>
      </div>
    </section>
  );
}