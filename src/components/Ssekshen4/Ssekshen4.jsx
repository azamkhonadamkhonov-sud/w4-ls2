import React from 'react';
import { useTranslation } from 'react-i18next';
import { Check, ChevronRight } from 'lucide-react';

// Иморти суратҳо (инҳоро бо роҳи худат иваз кун)
import contactBg from "../../assets/image copy 7.png"; 
import cardImg1 from "../../assets/image copy 22.png";
import cardImg2 from "../../assets/image copy 23.png";

export default function Ssekshen4() {
  const { t } = useTranslation();

  const tableRows = t('table.rows', { returnObjects: true });

  return (
    <div className="bg-[#1a1a1a] text-white font-sans">
      
      {/* 1. SECTION: CONTACT US (Banner) */}
      <section 
        className="relative h-[300px] flex flex-col items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${contactBg})` }}
      >
        <div className="absolute inset-0 bg-yellow-500/40 mix-blend-multiply"></div>
        <div className="relative z-10 text-center px-4">
          <p className="text-sm md:text-base font-medium mb-2">{t('contact.question')}</p>
          <h2 className="text-4xl md:text-6xl font-bold mb-8">{t('contact.title')}</h2>
          
          <div className="flex flex-col md:flex-row max-w-md mx-auto gap-0 shadow-lg">
            <input 
              type="email" 
              placeholder={t('contact.placeholder')}
              className="flex-grow px-6 py-3 text-black outline-none w-full md:w-auto"
            />
            <button className="bg-[#222] hover:bg-black transition-colors px-8 py-3 font-bold uppercase text-sm tracking-widest">
              {t('contact.send')}
            </button>
          </div>
        </div>
      </section>

      {/* 2. SECTION: PRICING TABLE */}
      <section className="py-16 px-4 max-w-5xl mx-auto">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f2ca5c] text-black">
                <th className="py-4 px-6 font-semibold">{t('table.header.package')}</th>
                <th className="py-4 px-6 text-center font-semibold hidden md:table-cell">{t('table.header.complete')}</th>
                <th className="py-4 px-6 text-center font-semibold">{t('table.header.partial')}</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-[#2a2a2a]" : "bg-[#222]"}>
                  <td className="py-3 px-6 text-sm text-gray-300">{row}</td>
                  <td className="py-3 px-6 text-center hidden md:table-cell">
                    {/* То сатри 10 (index 9) нишони Check мемонем */}
                    {index <= 9 && <Check className="inline text-yellow-500" size={18} />}
                  </td>
                  <td className="py-3 px-6 text-center">
                    <Check className="inline text-yellow-500" size={18} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. SECTION: WE WILL ALSO PROPOSE */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-3xl font-bold">{t('propose.title')}</h2>
          <button className="text-gray-400 hover:text-white flex items-center gap-1 text-sm">
            {t('propose.viewAll')} <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="relative h-[350px] group overflow-hidden">
            <img src={cardImg1} alt="Card 1" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/40 flex items-end p-8">
              <h3 className="text-xl font-bold">{t('propose.cardTitle')}</h3>
            </div>
          </div>

          {/* Card 2 (Yellow) */}
          <div className="bg-[#f2ca5c] text-black p-8 flex flex-col justify-center h-[350px]">
            <h3 className="text-2xl font-bold mb-4">{t('propose.cardTitle')}</h3>
            <p className="text-sm mb-8 leading-relaxed">
              {t('propose.cardDesc')}
            </p>
            <button className="flex items-center font-bold text-sm uppercase tracking-wider group">
              {t('propose.learnMore')} 
              <ChevronRight size={18} className="ml-1 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Card 3 */}
          <div className="relative h-[350px] group overflow-hidden">
            <img src={cardImg2} alt="Card 2" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/40 flex items-end p-8">
              <h3 className="text-xl font-bold">{t('propose.cardTitle')}</h3>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}