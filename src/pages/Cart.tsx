import { useCartStore } from '../store/useCartStore';
import { Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
  // 1. Обновляем деструктуризацию (используем новые имена из стора)
  const { 
    cart, 
    removeItem, 
    addToCart, 
    decrementQuantity, 
    clearCart, 
    getCartTotal 
  } = useCartStore();

  // Итоговую сумму теперь берем напрямую из стора
  const subtotal = getCartTotal();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-6">
        <h2 className="text-3xl font-bold">Your Cart is Empty</h2>
        <Link to="/" className="bg-[#DB4444] text-white px-10 py-4 rounded hover:bg-[#c33a3a] transition">
          Return To Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="py-10">
      <div className="text-sm text-gray-500 mb-10">
        Home / <span className="text-black">Cart</span>
      </div>

      <div className="grid grid-cols-4 bg-white shadow-sm p-6 rounded mb-10 font-medium">
        <div>Product</div>
        <div>Price</div>
        <div>Quantity</div>
        <div className="text-right">Subtotal</div>
      </div>

      <div className="flex flex-col gap-6 mb-10">
        {cart.map((item) => (
          <div key={item.id} className="grid grid-cols-4 items-center bg-white shadow-sm p-6 rounded relative group">
            <div className="flex items-center gap-4">
               {/* Используем removeItem вместо removeFromCart */}
               <button 
                onClick={() => removeItem(item.id)}
                className="absolute top-4 left-4 bg-[#DB4444] text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition z-10"
               >
                <Trash2 size={12} />
               </button>
               <img src={item.image} alt={item.name} className="w-12 h-12 object-contain" />
               <span className="font-medium text-sm truncate">{item.name}</span>
            </div>
            
            <div>${item.price}</div>

            <div className="flex items-center border border-gray-300 rounded w-20 px-2 py-1 justify-between">
              <span className="tabular-nums">{item.quantity}</span>
              <div className="flex flex-col">
                {/* Плюс — это addToCart */}
                <button 
                  onClick={() => addToCart(item)} 
                  className="hover:text-[#DB4444]"
                >
                  <ChevronUp size={14} />
                </button>
                {/* Минус — это decrementQuantity */}
                <button 
                  onClick={() => decrementQuantity(item.id)}
                  className="hover:text-[#DB4444]"
                >
                  <ChevronDown size={14} />
                </button>
              </div>
            </div>

            <div className="text-right font-medium">${item.price * item.quantity}</div>
          </div>
        ))}
      </div>

      <div className="flex justify-between mb-10">
        <Link to="/" className="border border-gray-400 px-10 py-4 rounded font-medium hover:bg-gray-50 transition">
          Return To Shop
        </Link>
        <button 
          onClick={clearCart}
          className="border border-gray-400 px-10 py-4 rounded font-medium hover:bg-gray-50 transition"
        >
          Clear Cart
        </button>
      </div>

      <div className="flex justify-end">
        <div className="border-2 border-black rounded p-8 w-full max-w-md">
          <h3 className="text-xl font-bold mb-6">Cart Total</h3>
          <div className="flex justify-between border-b border-gray-300 pb-4 mb-4">
            <span>Subtotal:</span>
            <span>${subtotal}</span>
          </div>
          <div className="flex justify-between border-b border-gray-300 pb-4 mb-4">
            <span>Shipping:</span>
            <span className="text-green-600">Free</span>
          </div>
          <div className="flex justify-between mb-8 font-bold">
            <span>Total:</span>
            <span>${subtotal}</span>
          </div>
          {/* Ссылка на оформление заказа */}
          <Link 
            to="/checkout" 
            className="block text-center w-full bg-[#DB4444] text-white py-4 rounded hover:bg-[#c33a3a] transition font-medium"
          >
            Process to checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;