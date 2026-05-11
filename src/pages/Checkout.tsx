import React from 'react';
import { useCartStore } from '../store/useCartStore';

const Checkout = () => {
  const { cart, getCartTotal } = useCartStore();
  const subtotal = getCartTotal();

  return (
    <div className="py-20">
      {/* Хлебные крошки */}
      <div className="text-sm text-gray-500 mb-10">
        Account / My Account / CheckOut
      </div>

      <h2 className="text-4xl font-medium mb-10">Billing Details</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Левая колонка: Форма */}
        <form className="flex flex-col gap-8">
          {[
            { label: 'First Name*', type: 'text' },
            { label: 'Street Address*', type: 'text' },
            { label: 'Town/City*', type: 'text' },
            { label: 'Phone Number*', type: 'tel' },
            { label: 'Email Address*', type: 'email' },
          ].map((field) => (
            <div key={field.label} className="flex flex-col gap-2">
              <label className="text-gray-400 text-sm">{field.label}</label>
              <input 
                type={field.type} 
                className="bg-[#F5F5F5] p-3 rounded outline-none focus:ring-1 ring-[#DB4444]" 
                required
              />
            </div>
          ))}
        </form>

        {/* Правая колонка: Итог заказа */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-12 h-12 object-contain" />
                  <span className="text-sm">{item.name}</span>
                </div>
                <span>${item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 border-t border-gray-300 pt-4">
            <div className="flex justify-between border-b border-gray-300 pb-3">
              <span>Subtotal:</span>
              <span>${subtotal}</span>
            </div>
            <div className="flex justify-between border-b border-gray-300 pb-3">
              <span>Shipping:</span>
              <span className="text-green-600">Free</span>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span>${subtotal}</span>
            </div>
          </div>

          <button className="bg-[#DB4444] text-white py-4 rounded font-medium hover:bg-[#c33a3a] transition">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;