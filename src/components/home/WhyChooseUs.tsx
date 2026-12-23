import React from 'react';
import { UtensilsCrossed, Coffee, Award, Users } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../../config/restaurantConfig';

export const WhyChooseUs: React.FC = () => {
  const items = [
    {
      icon: UtensilsCrossed,
      title: 'Authentic Indian Taste',
      desc: 'Classic flavours prepared with fresh whole spices, slow-cooked gravies, and traditional recipes.',
    },
    {
      icon: Users,
      title: 'Family-Friendly Dining',
      desc: 'Comfortable seating and welcoming hospitality for parents, children, friends, and celebrations.',
    },
    {
      icon: Coffee,
      title: 'Cafe & All-Age Menu',
      desc: 'From rich curries and mandi to momos, pizzas, pastas, sandwiches, and warm desserts.',
    },
    {
      icon: Award,
      title: 'Honest Quality & Value',
      desc: 'Generous portions, hygienic kitchen standards, and transparent menu prices you can trust.',
    },
  ];

  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="text-xs font-semibold text-[#b87d14] mb-1">
          {RESTAURANT_CONFIG.tagline}
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2c1d13]">
          Why Families Love Darbar
        </h2>
      </div>

      <div className="bg-white border border-[#e5d8c5] rounded-2xl p-6 sm:p-8 shadow-sm shadow-[#2c1d13]/5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x divide-[#ece1cf]">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className={`${idx > 0 ? 'lg:pl-6' : ''} space-y-3`}>
                <div className="w-11 h-11 rounded-xl bg-[#fdf3dc] border border-[#e6cf98] flex items-center justify-center text-[#b87d14]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-serif font-bold text-[#2c1d13]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5c4636] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
