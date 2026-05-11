import { ChevronRight } from 'lucide-react';

const CategorySidebar = () => {
  const categories = [
    "Woman's Fashion", "Men's Fashion", "Electronics", "Home & Lifestyle",
    "Medicine", "Sports & Outdoor", "Baby's & Toys", "Groceries & Pets", "Health & Beauty"
  ];

  return (
    <aside className="border-r border-gray-200 pt-10 pr-4 hidden md:block">
      <ul className="space-y-4">
        {categories.map((cat, index) => (
          <li key={index} className="flex justify-between items-center cursor-pointer hover:text-primary transition text-sm">
            {cat}
            {(index === 0 || index === 1) && <ChevronRight className="w-4 h-4" />}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default CategorySidebar;