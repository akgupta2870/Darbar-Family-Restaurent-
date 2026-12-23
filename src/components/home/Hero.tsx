import React, { useState } from 'react';
import { UtensilsCrossed, Calendar, ArrowRight, MessageCircle } from 'lucide-react';
import { heroImg, darbarFeastImg } from '../../data/mockData';
import { RESTAURANT_CONFIG } from '../../config/restaurantConfig';
import { NotificationService } from '../../services/notificationService';
import { ReservationModal } from './ReservationModal';

interface HeroProps {
  onOrderNow: () => void;
  onViewMenu: () => void;
  onSeeAllOffers: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOrderNow, onViewMenu }) => {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const whatsappUrl = NotificationService.generateWhatsAppOrderUrl(
    RESTAURANT_CONFIG.whatsappNumber
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#faf4e8] via-[#fdfbf7] to-[#fdfbf7] border-b border-[#e5d8c5] py-10 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Welcoming Family Restaurant Headline & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center justify-center lg:justify-start">
              <span className="darbar-ornament text-xs font-semibold tracking-[0.18em] text-[#b87d14]">
                {RESTAURANT_CONFIG.tagline}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-serif font-bold tracking-tight text-[#2c1d13] leading-[1.12] [text-wrap:balance]">
              Welcome to Darbar <span className="text-[#b87d14]">Cafe &amp; Restaurant</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5c4636] max-w-xl mx-auto lg:mx-0 leading-relaxed">
              A warm Indian family restaurant where delicious flavours meet heartfelt hospitality. Explore our full menu — from Special Mandi and Tandoori Kababs to curries, biryanis, momos, and pizzas — and order easily on WhatsApp.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={onOrderNow}
                className="px-7 py-3.5 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap"
              >
                <UtensilsCrossed className="w-4 h-4" />
                <span>Order Your Favourite Food</span>
              </button>

              <button
                type="button"
                onClick={onViewMenu}
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#faf5ea] border border-[#d8c8ae] hover:border-[#b87d14] text-[#2c1d13] font-semibold text-sm transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap shadow-xs"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4 text-[#b87d14]" />
              </button>

              <button
                type="button"
                onClick={() => setIsReservationOpen(true)}
                className="px-5 py-3.5 rounded-xl text-[#7a5210] hover:text-[#2c1d13] hover:bg-[#f2eadc]/60 font-semibold text-sm transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve Family Table</span>
              </button>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs sm:text-sm text-[#5c4636] border-t border-[#e8dcc8]">
              <span>Family Dining Experience</span>
              <span aria-hidden="true">·</span>
              <span>25 Menu Categories</span>
              <span aria-hidden="true">·</span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp {RESTAURANT_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right: Warm Restaurant & Family Feast Photography */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
            <div className="sm:col-span-12 rounded-2xl overflow-hidden border border-[#e5d8c5] bg-[#f2eadc] shadow-md shadow-[#2c1d13]/10 relative min-h-[260px] sm:min-h-[320px]">
              <img
                src={heroImg}
                alt="Warm Indian dining spread at Darbar Cafe and Restaurant"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2c1d13]/65 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <div className="text-xs font-medium text-[#f5dba0]">Freshly Prepared Every Day</div>
                <div className="text-lg sm:text-xl font-serif font-bold mt-0.5">
                  Good Food · Warm Hospitality · Family Comfort
                </div>
              </div>
            </div>

            <div className="hidden sm:block sm:col-span-12 rounded-2xl overflow-hidden border border-[#e5d8c5] bg-[#f2eadc] shadow-sm shadow-[#2c1d13]/5 relative h-44">
              <img
                src={darbarFeastImg}
                alt="Family feast dining table at Darbar"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </section>
  );
};
