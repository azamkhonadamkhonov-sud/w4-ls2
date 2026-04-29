import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
// Танҳо ChevronDown-ро мемонем, чун он кор мекунад
import { ChevronDown } from 'lucide-react';

// Ин ҷо суратҳоро ворид кун (номҳоро мувофиқи файлҳоят ислоҳ кун)
import fbIcon from '../../assets/image copy 12.png';
import twitterIcon from '../../assets/image copy 13.png';
import ytIcon from '../../assets/image copy 14.png';
import instaIcon from '../../assets/image copy 15.png';
import linkedinIcon from '../../assets/image copy 16.png';

export default function Footer() {
  const { t } = useTranslation();
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setOpenSection(openSection === section ? null : section);
    }
  };

  const FooterColumn = ({ id }) => {
    const items = t(`footer.menu_${id}`, { returnObjects: true });
    const safeItems = Array.isArray(items) ? items : [];
    const isOpen = openSection === id;

    return (
      <div className="border-b border-white/10 lg:border-none">
        <button 
          onClick={() => toggleSection(id)}
          className="w-full flex justify-between items-center py-5 lg:py-0 lg:mb-8 text-left group"
        >
          <span className="font-bold text-[13px] uppercase tracking-[0.2em] group-hover:text-yellow-500 transition-colors">
            {t(`footer.${id}`)}
          </span>
          <ChevronDown 
            size={16} 
            className={`lg:hidden transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          />
        </button>
        
        <ul className={`space-y-4 overflow-hidden transition-all duration-500 ${
          isOpen || (typeof window !== 'undefined' && window.innerWidth >= 1024) 
            ? 'max-h-96 pb-6 lg:pb-0 opacity-100' 
            : 'max-h-0 opacity-0 lg:opacity-100'
        }`}>
          {safeItems.map((item, index) => (
            <li key={index}>
              <a href="#" className="text-white/50 hover:text-yellow-500 text-[12px] transition-colors block py-1">
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <footer className="bg-[#1A1A1A] text-white pt-16 border-t border-white/5">
      <div className="px-6 md:px-20 lg:px-32">
        
        <div className="flex justify-center lg:justify-start mb-16">
          <div className="border-l-2 border-t-2 border-yellow-500 p-2 pl-4 pt-1">
            <h2 className="text-2xl font-bold tracking-tighter">DubaiRealty</h2>
            <p className="text-[8px] uppercase tracking-[0.4em] text-white/60">Real Estate</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 lg:gap-10 mb-20">
          <FooterColumn id="buy" />
          <FooterColumn id="services" />
          <FooterColumn id="info" />
          <FooterColumn id="about" />

          <div className="py-10 lg:py-0">
            <h3 className="font-bold text-[13px] uppercase tracking-[0.2em] mb-8 hidden lg:block">
              {t('footer.contact')}
            </h3>
            <div className="space-y-6">
              <address className="not-italic text-white/50 text-[12px] leading-relaxed">
                964 Worthington Drive<br />Dubai, UAE
              </address>
              <a href="mailto:dubairealty@mail.com" className="text-white/50 text-[12px] hover:text-yellow-500 block transition-colors">
                dubairealty@mail.com
              </a>
              <button className="bg-yellow-500 text-black px-8 py-4 font-bold text-[10px] uppercase tracking-widest hover:bg-white transition-all w-full lg:w-auto mt-4">
                {t('footer.consultation')}
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-10 flex flex-col-reverse md:flex-row justify-between items-center gap-8">
          <p className="text-white/30 text-[10px] uppercase tracking-[0.2em]">
            {t('footer.copyright')}
          </p>
          
          {/* SOCIAL ICONS AS IMAGES */}
          <div className="flex items-center space-x-6">
            <a href="#" className="opacity-40 hover:opacity-100 transition-opacity">
              <img src={fbIcon} alt="Facebook" className="w-5 h-5 object-contain" />
            </a>
            <a href="#" className="opacity-40 hover:opacity-100 transition-opacity">
              <img src={twitterIcon} alt="Twitter" className="w-5 h-5 object-contain" />
            </a>
            <a href="#" className="opacity-40 hover:opacity-100 transition-opacity">
              <img src={ytIcon} alt="YouTube" className="w-5 h-5 object-contain" />
            </a>
            <a href="#" className="opacity-40 hover:opacity-100 transition-opacity">
              <img src={instaIcon} alt="Instagram" className="w-5 h-5 object-contain" />
            </a>
            <a href="#" className="opacity-40 hover:opacity-100 transition-opacity">
              <img src={linkedinIcon} alt="LinkedIn" className="w-5 h-5 object-contain" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}