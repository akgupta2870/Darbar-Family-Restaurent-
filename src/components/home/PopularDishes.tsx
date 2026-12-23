import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MenuItem } from '../../types';
import { FoodCard } from '../menu/FoodCard';

interface PopularDishesProps {
  items: MenuItem[];
  onSelectForDetails: (item: MenuItem) => void;
  onViewMenu: () => void;
}

export const PopularDishes: React.FC<PopularDishesProps> = ({
  items,
  onSelectForDetails,
  onViewMenu,
}) => {
  const popularIds = [
    'mcc-butter-masala',
    'mcv-paneer-butter-masala',
    'biryani-chicken-dum',
    'brd-garlic-naan',
    'tv-paneer-tikka',
    'momo-paneer-kurkure',
    'pizza-chicken-tikka',
    'des-brownie-ice-cream',
  ];

  const popularList: MenuItem[] = [];
  popularIds.forEach((id) => {
    const found = items.find((i) => i.id === id);
    if (found) popularList.push(found);
  });

  if (popularList.length < 4) {
    items.forEach((i) => {
      if (popularList.length < 4 && !popularList.includes(i)) {
        popularList.push(i);
      }
    });
  }

  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-[#b87d14] mb-1">
            Loved by Families
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2c1d13]">
            Popular Dishes
          </h2>
          <p className="text-sm text-[#5c4636] mt-1">
            Comforting classics and guest favourites ordered every day at Darbar.
          </p>
        </div>

        <button
          type="button"
          onClick={onViewMenu}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#b87d14] hover:text-[#9f6a0e] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
        >
          <span>Explore full menu</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {popularList.slice(0, 8).map((item) => (
          <FoodCard
            key={item.id}
            item={item}
            onSelectForDetails={onSelectForDetails}
          />
        ))}
      </div>

      <div className="mt-10 text-center">
        <button
          type="button"
          onClick={onViewMenu}
          className="px-7 py-3 rounded-xl bg-white border border-[#c99732] hover:bg-[#b87d14] text-[#2c1d13] hover:text-white font-semibold text-sm transition-colors cursor-pointer shadow-xs"
        >
          Browse All {items.length} Dishes
        </button>
      </div>
    </section>
  );
};
