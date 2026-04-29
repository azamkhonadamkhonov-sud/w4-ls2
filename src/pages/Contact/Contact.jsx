import React from 'react';
import { useTranslation } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation();

  return (
    <div className="bg-[#1a1a1a] text-white min-h-screen p-6 md:p-12 lg:p-20 font-sans">
      <h1 className="text-4xl md:text-5xl font-bold mb-10">{t('contac.title')}</h1>

      <div className="flex flex-col gap-12">
        
        <div className="relative w-full h-[400px] md:h-[500px] bg-gray-300 overflow-hidden rounded-sm">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115507.0623236357!2d55.13295804041066!3d25.10542385624185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348a67e247%3A0x3ff2ca17151030!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
            className="w-full h-full border-0"
            allowFullScreen=""
            loading="lazy"
          ></iframe>

          <div className="hidden md:block absolute top-10 left-10 bg-[#262626] p-8 max-w-sm shadow-2xl">
            <h2 className="text-2xl font-bold mb-4">
              {t('contac.city')} <span className="text-yellow-500">{t('contac.country')}</span>
            </h2>
            <p className="text-gray-400 text-sm mb-6">
              269 King Str, 05th Floor, Ultra House Building, Dubai, VIC 3000, UAE.
            </p>
            <p className="text-xl font-bold mb-6">+99 (0) 344 956 4050</p>
            <div className="space-y-2 text-sm">
              <p><span className="text-gray-400">{t('contac.email')}</span> info@search.ca</p>
              <p><span className="text-gray-400">{t('contac.follow')}</span></p>
              <p className="mt-4"><span className="text-gray-400">{t('contac.work_hours')}</span> {t('contac.hours_val')}</p>
            </div>
          </div>
        </div>

        <div className="md:hidden space-y-4">
            <h2 className="text-2xl font-bold">
              {t('contac.city')} <span className="text-yellow-500">{t('contac.country')}</span>
            </h2>
            <p className="text-gray-400 text-sm">269 King Str, 05th Floor, Dubai, UAE.</p>
            <p className="text-xl font-bold">+99 (0) 344 956 4050</p>
        </div>

        <div className="mt-10">
          <h2 className="text-yellow-500 text-2xl font-semibold mb-8 w-48">
            {t('contac.form_title')}
          </h2>
          
          <form className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <input 
              type="text" 
              placeholder={t('contac.name')} 
              className="bg-transparent border border-gray-600 p-3 focus:outline-none focus:border-yellow-500"
            />
            <input 
              type="email" 
              placeholder={t('contac.mail_label')} 
              className="bg-transparent border border-gray-600 p-3 focus:outline-none focus:border-yellow-500"
            />
            <input 
              type="text" 
              placeholder={t('contac.subject')} 
              className="bg-transparent border border-gray-600 p-3 focus:outline-none focus:border-yellow-500"
            />
            <textarea 
              placeholder={t('contac.message')} 
              rows="6"
              className="md:col-span-3 bg-transparent border border-gray-600 p-3 focus:outline-none focus:border-yellow-500"
            ></textarea>
            
            <div className="md:col-span-3">
              <button className="bg-[#f3d382] text-black font-bold py-3 px-10 hover:bg-yellow-500 transition-colors">
                {t('contac.submit')}
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}