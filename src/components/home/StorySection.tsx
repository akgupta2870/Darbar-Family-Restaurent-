import React, { useState } from 'react';
import { Calendar, UtensilsCrossed, Coffee, Award, Users } from 'lucide-react';
import { darbarInteriorImg, darbarFeastImg } from '../../data/mockData';
import { RESTAURANT_CONFIG } from '../../config/restaurantConfig';
import { ReservationModal } from './ReservationModal';

export const StorySection: React.FC = () => {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  return (
    <div className="py-12 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="darbar-ornament text-xs font-semibold tracking-[0.2em] text-[#b87d14]">
          ABOUT US
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2c1d13] tracking-tight [text-wrap:balance]">
          Where Taste Meets Royalty
        </h1>
        <p className="text-sm sm:text-base text-[#5c4636] leading-relaxed">
          Darbar Cafe &amp; Restaurant is a warm, modern Indian family restaurant where classic flavours meet genuine hospitality. Whether you are joining us with parents, children, friends, or colleagues, every dish is prepared fresh to bring comfort and joy to your table.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#e5d8c5] shadow-sm shadow-[#2c1d13]/5 relative min-h-[300px] bg-[#f2eadc]">
          <img
            src={darbarInteriorImg}
            alt="Darbar Cafe and Restaurant Family Dining Hall"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#24170f]/75 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="text-xs text-[#f5dba0] font-medium">
              {RESTAURANT_CONFIG.name}
            </div>
            <h2 className="text-2xl font-serif font-bold text-white mt-1">
              Classic Flavours &amp; Warm Family Hospitality
            </h2>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#e5d8c5] bg-white shadow-sm shadow-[#2c1d13]/5 flex flex-col justify-between">
          <div className="relative flex-1 min-h-[260px] bg-[#f2eadc]">
            <img
              src={darbarFeastImg}
              alt="Darbar Family Feast Table"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 border-t border-[#ece1cf] flex items-center justify-between gap-4">
            <div>
              <div className="text-base font-serif font-bold text-[#2c1d13]">
                Reserve a Family Table
              </div>
              <div className="text-xs text-[#5c4636]">
                Private cabins &amp; celebrations
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsReservationOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Table</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { icon: UtensilsCrossed, title: 'Fine Family Dining', desc: 'Royal curries, biryanis & slow-cooked Mandi' },
          { icon: Coffee, title: 'Café Favourites', desc: 'Momos, pizza, pasta, sandwiches & desserts' },
          { icon: Award, title: 'Quality & Hygiene', desc: 'Fresh spices & daily preparation you can trust' },
          { icon: Users, title: 'Welcoming Ambience', desc: 'Comfortable seating for every generation' },
        ].map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div key={pillar.title} className="p-6 rounded-2xl bg-white border border-[#e5d8c5] shadow-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#fdf3dc] border border-[#e6cf98] flex items-center justify-center text-[#b87d14]">
                <Icon className="w-5 h-5" />
              </div>
              <div className="font-serif font-bold text-[#2c1d13] text-base">{pillar.title}</div>
              <div className="text-xs text-[#5c4636] leading-relaxed">{pillar.desc}</div>
            </div>
          );
        })}
      </div>

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </div>
  );
};
