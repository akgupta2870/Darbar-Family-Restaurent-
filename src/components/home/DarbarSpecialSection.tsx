import React, { useState } from 'react';
import { Clock, Plus, Minus, Crown, Flame, ArrowRight } from 'lucide-react';
import { MenuItem, PortionOption } from '../../types';
import { SPECIAL_MANDI_ITEMS, KABAB_AND_TANDOORI_ITEMS } from '../../data/menuData';
import { useCart } from '../../context/CartContext';
import { useOrder } from '../../context/OrderContext';

interface DarbarSpecialSectionProps {
  onSelectForDetails: (item: MenuItem) => void;
  onViewMenu?: () => void;
  showKababs?: boolean;
}

const MandiCard: React.FC<{ item: MenuItem; onSelectForDetails: (item: MenuItem) => void }> = ({
  item,
  onSelectForDetails,
}) => {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const { showToast } = useOrder();

  const hasPortions = Boolean(item.portions && item.portions.length > 0);
  const [selectedPortionId, setSelectedPortionId] = useState<string>(
    hasPortions ? item.portions![0].id : ''
  );

  const activePortion: PortionOption | undefined = hasPortions
    ? item.portions!.find((p) => p.id === selectedPortionId) || item.portions![0]
    : undefined;

  const displayPrice = activePortion ? activePortion.price : item.price;

  const existing = cartItems.find(
    (ci) =>
      ci.menuItem.id === item.id &&
      (ci.selectedPortion?.id || '') === (activePortion?.id || '')
  );

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(item, 1, [], '', activePortion);
    showToast(
      'Added to Cart',
      `${item.name}${activePortion ? ` (${activePortion.label})` : ''} — ₹${displayPrice}`,
      'success'
    );
  };

  return (
    <div
      onClick={() => onSelectForDetails(item)}
      className="bg-white border border-[#e5d8c5] hover:border-[#c99732] rounded-2xl overflow-hidden shadow-sm hover:shadow-md shadow-[#2c1d13]/5 transition-all cursor-pointer flex flex-col justify-between"
    >
      <div>
        <div className="relative aspect-[4/3] w-full bg-[#f2eadc] overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#24170f]/70 via-transparent to-transparent" />

          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 text-[#fdf3dc] font-medium">
              <Clock className="w-3.5 h-3.5 text-[#f0cb72]" />
              {item.preparationTimeLabel}
            </span>
            {item.isMadeToOrder && (
              <span className="text-white/95 font-medium">Made to Order</span>
            )}
          </div>
        </div>

        <div className="p-5 space-y-3">
          <div>
            <div className="text-xs text-[#b87d14] font-medium">Darbar Special Mandi</div>
            <h3 className="text-xl font-serif font-bold text-[#2c1d13] mt-0.5">{item.name}</h3>
            {item.description && (
              <p className="text-xs sm:text-sm text-[#5c4636] mt-1.5 leading-relaxed">{item.description}</p>
            )}
          </div>

          {hasPortions ? (
            <div onClick={(e) => e.stopPropagation()} className="grid grid-cols-2 gap-2">
              {item.portions!.map((p) => {
                const selected = activePortion?.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPortionId(p.id)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-medium transition-colors cursor-pointer flex items-center justify-between ${
                      selected
                        ? 'bg-[#fdf3dc] border-[#b87d14] text-[#2c1d13] font-semibold'
                        : 'bg-[#faf6ee] border-[#e5d8c5] text-[#5c4636] hover:border-[#c99732]'
                    }`}
                  >
                    <span>{p.label}</span>
                    <span className="font-mono tabular-nums">₹{p.price}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="text-xs text-[#5c4636]">
              Full Whole Raan Platter · Prepared On Order
            </div>
          )}
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 border-t border-[#efe6d6] flex items-center justify-between gap-3">
        <div className="font-mono tabular-nums text-xl font-bold text-[#2c1d13]">
          ₹{displayPrice}
        </div>

        {existing ? (
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center border border-[#b87d14] rounded-xl bg-[#fdf3dc] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => updateQuantity(existing.id, existing.quantity - 1)}
              className="px-3.5 py-2 text-[#2c1d13] hover:bg-[#f5e3b8] cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-2.5 text-sm font-bold font-mono tabular-nums text-[#2c1d13]">
              {existing.quantity}
            </span>
            <button
              type="button"
              onClick={() => updateQuantity(existing.id, existing.quantity + 1)}
              className="px-3.5 py-2 text-[#2c1d13] hover:bg-[#f5e3b8] cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleAdd}
            className="px-5 py-2.5 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Add to Cart</span>
          </button>
        )}
      </div>
    </div>
  );
};

const KababRow: React.FC<{ item: MenuItem; onSelectForDetails: (item: MenuItem) => void }> = ({
  item,
  onSelectForDetails,
}) => {
  const { addToCart } = useCart();
  const { showToast } = useOrder();
  const hasPortions = Boolean(item.portions && item.portions.length > 0);
  const [selectedPortionId, setSelectedPortionId] = useState(
    hasPortions ? item.portions![0].id : ''
  );

  const activePortion = hasPortions
    ? item.portions!.find((p) => p.id === selectedPortionId) || item.portions![0]
    : undefined;

  const displayPrice = activePortion ? activePortion.price : item.price;

  return (
    <div
      onClick={() => onSelectForDetails(item)}
      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ece1cf] last:border-b-0 hover:bg-[#faf5ea] px-3 -mx-3 rounded-xl transition-colors cursor-pointer"
    >
      <div className="flex items-start gap-3 min-w-0">
        <span className="w-3.5 h-3.5 rounded-xs border border-[#b91c1c] flex items-center justify-center bg-white shrink-0 mt-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#b91c1c]" />
        </span>
        <div className="min-w-0">
          <div className="font-serif font-semibold text-[#2c1d13] text-sm sm:text-base">
            {item.name}
          </div>
          <div className="text-xs text-[#755c47] flex items-center gap-2 mt-0.5">
            <span>{item.category}</span>
            {item.portionNote && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#b87d14] font-medium">{item.portionNote}</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 self-end sm:self-auto shrink-0" onClick={(e) => e.stopPropagation()}>
        {hasPortions ? (
          <div className="flex items-center gap-1.5">
            {item.portions!.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPortionId(p.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono tabular-nums border cursor-pointer transition-colors whitespace-nowrap ${
                  activePortion?.id === p.id
                    ? 'bg-[#fdf3dc] border-[#b87d14] text-[#2c1d13] font-semibold'
                    : 'bg-[#faf6ee] border-[#e5d8c5] text-[#5c4636] hover:border-[#c99732]'
                }`}
              >
                {p.label} ₹{p.price}
              </button>
            ))}
          </div>
        ) : (
          <span className="font-mono tabular-nums text-sm font-bold text-[#2c1d13]">
            ₹{displayPrice}
          </span>
        )}

        <button
          type="button"
          onClick={() => {
            addToCart(item, 1, [], '', activePortion);
            showToast(
              'Added to Cart',
              `${item.name}${activePortion ? ` (${activePortion.label})` : ''} — ₹${displayPrice}`,
              'success'
            );
          }}
          className="px-3.5 py-2 rounded-lg bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-xs flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          Add
        </button>
      </div>
    </div>
  );
};

