import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const TopHeader = () => {
  const { t, i18n } = useTranslation();
  // Состояние: открыто меню или нет
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'ru', label: 'Русский' }
  ];

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setIsOpen(false); // Закрываем меню после выбора
  };

  return (
    <div className="w-full bg-black text-white py-3 px-4 relative z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
        
        <div className="flex-1 text-center">
          <span>{t('topHeader.saleText')}</span>
          <a href="#" className="font-bold underline ml-2">{t('topHeader.shopNow')}</a>
        </div>
        
        {/* Контейнер выпадающего списка */}
        <div className="relative">
          <div 
            className="flex items-center gap-1 cursor-pointer hover:text-gray-300 transition"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span>{i18n.language === 'ru' ? 'Русский' : 'English'}</span>
            <svg 
              className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>

          {/* Само выпадающее меню */}
          {isOpen && (
            <div className="absolute right-0 mt-2 w-32 bg-white text-black rounded shadow-lg border border-gray-200 overflow-hidden">
              {languages.map((lang) => (
                <div
                  key={lang.code}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                  onClick={() => changeLanguage(lang.code)}
                >
                  {lang.label}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default TopHeader;