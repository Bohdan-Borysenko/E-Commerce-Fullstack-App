import { useState } from 'react'; // Добавили для управления меню
import { Search, Heart, ShoppingCart, User, ShoppingBag, XCircle, Star, LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useCartStore } from '../../store/useCartStore'; 
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { t } = useTranslation();
  const [isProfileOpen, setIsProfileOpen] = useState(false); // Состояние для меню профиля

  // Подключаемся к стору: берем количество товаров и функцию поиска
  const totalItems = useCartStore((state) => state.getTotalItems());
  const setSearchQuery = useCartStore((state) => state.setSearchQuery);
  const searchQuery = useCartStore((state) => state.searchQuery);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
    { name: 'About', path: '/about' },
    { name: 'Sign Up', path: '/signup' },
  ];

  // Список пунктов меню профиля
  const profileMenu = [
    { name: 'Manage My Account', icon: <User size={20} />, path: '/account' },
    { name: 'My Order', icon: <ShoppingBag size={20} />, path: '/orders' },
    { name: 'My Cancellations', icon: <XCircle size={20} />, path: '/cancellations' },
    { name: 'My Reviews', icon: <Star size={20} />, path: '/reviews' },
    { name: 'Logout', icon: <LogOut size={20} />, path: '/logout' },
  ];

  return (
    <nav className="w-full border-b border-gray-200 mt-10 pb-4 sticky top-0 bg-white z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4">
        
        <Link to="/" className="text-2xl font-bold tracking-wider">
          Exclusive
        </Link>

        <ul className="hidden md:flex gap-12">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link to={link.path} className="hover:underline underline-offset-4 transition font-medium">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-6">
          
          {/* ПОИСК: теперь он работает! */}
          <div className="relative hidden lg:block">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)} // Передаем текст в стор
              placeholder="What are you looking for?" 
              className="bg-gray-100 rounded py-2 px-4 pr-10 text-sm focus:outline-none w-64 border border-transparent focus:border-gray-300 transition"
            />
            <Search className="absolute right-3 top-2 w-5 h-5 text-gray-500 cursor-pointer" />
          </div>

          <div className="flex items-center gap-4">
            <Heart className="w-6 h-6 cursor-pointer hover:text-[#DB4444] transition" />
            
            <Link to="/cart" className="relative cursor-pointer group flex items-center">
               <ShoppingCart className="w-6 h-6 group-hover:text-[#DB4444] transition" />
               {totalItems > 0 && (
                 <span className="absolute -top-2 -right-2 bg-[#DB4444] text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center font-bold">
                   {totalItems}
                 </span>
               )}
            </Link>

            {/* МЕНЮ ПРОФИЛЯ */}
            <div className="relative">
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className={`p-1 rounded-full transition ${isProfileOpen ? 'bg-[#DB4444] text-white' : 'hover:bg-gray-100'}`}
              >
                <User className="w-6 h-6 cursor-pointer" />
              </button>

              {isProfileOpen && (
                <div 
                  className="absolute right-0 mt-2 w-56 bg-black/80 backdrop-blur-md text-white rounded-md py-4 z-50 shadow-xl"
                  onMouseLeave={() => setIsProfileOpen(false)} // Закрываем, когда уводим мышку
                >
                  {profileMenu.map((item) => (
                    <Link 
                      to={item.path} 
                      key={item.name} 
                      className="flex items-center gap-4 px-4 py-2 hover:bg-white/10 cursor-pointer transition text-sm"
                    >
                      {item.icon}
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;