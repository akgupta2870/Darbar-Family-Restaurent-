import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onOpenReservation?: () => void;
  onOpenNextJsInfo?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const { totalItemsCount, setIsCartOpen } = useCart();

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'offers', label: 'Offers' },
    { id: 'track', label: 'Orders' },
    { id: 'story', label: 'About' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#fdfbf7]/95 backdrop-blur-md border-b border-[#e5d8c5] shadow-xs shadow-[#2c1d13]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line warm family restaurant wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-serif font-bold text-xl sm:text-2xl tracking-[0.1em] text-[#2c1d13] hover:text-[#b87d14] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          DARBAR
        </button>

        {/* Zone 2: Concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#b87d14] font-semibold'
                    : 'text-[#5c4636] hover:text-[#2c1d13]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#b87d14] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary Cart CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping cart"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart</span>
            {totalItemsCount > 0 && (
              <span className="bg-white text-[#2c1d13] text-[11px] font-mono tabular-nums font-bold px-1.5 py-0.5 rounded">
                {totalItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