export const DarbarSpecialSection: React.FC<DarbarSpecialSectionProps> = ({
  onSelectForDetails,
  onViewMenu,
  showKababs = true,
}) => {
  return (
    <section className="py-12 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Darbar Special Mandi */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#b87d14] mb-1.5">
              <Crown className="w-4 h-4" />
              <span>Freshly Prepared · Made for Sharing</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2c1d13]">
              Darbar Special Mandi
            </h2>
            <p className="text-sm text-[#5c4636] mt-1.5">
              Aromatic family mandi platters slow-cooked with fragrant basmati rice and mild traditional spices.
            </p>
          </div>
          {onViewMenu && (
            <button
              type="button"
              onClick={onViewMenu}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#b87d14] hover:text-[#9f6a0e] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
            >
              <span>View full menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SPECIAL_MANDI_ITEMS.map((item) => (
            <MandiCard key={item.id} item={item} onSelectForDetails={onSelectForDetails} />
          ))}
        </div>
      </div>

      {/* Kababs & Tandoori Non-Veg */}
      {showKababs && (
        <div className="bg-white border border-[#e5d8c5] rounded-2xl p-6 sm:p-8 shadow-sm shadow-[#2c1d13]/5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-4 border-b border-[#ece1cf]">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#b87d14] mb-1">
                <Flame className="w-4 h-4" />
                <span>Fresh from the Clay Tandoor</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2c1d13]">
                Darbar Kababs &amp; Tandoori Non-Veg
              </h2>
              <p className="text-xs sm:text-sm text-[#5c4636] mt-1">
                Charcoal-grilled favourites prepared fresh to order for your family table.
              </p>
            </div>
            <div className="text-xs font-mono text-[#755c47] tabular-nums">
              {KABAB_AND_TANDOORI_ITEMS.length} Specialties
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10">
            {KABAB_AND_TANDOORI_ITEMS.map((item) => (
              <KababRow key={item.id} item={item} onSelectForDetails={onSelectForDetails} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
