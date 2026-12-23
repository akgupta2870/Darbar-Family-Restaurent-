import React from 'react';
import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../../config/restaurantConfig';
import { NotificationService } from '../../services/notificationService';
import { darbarInteriorImg } from '../../data/mockData';

export const RestaurantInfo: React.FC = () => {
  const whatsappUrl = NotificationService.generateWhatsAppOrderUrl(
    RESTAURANT_CONFIG.whatsappNumber,
    undefined,
    'Hi! I would like to reserve a family table or place a food order.'
  );

  return (
    <section id="location" className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="text-xs font-semibold text-[#b87d14] mb-1">
          Warm Welcome Awaits
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2c1d13]">
          Visit Darbar Cafe &amp; Restaurant
        </h2>
        <p className="text-sm text-[#5c4636] mt-1">
          Dine in with family, pick up takeaway, or order directly on WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        <div className="md:col-span-5 bg-white border border-[#e5d8c5] rounded-2xl p-6 sm:p-8 shadow-sm shadow-[#2c1d13]/5 flex flex-col justify-between space-y-6">
          <div className="space-y-5 text-sm text-[#5c4636]">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#b87d14] shrink-0 mt-1" />
              <div className="text-[#2c1d13] font-medium leading-relaxed">
                {RESTAURANT_CONFIG.address}, {RESTAURANT_CONFIG.city}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#b87d14] shrink-0 mt-1" />
              <div>
                <div className="text-xs text-[#755c47]">Monday – Thursday</div>
                <div className="text-[#2c1d13] font-medium mt-0.5">
                  {RESTAURANT_CONFIG.openingHoursWeekday}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#b87d14] shrink-0 mt-1" />
              <div>
                <div className="text-xs text-[#755c47]">Friday – Sunday</div>
                <div className="text-[#2c1d13] font-medium mt-0.5">
                  {RESTAURANT_CONFIG.openingHoursWeekend}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#b87d14] shrink-0 mt-1" />
              <a
                href={`tel:${RESTAURANT_CONFIG.phoneRaw}`}
                className="text-[#2c1d13] font-mono font-semibold hover:text-[#b87d14] transition-colors"
              >
                {RESTAURANT_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href={`tel:${RESTAURANT_CONFIG.phoneRaw}`}
              className="flex-1 py-3 px-4 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call Restaurant</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Order</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-7 bg-white border border-[#e5d8c5] rounded-2xl overflow-hidden shadow-sm shadow-[#2c1d13]/5 relative min-h-[260px]">
          <img
            src={darbarInteriorImg}
            alt="Darbar Cafe and Restaurant Dining Hall"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover min-h-[260px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#24170f]/75 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-6 right-6">
            <div className="text-xs text-[#f5dba0] font-medium">
              {RESTAURANT_CONFIG.tagline}
            </div>
            <div className="text-xl font-serif font-bold text-white mt-1">
              Comfortable Family Dining &amp; Warm Hospitality
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
