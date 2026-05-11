import { Heart, Eye, Star } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { Link } from 'react-router-dom'; // 1. Импортируем Link

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  image: string;
  rating: number;
  reviews: number;
}

const ProductCard = (props: ProductCardProps) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const { id, name, price, oldPrice, discount, image, rating, reviews } = props;

  return (
    <div className="group flex flex-col gap-2">
      {/* 2. Оборачиваем верхнюю часть в Link для перехода в детали */}
      <div className="relative aspect-square bg-[#F5F5F5] flex items-center justify-center overflow-hidden rounded">
        <Link to={`/product/${id}`} className="w-full h-full flex items-center justify-center">
          {discount && (
            <div className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs px-3 py-1 rounded z-10">
              -{discount}%
            </div>
          )}

          <img 
            src={image} 
            alt={name} 
            className="w-40 h-40 object-contain transition-transform duration-300 group-hover:scale-110" 
          />
        </Link>

        {/* Кнопки действий (иконки) */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-20">
          <button className="bg-white p-1.5 rounded-full hover:bg-[#DB4444] hover:text-white transition shadow-sm">
            <Heart size={20} />
          </button>
          {/* Иконка глаза — тоже ссылка на детали */}
          <Link 
            to={`/product/${id}`} 
            className="bg-white p-1.5 rounded-full hover:bg-[#DB4444] hover:text-white transition shadow-sm"
          >
            <Eye size={20} />
          </Link>
        </div>

        <button 
          onClick={(e) => {
            e.preventDefault(); // Останавливаем переход по ссылке
            e.stopPropagation(); // Чтобы клик не ушел на родителя-Link
            addToCart(props);
          }}
          className="absolute bottom-0 w-full bg-black text-white py-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-full group-hover:translate-y-0 font-medium active:bg-gray-800 z-20 cursor-pointer"
        >
          Add To Cart
        </button>
      </div>

      <div className="mt-2 flex flex-col gap-1">
        {/* 3. Делаем заголовок кликабельным */}
        <Link to={`/product/${id}`}>
          <h3 className="font-bold text-base truncate hover:text-[#DB4444] transition">
            {name}
          </h3>
        </Link>
        
        <div className="flex gap-3 items-center">
          <span className="text-[#DB4444] font-bold">${price}</span>
          {oldPrice && (
            <span className="text-gray-500 line-through font-medium">${oldPrice}</span>
          )}
        </div>

        <div className="flex items-center gap-2 text-sm">
          <div className="flex text-[#FFAD33]">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={16} 
                fill={i < rating ? "currentColor" : "none"} 
                className={i < rating ? "" : "text-gray-300"}
              />
            ))}
          </div>
          <span className="text-gray-500 font-semibold">({reviews})</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;