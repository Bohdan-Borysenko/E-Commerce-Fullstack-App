import { Apple } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';

// Импорт стилей
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade'; // Если хочешь плавное появление вместо сдвига

const bannerData = [
  {
    id: 1,
    title: "Up to 10% off Voucher",
    subtitle: "iPhone 14 Series",
    img: "/img/iphoneHead.svg" // Твоя рабочая картинка
  },
  {
    id: 2,
    title: "Smart Home Accessories",
    subtitle: "New Arrivals",
    // Ссылка на прозрачный PNG с товаром (для теста)
    img: "/img/iphoneHead.svg"
  },
  {
    id: 3,
    title: "Experience the DualSense",
    subtitle: "Playstation 5",
    img: "/img/iphoneHead.svg"
  }
];

const HeroBanner = () => {
  return (
    <div className="mt-10 ml-0 md:ml-10 w-full h-[340px] bg-black text-white relative">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        // effect="fade" // Раскомментируй, если хочешь плавное исчезновение вместо листания
        loop={true} // Бесконечная прокрутка
        autoplay={{
          delay: 5000, // ЗАДЕРЖКА 5 СЕКУНД
          disableOnInteraction: false, // Не останавливать после клика
        }}
        pagination={{ clickable: true }}
        className="h-full"
      >
        {bannerData.map((banner) => (
          <SwiperSlide key={banner.id} className="bg-black">
            <div className="flex items-center justify-between p-10 h-full">
              {/* Текст */}
              <div className="z-10 max-w-lg pl-5">
                <div className="flex items-center gap-4 mb-4">
                  <Apple className="w-10 h-10" />
                  <span className="text-sm">{banner.subtitle}</span>
                </div>
                <h2 className="text-4xl font-bold leading-tight mb-6">
                  {banner.title}
                </h2>
                <button className="border-b border-white pb-1 font-medium hover:text-gray-300 transition">
                  Shop Now →
                </button>
              </div>

              {/* Картинка */}
              <div className="hidden lg:flex h-full items-center justify-center pr-10">
                <img 
                  src={banner.img} 
                  alt="Product" 
                  className="max-h-[280px] w-auto object-contain"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Стили для красных точек пагинации, как в макете */}
      <style>{`
        .swiper-pagination-bullet { background: #808080; opacity: 1; }
        .swiper-pagination-bullet-active { 
            background: #DB4444; 
            border: 2px solid white;
            outline: 2px solid #DB4444;
        }
        .swiper-pagination { bottom: 20px !important; }
      `}</style>
    </div>
  );
};

export default HeroBanner;