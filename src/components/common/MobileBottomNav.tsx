import React from 'react';
import { Home, UtensilsCrossed, Tag, Clock, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

interface MobileBottomNavProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ currentView, onNavigate }) => {
  const { totalItemsCount, setIsCartOpen } = useCart();

  const linkClass = (active: boolean) =>
    `flex flex-col items-center justify-center w-14 py-1 text-[10px] font-medium transition-colors cursor-pointer ${
      active ? 'text-[#b87d14] font-semibold' : 'text-[#5c4636] hover:text-[#2c1d13]'
    }`;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#fdfbf7]/95 backdrop-blur-md border-t border-[#e5d8c5] px-2 flex items-center justify-around h-14 shadow-lg shadow-[#2c1d13]/5">
      <button type="button" onClick={() => onNavigate('home')} className={linkClass(currentView === 'home')}>
        <Home className="w-4 h-4 mb-0.5" />
        <span>Home</span>
      </button>

      <button type="button" onClick={() => onNavigate('menu')} className={linkClass(currentView === 'menu')}>
        <UtensilsCrossed className="w-4 h-4 mb-0.5" />
        <span>Menu</span>
      </button>

      <button type="button" onClick={() => onNavigate('offers')} className={linkClass(currentView === 'offers')}>
        <Tag className="w-4 h-4 mb-0.5" />
        <span>Offers</span>
      </button>

      <button type="button" onClick={() => onNavigate('track')} className={linkClass(currentView === 'track')}>
        <Clock className="w-4 h-4 mb-0.5" />
        <span>Orders</span>
      </button>

      <button
        type="button"
        onClick={() => setIsCartOpen(true)}
        className="flex flex-col items-center justify-center w-14 py-1 text-[10px] font-medium text-[#5c4636] hover:text-[#b87d14] relative cursor-pointer"
      >
        <div className="relative">
          <ShoppingBag className="w-4 h-4 mb-0.5" />
          {totalItemsCount > 0 && (
            <span className="absolute -top-1.5 -right-2.5 bg-[#b87d14] text-white text-[9px] font-bold font-mono tabular-nums px-1 rounded">
              {totalItemsCount}
            </span>
          )}
        </div>
        <span>Cart</span>
      </button>
    </nav>
  );
};
