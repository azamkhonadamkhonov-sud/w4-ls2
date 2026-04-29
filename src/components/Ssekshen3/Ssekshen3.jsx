import React from 'react';
import { useTranslation } from 'react-i18next';
import { Dot } from 'lucide-react';
// Боварӣ ҳосил кунед, ки номи суратҳоро verbatim истифода баред, агар лозим бошад
import img from "../../assets/image copy 19.png"; // image_234591.png
import img1 from "../../assets/image copy 20.png"; // image_23458e.png
import img2 from "../../assets/image copy 21.png"; // image_23458c.png

export default function Ssekshen3() {
  const { t } = useTranslation();

  const stats = t('section3.stats', { returnObjects: true }) || [];
  const points = t('section3.points', { returnObjects: true }) || [];

  return (
    <section className="bg-[#1e1e1e] text-white py-20 px-6 md:px-16 lg:px-40 font-sans">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
        <div className="flex flex-col gap-6">
          <img 
            src={img} 
            alt="image_234591.png" 
            className="w-full h-full object-cover rounded-sm"
          />
          <img 
            src={img1} 
            alt="image_23458e.png" 
            className="w-full h-full object-cover rounded-sm"
          />
        </div>
        <div className="w-full">
          <img 
            src={img2} 
            alt="image_23458c.png" 
            className="w-full h-full min-h-[400px] object-cover rounded-sm"
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-center items-center md:items-start gap-12 md:gap-24 mb-24 text-center">
        {stats.map((item, index) => (
          <div key={index} className="flex items-center gap-4">
            <h2 className="text-5xl md:text-6xl font-bold text-[#ffcc00]">
              {item.value}
            </h2>
            <p className="text-[10px] md:text-[11px] font-bold tracking-widest uppercase text-gray-100 text-left whitespace-pre-line">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h3 className="text-xl font-bold mb-8 text-white">
            {t('section3.challenge.title')}
          </h3>
          <p className="text-gray-400 leading-loose text-sm font-normal">
            {t('section3.challenge.text')}
          </p>
        </div>

        <div className="mb-12">
          <h4 className="text-lg font-bold mb-8 text-white">
            {t('section3.alongWay.title')}
          </h4>
          <p className="text-gray-400 leading-loose text-sm font-normal mb-12">
            {t('section3.alongWay.text')}
          </p>
          <div className="w-full h-[1px] bg-gray-700/40 my-16"></div>

          <ul className="space-y-8">
            {points.map((point, index) => (
              <li key={index} className="flex gap-4 items-start">
                <span className="text-gray-500 mt-1.5">•</span>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {point}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}