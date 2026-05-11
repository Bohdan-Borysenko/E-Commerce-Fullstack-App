import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopHeader from "./components/layout/TopHeader";
import Navbar from "./components/layout/Navbar";
import CategorySidebar from "./components/layout/CategorySidebar";
import HeroBanner from "./components/common/HeroBanner";
import FlashSales from "./components/sections/FlashSales";
import Categories from "./components/sections/Categories";
import Footer from "./components/layout/Footer";
import { Toaster } from 'react-hot-toast'; 
import Cart from './pages/Cart';
import Checkout from './pages/Checkout'; 
import SignUp from './pages/SignUp';
import ProductDetails from './pages/ProductDetails';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white">
        <Toaster position="top-right" />
        <TopHeader />
        <Navbar />
        
        <main className="max-w-7xl mx-auto px-4 flex-grow w-full">
          <Routes>
            <Route path="/" element={
              <>
                <div className="grid grid-cols-1 md:grid-cols-[250px_minmax(0,1fr)] mb-10 border-t border-gray-100">
                  <CategorySidebar />
                  <div className="min-w-0 md:pl-10 pt-10">
                    <HeroBanner />
                  </div>
                </div>
                <FlashSales />
                <Categories />
              </>
            } />

            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/signup" element={<SignUp />} />
            {/* Динамический роут для страницы товара */}
            <Route path="/product/:id" element={<ProductDetails />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;