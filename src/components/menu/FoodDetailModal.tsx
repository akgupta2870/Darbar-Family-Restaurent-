import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, Check, ShoppingBag, Clock, UtensilsCrossed } from 'lucide-react';
import { MenuItem, AddOnOption, PortionOption } from '../../types';
import { useCart } from '../../context/CartContext';
import { useOrder } from '../../context/OrderContext';

interface FoodDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export const FoodDetailModal: React.FC<FoodDetailModalProps> = ({ item, onClose }) => {
  const { addToCart } = useCart();
  const { showToast } = useOrder();

  const hasPortions = Boolean(item?.portions && item.portions.length > 0);
  const [selectedPortionId, setSelectedPortionId] = useState<string>(
    hasPortions ? item!.portions![0].id : ''
  );
  const [quantity, setQuantity] = useState(1);
  const [selectedAddOns, setSelectedAddOns] = useState<AddOnOption[]>([]);
  const [instructions, setInstructions] = useState('');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (item) {
      setSelectedPortionId(item.portions && item.portions.length > 0 ? item.portions[0].id : '');
      setQuantity(1);
      setSelectedAddOns([]);
      setInstructions('');
      setImgError(false);
    }
  }, [item]);

  if (!item) return null;

  const activePortion: PortionOption | undefined = hasPortions
    ? item.portions!.find((p) => p.id === selectedPortionId) || item.portions![0]
    : undefined;

  const toggleAddOn = (addon: AddOnOption) => {
    setSelectedAddOns((prev) =>
      prev.some((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  const basePrice = activePortion ? activePortion.price : item.price;
  const addOnTotal = selectedAddOns.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = basePrice + addOnTotal;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addToCart(item, quantity, selectedAddOns, instructions, activePortion);
    showToast(
      'Added to Cart',
      `${quantity}x ${item.name}${activePortion ? ` (${activePortion.label})` : ''} added`,
      'success'
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#2c1d13]/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white border border-[#e5d8c5] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl text-[#2c1d13] my-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close food details modal"
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/95 hover:bg-white text-[#2c1d13] border border-[#e5d8c5] shadow-sm transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-56 sm:h-64 w-full bg-[#f2eadc]">
          {!imgError && item.image ? (
            <img
              src={item.image}
              alt={item.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[#b87d14]">
              <UtensilsCrossed className="w-10 h-10 mb-2" />
              <span className="font-serif text-sm text-[#2c1d13]">{item.name}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#24170f]/70 via-transparent to-transparent" />

          <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-xs text-white">
            <div className="flex items-center gap-2">
              <span
                className={`w-4 h-4 rounded-xs border flex items-center justify-center bg-white/95 ${
                  item.type === 'veg' ? 'border-[#15803d]' : 'border-[#b91c1c]'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    item.type === 'veg' ? 'bg-[#15803d]' : 'bg-[#b91c1c]'
                  }`}
                />
              </span>
              <span className="font-semibold text-[#fdf3dc]">
                {item.type === 'veg' ? 'Veg' : 'Non-Veg'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-white/90 truncate">{item.category}</span>
            </div>
            {item.preparationTimeLabel && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#fdf3dc]">
                <Clock className="w-3.5 h-3.5" />
                {item.preparationTimeLabel}
              </span>
            )}
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div>
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2c1d13]">
                {item.name}
              </h3>
              <div className="text-xl font-bold text-[#2c1d13] font-mono tabular-nums shrink-0">
                ₹{basePrice}
              </div>
            </div>
            {item.portionNote && (
              <div className="text-xs text-[#755c47] mt-1">Serving: {item.portionNote}</div>
            )}
            {item.description && (
              <p className="text-xs sm:text-sm text-[#5c4636] mt-2 leading-relaxed">
                {item.description}
              </p>
            )}
            {item.isMadeToOrder && (
              <p className="text-xs text-[#b87d14] font-medium mt-2">
                Freshly prepared on order. Please allow time as confirmed by the restaurant.
              </p>
            )}
          </div>

          {/* Portion Selector */}
          {hasPortions && (
            <div className="space-y-2.5 pt-3 border-t border-[#ece1cf]">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#2c1d13]">
                  Select Portion
                </label>
                <span className="text-[11px] text-[#755c47]">Required</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {item.portions!.map((portion) => {
                  const isSelected = activePortion?.id === portion.id;
                  return (
                    <button
                      type="button"
                      key={portion.id}
                      onClick={() => setSelectedPortionId(portion.id)}
                      className={`flex items-center justify-between p-3 rounded-xl border text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#fdf3dc] border-[#b87d14] text-[#2c1d13] font-semibold'
                          : 'bg-[#faf6ee] border-[#e5d8c5] text-[#5c4636] hover:border-[#c99732]'
                      }`}
                    >
                      <span>{portion.label}</span>
                      <span className="font-mono tabular-nums">₹{portion.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Optional Add-ons */}
          {item.availableAddOns && item.availableAddOns.length > 0 && (
            <div className="space-y-2.5 pt-3 border-t border-[#ece1cf]">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#2c1d13]">
                  Add-Ons
                </label>
                <span className="text-[11px] text-[#755c47]">Optional</span>
              </div>
              <div className="space-y-2">
                {item.availableAddOns.map((addon) => {
                  const isChecked = selectedAddOns.some((a) => a.id === addon.id);
                  return (
                    <button
                      type="button"
                      key={addon.id}
                      onClick={() => toggleAddOn(addon)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-xs transition-colors cursor-pointer ${
                        isChecked
                          ? 'bg-[#fdf3dc] border-[#b87d14] text-[#2c1d13] font-medium'
                          : 'bg-[#faf6ee] border-[#e5d8c5] text-[#5c4636] hover:border-[#c99732]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-4 h-4 rounded border flex items-center justify-center ${
                            isChecked
                              ? 'bg-[#b87d14] border-[#b87d14] text-white'
                              : 'border-[#c5b093] bg-white'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                        <span>{addon.name}</span>
                      </div>
                      <span className="font-mono tabular-nums text-[#2c1d13]">+₹{addon.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Special Cooking Instructions */}
          <div className="space-y-1.5 pt-3 border-t border-[#ece1cf]">
            <label htmlFor="dish-instructions" className="text-xs font-semibold text-[#2c1d13]">
              Special Instructions (Optional)
            </label>
            <input
              id="dish-instructions"
              type="text"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="e.g. Less spicy, extra mint chutney, dry/gravy..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf6ee] border border-[#e5d8c5] text-xs sm:text-sm text-[#2c1d13] placeholder-[#8f7a64] focus:outline-none focus:border-[#b87d14] transition-colors"
            />
          </div>

          {/* Quantity & Add */}
          <div className="pt-4 border-t border-[#ece1cf] flex items-center justify-between gap-4">
            <div className="flex items-center border border-[#d8c8ae] rounded-xl bg-[#faf6ee] p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#2c1d13] hover:bg-[#efe5d2] transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-9 text-center text-sm font-bold text-[#2c1d13] font-mono tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#2c1d13] hover:bg-[#efe5d2] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 py-3 px-4 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-sm flex items-center justify-between transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </span>
              <span className="font-mono tabular-nums">₹{totalPrice}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
