import React, { useState } from 'react';
import { Plus, Minus, Clock, UtensilsCrossed, Check } from 'lucide-react';
import { MenuItem, PortionOption } from '../../types';
import { useCart } from '../../context/CartContext';
import { useOrder } from '../../context/OrderContext';

interface FoodCardProps {
  item: MenuItem;
  onSelectForDetails: (item: MenuItem) => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({ item, onSelectForDetails }) => {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const { showToast } = useOrder();

  const hasPortions = Boolean(item.portions && item.portions.length > 0);
  const [selectedPortionId, setSelectedPortionId] = useState<string>(
    hasPortions ? item.portions![0].id : ''
  );
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const activePortion: PortionOption | undefined = hasPortions
    ? item.portions!.find((p) => p.id === selectedPortionId) || item.portions![0]
    : undefined;

  const displayPrice = activePortion ? activePortion.price : item.price;

  // Match exact variant (item + selected portion) in cart
  const matchingCartEntry = cartItems.find(
    (ci) =>
      ci.menuItem.id === item.id &&
      (ci.selectedPortion?.id || '') === (activePortion?.id || '') &&
      (!ci.selectedAddOns || ci.selectedAddOns.length === 0) &&
      !(ci.specialInstructions || '').trim()
  );

  const qtyInCart = matchingCartEntry?.quantity || 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!item.isAvailable) return;
    addToCart(item, 1, [], '', activePortion);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 700);
    showToast(
      'Added to Cart',
      `${item.name}${activePortion ? ` (${activePortion.label})` : ''} — ₹${displayPrice}`,
      'success'
    );
  };

  const handleInc = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!matchingCartEntry) return;
    updateQuantity(matchingCartEntry.id, matchingCartEntry.quantity + 1);
  };

  const handleDec = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!matchingCartEntry) return;
    updateQuantity(matchingCartEntry.id, matchingCartEntry.quantity - 1);
  };

  return (
    <article
      onClick={() => onSelectForDetails(item)}
      className="group bg-white border border-[#e5d8c5] hover:border-[#c99732] rounded-2xl overflow-hidden shadow-xs hover:shadow-md shadow-[#2c1d13]/5 transition-all duration-200 cursor-pointer flex flex-col justify-between"
    >
      <div>
        {/* Image Frame (4:3 uniform aspect) */}
        <div className="relative aspect-[4/3] w-full bg-[#f2eadc] overflow-hidden">
          {!imgError && item.image ? (
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#f8f3ea] to-[#ede2cf] text-[#b87d14] p-4 text-center">
              <UtensilsCrossed className="w-7 h-7 mb-1.5" />
              <span className="text-xs font-serif text-[#2c1d13] line-clamp-2">{item.name}</span>
            </div>
          )}

          {/* Measured bottom scrim for readable metadata */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#24170f]/60 via-transparent to-transparent" />

          {/* Standard Veg / Non-Veg Symbol */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span
              className={`w-4 h-4 rounded-xs border flex items-center justify-center bg-white/95 shadow-xs ${
                item.type === 'veg' ? 'border-[#15803d]' : 'border-[#b91c1c]'
              }`}
              title={item.type === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  item.type === 'veg' ? 'bg-[#15803d]' : 'bg-[#b91c1c]'
                }`}
              />
            </span>
          </div>

          {/* Unboxed metadata along bottom of image */}
          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-white">
            <span className="truncate font-medium text-[#fdf3dc]">
              {item.portionNote || (item.subGroup ? item.subGroup : item.category)}
            </span>
            {item.preparationTimeLabel && (
              <span className="inline-flex items-center gap-1 shrink-0 font-mono text-[10px] text-white">
                <Clock className="w-3 h-3 text-[#f0cb72]" />
                {item.preparationTimeLabel}
              </span>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif font-bold text-[#2c1d13] text-base leading-snug group-hover:text-[#b87d14] transition-colors">
              {item.name}
            </h3>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-[#755c47]">
            <span>{item.type === 'veg' ? 'Veg' : 'Non-Veg'}</span>
            <span aria-hidden="true">·</span>
            <span className={item.isAvailable ? 'text-emerald-700 font-medium' : 'text-rose-700 font-medium'}>
              {item.isAvailable ? 'Available' : 'Unavailable'}
            </span>
            {item.isMadeToOrder && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#b87d14] font-medium">Made to Order</span>
              </>
            )}
          </div>

          {item.description && (
            <p className="text-xs text-[#5c4636] line-clamp-2 leading-relaxed">
              {item.description}
            </p>
          )}

          {/* Inline Portion Selector */}
          {hasPortions && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="pt-1 flex flex-wrap gap-1.5"
            >
              {item.portions!.map((portion) => {
                const isSelected = activePortion?.id === portion.id;
                return (
                  <button
                    key={portion.id}
                    type="button"
                    onClick={() => setSelectedPortionId(portion.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#fdf3dc] border-[#b87d14] text-[#2c1d13] font-semibold'
                        : 'bg-[#faf6ee] border-[#e5d8c5] text-[#5c4636] hover:border-[#c99732] hover:text-[#2c1d13]'
                    }`}
                  >
                    <span>{portion.label}</span>
                    <span className="ml-1.5 font-mono tabular-nums">₹{portion.price}</span>
                  </button>
                );
              })}
            </div>
          )}

          {item.needsVerification && (
            <p className="text-[10px] text-[#9a6b16] italic leading-tight">
              Note: {item.verificationNote || 'Verify entry against printed menu.'}
            </p>
          )}
        </div>
      </div>

      {/* Price Baseline & Add / Qty Controls */}
      <div className="px-4 pb-4 pt-3 border-t border-[#efe6d6] flex items-center justify-between gap-3">
        <div>
          <div className="text-base sm:text-lg font-bold font-mono tabular-nums text-[#2c1d13]">
            ₹{displayPrice}
          </div>
          {hasPortions && activePortion && (
            <div className="text-[10px] text-[#755c47] truncate max-w-[110px]">
              {activePortion.label}
            </div>
          )}
        </div>

        {qtyInCart > 0 ? (
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center border border-[#b87d14] rounded-xl bg-[#fdf3dc] overflow-hidden"
          >
            <button
              type="button"
              onClick={handleDec}
              aria-label={`Decrease quantity of ${item.name}`}
              className="px-3 py-2 text-[#2c1d13] hover:bg-[#f5e3b8] transition-colors cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-2.5 text-xs font-bold font-mono tabular-nums text-[#2c1d13]">
              {qtyInCart}
            </span>
            <button
              type="button"
              onClick={handleInc}
              aria-label={`Increase quantity of ${item.name}`}
              className="px-3 py-2 text-[#2c1d13] hover:bg-[#f5e3b8] transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={!item.isAvailable}
            onClick={handleAdd}
            className="px-4 py-2.5 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] active:bg-[#895a0b] text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        )}
      </div>
    </article>
  );
};
