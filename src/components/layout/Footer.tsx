import { Send, Globe, MessageCircle, Share2, Info } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-6 mt-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-bold">Exclusive</h2>
          <h3 className="text-xl font-medium">Subscribe</h3>
          <p className="text-sm text-gray-300">Get 10% off your first order</p>
          <div className="relative mt-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-black border-2 border-white rounded px-4 py-2 w-full text-sm focus:outline-none focus:border-red-500 transition"
            />
            <button className="absolute right-3 top-2.5">
              <Send size={18} />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-medium">Support</h3>
          <p className="text-sm text-gray-300">111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
          <p className="text-sm text-gray-300">exclusive@gmail.com</p>
          <p className="text-sm text-gray-300">+88015-88888-9999</p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-medium">Account</h3>
          <ul className="flex flex-col gap-3 text-sm text-gray-300">
            <li className="hover:text-white cursor-pointer transition">My Account</li>
            <li className="hover:text-white cursor-pointer transition">Login / Register</li>
            <li className="hover:text-white cursor-pointer transition">Cart</li>
            <li className="hover:text-white cursor-pointer transition">Wishlist</li>
            <li className="hover:text-white cursor-pointer transition">Shop</li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-medium">Quick Link</h3>
          <ul className="flex flex-col gap-3 text-sm text-gray-300">
            <li className="hover:text-white cursor-pointer transition">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer transition">Terms Of Use</li>
            <li className="hover:text-white cursor-pointer transition">FAQ</li>
            <li className="hover:text-white cursor-pointer transition">Contact</li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-medium">Download App</h3>
          <p className="text-xs text-gray-400 font-medium">Save $3 with App New User Only</p>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-white p-1">
               <div className="w-full h-full border-2 border-black flex items-center justify-center text-black text-[10px] text-center font-bold">QR CODE</div>
            </div>
            <div className="flex flex-col gap-2">
               <div className="bg-black border border-gray-500 rounded px-2 py-1 flex items-center gap-2 cursor-pointer">
                  <div className="text-[8px]">Download on the</div>
                  <div className="text-[10px] font-bold">App Store</div>
               </div>
               <div className="bg-black border border-gray-500 rounded px-2 py-1 flex items-center gap-2 cursor-pointer">
                  <div className="text-[8px]">GET IT ON</div>
                  <div className="text-[10px] font-bold">Google Play</div>
               </div>
            </div>
          </div>
          
          <div className="flex gap-6 mt-4">
            <Globe size={24} className="cursor-pointer hover:text-red-500 transition" />
            <MessageCircle size={24} className="cursor-pointer hover:text-red-500 transition" />
            <Share2 size={24} className="cursor-pointer hover:text-red-500 transition" />
            <Info size={24} className="cursor-pointer hover:text-red-500 transition" />
          </div>
        </div>
      </div>

      <div className="mt-16 border-t border-gray-800 pt-4 text-center text-gray-500 text-sm">
        © Copyright Rimel 2022. All right reserved
      </div>
    </footer>
  );
};

export default Footer;