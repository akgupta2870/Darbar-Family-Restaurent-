import React from 'react';
import { Clock, Plus } from 'lucide-react';
import { MenuItem } from '../../types';
import { useCart } from '../../context/CartContext';
import { useOrder } from '../../context/OrderContext';

interface TodaySpecialProps {
  items: MenuItem[];
  onSelectForDetails: (item: MenuItem) => void;
  onViewMenu: () => void;
}

export const TodaySpecial: React.FC<TodaySpecialProps> = ({
  items,
  onSelectForDetails,
}) => {
  const { addToCart } = useCart();
  const { showToast } = useOrder();

  const specialItem =
    items.find((i) => i.id === 'mandi-mutton-raan') ||
    items.find((i) => i.id === 'mandi-chicken-alfaham') ||
    items[0];

  if (!specialItem) return null;

  const handleQuickAdd = () => {
    const defaultPortion =
      specialItem.portions && specialItem.portions.length > 0
        ? specialItem.portions[0]
        : undefined;
    addToCart(specialItem, 1, [], '', defaultPortion);
    showToast('Added to Cart', `${specialItem.name} added to your order`, 'success');
  };

  return (
    <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white border border-[#e5d8c5] rounded-2xl overflow-hidden shadow-sm shadow-[#2c1d13]/5">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div
            onClick={() => onSelectForDetails(specialItem)}
            className="md:col-span-6 relative aspect-[4/3] md:aspect-auto min-h-[280px] bg-[#f2eadc] overflow-hidden cursor-pointer group"
          >
            <img
              src={specialItem.image}
              alt={specialItem.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="md:col-span-6 p-6 sm:p-10 flex flex-col justify-center space-y-4">
            <div className="text-xs font-semibold text-[#b87d14]">
              Signature Family Platter
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2c1d13]">
              {specialItem.name}
            </h2>
            {specialItem.description && (
              <p className="text-sm text-[#5c4636] leading-relaxed">
                {specialItem.description}
              </p>
            )}
            <div className="flex items-center gap-4 pt-1">
              <span className="text-2xl font-bold font-mono tabular-nums text-[#2c1d13]">
                ₹{specialItem.price}
              </span>
              {specialItem.preparationTimeLabel && (
                <span className="inline-flex items-center gap-1.5 text-xs text-[#755c47]">
                  <Clock className="w-3.5 h-3.5 text-[#b87d14]" />
                  {specialItem.preparationTimeLabel}
                </span>
              )}
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleQuickAdd}
                className="px-6 py-3 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Add to Order</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
