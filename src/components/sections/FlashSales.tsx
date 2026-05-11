import { useState, useEffect } from 'react';
import ProductCard from '../common/ProductCard';
import { useCartStore } from '../../store/useCartStore';

export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  image: string;
}

const products: Product[] = [
  { id: 1, name: "HAVIT HV-G92 Gamepad", price: 120, oldPrice: 160, discount: 40, rating: 5, reviews: 88, image: "/img/having.svg" },
  { id: 2, name: "AK-900 Wired Keyboard", price: 960, oldPrice: 1160, discount: 35, rating: 4, reviews: 75, image: "/img/Keyboard.svg" },
  { id: 3, name: "IPS LCD Gaming Monitor", price: 370, oldPrice: 400, discount: 30, rating: 5, reviews: 99, image: "/img/tv.svg" },
  { id: 4, name: "S-Series Comfort Chair", price: 375, oldPrice: 400, discount: 25, rating: 4, reviews: 99, image: "/img/shear.svg" }
];

const FlashSales = () => {
  const [time, setTime] = useState({ days: 3, hours: 23, minutes: 19, seconds: 56 });

  // 2. Достаем поисковый запрос из Zustand
  const searchQuery = useCartStore((state) => state.searchQuery);

  // 3. ФИЛЬТРАЦИЯ: создаем новый массив на основе поиска
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        const { days, hours, minutes, seconds } = prev;
        if (seconds > 0) return { ...prev, seconds: seconds - 1 };
        if (minutes > 0) return { ...prev, minutes: minutes - 1, seconds: 59 };
        if (hours > 0) return { ...prev, hours: hours - 1, minutes: 59, seconds: 59 };
        if (days > 0) return { ...prev, days: days - 1, hours: 23, minutes: 59, seconds: 59 };
        clearInterval(timer);
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="mt-20 mb-10 border-b border-gray-200 pb-16">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-5 h-10 bg-[#DB4444] rounded"></div>
        <span className="text-[#DB4444] font-bold">Today's</span>
      </div>

      <div className="flex flex-wrap items-end gap-12 md:gap-20 mb-10">
        <h2 className="text-4xl font-bold tracking-wider">Flash Sales</h2>
        
        {/* Таймер оставляем без изменений */}
        <div className="flex gap-4 items-center">
          {[
            { label: 'Days', val: time.days },
            { label: 'Hours', val: time.hours },
            { label: 'Minutes', val: time.minutes },
            { label: 'Seconds', val: time.seconds }
          ].map((item, index, array) => (
            <div key={item.label} className="flex items-center gap-4">
              <div className="flex flex-col">
                <span className="text-xs font-semibold">{item.label}</span>
                <span className="text-3xl font-bold tabular-nums w-10">
                  {String(item.val).padStart(2, '0')}
                </span>
              </div>
              {index !== array.length - 1 && (
                <span className="text-[#E07575] text-3xl font-bold mt-4">:</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 4. ОБНОВЛЕННАЯ СЕТКА: используем filteredProducts вместо products */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 transition-all duration-300">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="text-gray-500 text-xl">No products found matching "{searchQuery}"</p>
        </div>
      )}

      <div className="flex justify-center mt-12">
        <button className="bg-[#DB4444] text-white px-12 py-4 rounded hover:bg-[#c33a3a] transition font-medium active:scale-95">
          View All Products
        </button>
      </div>
    </section>
  );
};

export default FlashSales;