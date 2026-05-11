import { Smartphone, Monitor, Watch, Camera, Headphones, Gamepad } from 'lucide-react';

const categories = [
  { id: 1, name: "Phones", icon: Smartphone },
  { id: 2, name: "Computers", icon: Monitor },
  { id: 3, name: "SmartWatch", icon: Watch },
  { id: 4, name: "Camera", icon: Camera, active: true }, // Сделаем одну активной для примера
  { id: 5, name: "Headphones", icon: Headphones },
  { id: 6, name: "Gaming", icon: Gamepad },
];

const Categories = () => {
  return (
    <section className="mt-20 mb-10 border-b border-gray-200 pb-16">
      {/* Заголовок-ярлык */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-5 h-10 bg-[#DB4444] rounded"></div>
        <span className="text-[#DB4444] font-bold">Categories</span>
      </div>

      <div className="flex justify-between items-end mb-10">
        <h2 className="text-4xl font-bold tracking-wider">Browse By Category</h2>
        {/* Стрелочки навигации (просто верстка) */}
        <div className="flex gap-2">
          <button className="bg-[#F5F5F5] p-3 rounded-full hover:bg-gray-200 transition">←</button>
          <button className="bg-[#F5F5F5] p-3 rounded-full hover:bg-gray-200 transition">→</button>
        </div>
      </div>

      {/* Сетка категорий */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
        {categories.map((cat) => (
          <div 
            key={cat.id}
            className={`
              group border border-gray-300 rounded flex flex-col items-center justify-center py-6 gap-4 
              transition-all duration-300 cursor-pointer
              hover:bg-[#DB4444] hover:border-[#DB4444]
            `}
          >
            <cat.icon 
              size={56} 
              strokeWidth={1} 
              className="group-hover:text-white transition-colors duration-300" 
            />
            <span className="font-medium group-hover:text-white transition-colors duration-300">
              {cat.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;