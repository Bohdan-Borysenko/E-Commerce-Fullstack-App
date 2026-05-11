import React from 'react';
import { useParams } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { Star, Truck, RefreshCw } from 'lucide-react';

// Временно храним данные здесь, пока нет бэкенда
const products = [
  {
    id: 1,
    name: "HAVIT HV-G92 Gamepad",
    price: 120,
    rating: 5,
    reviews: 88,
    description: "Experience gaming like never before with the HAVIT HV-G92 Gamepad. Its ergonomic design and dual vibration motors ensure immersive gameplay.",
    image: "/img/having.svg"
  },
  {
    id: 2,
    name: "AK-900 Wired Keyboard",
    price: 960,
    rating: 4,
    reviews: 75,
    description: "The AK-900 Wired Keyboard is built for speed and reliability. Features rainbow backlighting and anti-ghosting keys for the ultimate setup.",
    image: "/img/Keyboard.svg"
  },
  {
    id: 3,
    name: "IPS LCD Gaming Monitor",
    price: 370,
    rating: 5,
    reviews: 99,
    description: "Ultra-sharp 4K resolution and a 144Hz refresh rate. Get ahead of the competition with this vibrant IPS panel.",
    image: "/img/tv.svg"
  },
  {
    id: 4,
    name: "S-Series Comfort Chair",
    price: 375,
    rating: 4,
    reviews: 99,
    description: "Ergonomic gaming chair with adjustable lumbar support and dynamic shape. Stay comfortable during long gaming sessions.",
    image: "/img/shear.svg"
  }
];

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const addToCart = useCartStore((state) => state.addToCart);

  // Ищем товар по ID из URL
  const product = products.find((p) => p.id === Number(id));

  // Если товар не найден (например, ввели вручную несуществующий ID)
  if (!product) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <button 
          onClick={() => window.history.back()} 
          className="text-[#DB4444] underline"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="py-20 flex flex-col md:flex-row gap-20">
      {/* Левая колонка: Изображение */}
      <div className="flex-1 bg-gray-100 p-10 rounded flex items-center justify-center min-h-[400px]">
        <img 
          src={product.image} 
          alt={product.name} 
          className="max-h-[400px] object-contain transition-transform hover:scale-105 duration-300" 
        />
      </div>

      {/* Правая колонка: Информация */}
      <div className="flex-1 flex flex-col">
        <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
        
        <div className="flex items-center gap-4 mb-4">
          <div className="flex text-[#FFAD33]">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={18} 
                fill={i < product.rating ? "currentColor" : "none"} 
                className={i < product.rating ? "" : "text-gray-300"}
              />
            ))}
          </div>
          <span className="text-gray-500 text-sm">({product.reviews} Reviews)</span>
          <span className="text-green-500 border-l border-gray-300 pl-4 text-sm font-medium">In Stock</span>
        </div>

        <div className="text-2xl font-medium mb-6">${product.price}</div>
        
        <p className="text-sm text-gray-700 leading-relaxed mb-8 border-b border-gray-300 pb-8">
          {product.description}
        </p>

        {/* Кнопка покупки */}
        <div className="mb-10">
          <button 
            onClick={() => addToCart(product)}
            className="w-full md:w-auto bg-[#DB4444] text-white px-12 py-4 rounded font-medium hover:bg-[#c33a3a] transition active:scale-95"
          >
            Buy Now
          </button>
        </div>

        {/* Инфо-блок */}
        <div className="border border-gray-300 rounded overflow-hidden">
          <div className="flex items-center gap-4 p-4 border-b border-gray-300">
            <Truck size={30} />
            <div>
              <p className="font-bold text-sm">Free Delivery</p>
              <p className="text-xs underline cursor-pointer">Enter your postal code for Delivery Availability</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4">
            <RefreshCw size={30} />
            <div>
              <p className="font-bold text-sm">Return Delivery</p>
              <p className="text-xs">Free 30 Days Delivery Returns. <span className="underline cursor-pointer">Details</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;