import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Определяем переводы прямо здесь, чтобы исключить ошибки путей
const resources = {
  en: {
    translation: {
      topHeader: {
        saleText: "Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!",
        shopNow: "ShopNow",
        language: "English"
      }
    }
  },
  ru: {
    translation: {
      topHeader: {
        saleText: "Летняя распродажа купальников - СКИДКА 50%!",
        shopNow: "Купить сейчас",
        language: "Русский"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // Установим принудительно английский для теста
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;