import React from 'react';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../../config/restaurantConfig';
import { NotificationService } from '../../services/notificationService';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const whatsappUrl = NotificationService.generateWhatsAppOrderUrl(RESTAURANT_CONFIG.whatsappNumber);

  return (
    <footer className="bg-[#f2eadc] text-[#5c4636] text-xs pb-20 md:pb-10 border-t border-[#e0d1ba]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 items-start">
          {/* Brand */}
          <div className="space-y-2.5">
            <h3 className="text-2xl font-serif font-bold tracking-[0.08em] text-[#2c1d13]">
              DARBAR
            </h3>
            <div className="text-[11px] font-semibold tracking-[0.12em] text-[#b87d14]">
              Cafe &amp; Restaurant
            </div>
            <p className="text-xs text-[#5c4636] pt-1 leading-relaxed">
              {RESTAURANT_CONFIG.tagline}. A welcoming family restaurant serving freshly prepared Indian delicacies, tandoor specials, and warm hospitality.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2.5">
            <div className="font-semibold text-[#2c1d13] text-xs">Explore</div>
            <ul className="space-y-2">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className="hover:text-[#b87d14] transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('menu')} className="hover:text-[#b87d14] transition-colors cursor-pointer">
                  Full Menu
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('offers')} className="hover:text-[#b87d14] transition-colors cursor-pointer">
                  Family Offers
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('track')} className="hover:text-[#b87d14] transition-colors cursor-pointer">
                  Orders &amp; History
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('story')} className="hover:text-[#b87d14] transition-colors cursor-pointer">
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-2.5">
            <div className="font-semibold text-[#2c1d13] text-xs">Location &amp; Contact</div>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#b87d14] shrink-0 mt-0.5" />
              <span>{RESTAURANT_CONFIG.address}, {RESTAURANT_CONFIG.city}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#b87d14] shrink-0" />
              <a href={`tel:${RESTAURANT_CONFIG.phoneRaw}`} className="hover:text-[#b87d14] font-mono text-[#2c1d13] font-medium">
                {RESTAURANT_CONFIG.phoneDisplay}
              </a>
            </div>
            <div className="pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-2">
            <div className="font-semibold text-[#2c1d13] text-xs">Restaurant Hours</div>
            <div className="flex items-start gap-2">
              <Clock className="w-3.5 h-3.5 text-[#b87d14] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div>Mon – Thu: <span className="text-[#2c1d13] font-medium">{RESTAURANT_CONFIG.openingHoursWeekday}</span></div>
                <div>Fri – Sun: <span className="text-[#2c1d13] font-medium">{RESTAURANT_CONFIG.openingHoursWeekend}</span></div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#e0d1ba] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#755c47]">
          <div>© {new Date().getFullYear()} {RESTAURANT_CONFIG.name}. All rights reserved.</div>
          <div>Direct Ordering via WhatsApp</div>
        </div>
      </div>
    </footer>
  );
};
