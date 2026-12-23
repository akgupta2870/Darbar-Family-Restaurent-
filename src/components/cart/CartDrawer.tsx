import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useOrder } from '../../context/OrderContext';

interface CartDrawerProps {
  onProceedToCheckout: () => void;
  onExploreMenu: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  onProceedToCheckout,
  onExploreMenu,
}) => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    changePortion,
    removeFromCart,
    clearCart,
    subtotal,
    deliveryFee,
    deliveryFeeConfirmedByRestaurant,
    discountAmount,
    grandTotal,
    totalItemsCount,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    orderType,
    setOrderType,
  } = useCart();

  const { showToast } = useOrder();
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (res.success) {
      setCouponError('');
      showToast('Coupon Applied', res.message, 'success');
      setCouponInput('');
    } else {
      setCouponError(res.message);
    }
  };

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    onProceedToCheckout();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-[#2c1d13]/50 backdrop-blur-xs flex justify-end"
      onClick={() => setIsCartOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-[#fdfbf7] border-l border-[#e5d8c5] h-full shadow-2xl flex flex-col justify-between text-[#2c1d13]"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#e5d8c5] flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#fdf3dc] border border-[#e6cf98] text-[#b87d14] flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-[#2c1d13]">Your Order</h2>
              <span className="text-xs text-[#755c47] font-mono tabular-nums">
                {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {cartItems.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  showToast('Cart Cleared', 'All items removed from your cart', 'info');
                }}
                className="text-xs text-[#755c47] hover:text-rose-700 px-2 py-1 transition-colors cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              aria-label="Close cart drawer"
              className="p-2 rounded-lg text-[#5c4636] hover:text-[#2c1d13] hover:bg-[#f2eadc] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Order Type Toggle */}
        <div className="p-3 bg-[#f8f3ea] border-b border-[#e5d8c5] px-4">
          <div className="grid grid-cols-2 gap-1.5 bg-white p-1 rounded-xl border border-[#e5d8c5]">
            <button
              type="button"
              onClick={() => setOrderType('Delivery')}
              className={`py-2.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                orderType === 'Delivery'
                  ? 'bg-[#b87d14] text-white'
                  : 'text-[#5c4636] hover:text-[#2c1d13]'
              }`}
            >
              Home Delivery
            </button>
            <button
              type="button"
              onClick={() => setOrderType('Pickup')}
              className={`py-2.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                orderType === 'Pickup'
                  ? 'bg-[#b87d14] text-white'
                  : 'text-[#5c4636] hover:text-[#2c1d13]'
              }`}
            >
              Takeaway
            </button>
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#fdf3dc] border border-[#e6cf98] text-[#b87d14] flex items-center justify-center">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#2c1d13]">Your Cart is Empty</h3>
              <p className="text-xs sm:text-sm text-[#5c4636] max-w-xs leading-relaxed">
                Explore Darbar Special Mandi, tandoori kababs, biryanis, curries, momos, and pizzas to start your family order.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  onExploreMenu();
                }}
                className="px-6 py-3 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                Browse Full Menu
              </button>
            </div>
          ) : (
            <>
              {cartItems.map((item) => {
                const unitPrice =
                  (item.selectedPortion ? item.selectedPortion.price : item.menuItem.price) +
                  (item.selectedAddOns || []).reduce((sum, a) => sum + a.price, 0);
                const hasPortions = Boolean(
                  item.menuItem.portions && item.menuItem.portions.length > 0
                );

                return (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-white border border-[#e5d8c5] shadow-xs space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span
                          className={`w-3.5 h-3.5 rounded-xs border flex items-center justify-center shrink-0 mt-0.5 bg-white ${
                            item.menuItem.type === 'veg' ? 'border-[#15803d]' : 'border-[#b91c1c]'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              item.menuItem.type === 'veg' ? 'bg-[#15803d]' : 'bg-[#b91c1c]'
                            }`}
                          />
                        </span>

                        <div className="min-w-0">
                          <div className="text-sm font-serif font-bold text-[#2c1d13] leading-snug">
                            {item.menuItem.name}
                          </div>
                          <div className="text-xs text-[#755c47] font-mono tabular-nums mt-0.5">
                            ₹{unitPrice} each
                            {item.selectedPortion ? ` · ${item.selectedPortion.label}` : ''}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.menuItem.name} from cart`}
                        className="text-[#8f7a64] hover:text-rose-700 p-1.5 rounded transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* In-cart Portion Switcher */}
                    {hasPortions && (
                      <div className="pl-6 flex flex-wrap gap-1.5">
                        {item.menuItem.portions!.map((portion) => {
                          const isSelected = item.selectedPortion?.id === portion.id;
                          return (
                            <button
                              key={portion.id}
                              type="button"
                              onClick={() => changePortion(item.id, portion)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#fdf3dc] border-[#b87d14] text-[#2c1d13] font-semibold'
                                  : 'bg-[#faf6ee] border-[#e5d8c5] text-[#5c4636] hover:border-[#c99732]'
                              }`}
                            >
                              {portion.label} · ₹{portion.price}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Selected Add-ons */}
                    {item.selectedAddOns && item.selectedAddOns.length > 0 && (
                      <div className="pl-6 space-y-0.5 text-[11px] text-[#755c47]">
                        {item.selectedAddOns.map((addon) => (
                          <div key={addon.id} className="flex items-center justify-between">
                            <span>+ {addon.name}</span>
                            <span className="font-mono tabular-nums">+₹{addon.price}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Special Instructions */}
                    {item.specialInstructions && (
                      <div className="pl-6 text-[11px] text-[#b87d14] italic">
                        Note: "{item.specialInstructions}"
                      </div>
                    )}

                    {/* Qty Stepper & Line Total */}
                    <div className="pt-2 border-t border-[#efe6d6] flex items-center justify-between">
                      <div className="flex items-center border border-[#d8c8ae] rounded-lg bg-[#faf6ee]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label="Decrease item quantity"
                          className="px-2.5 py-1.5 hover:bg-[#efe5d2] text-[#2c1d13] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-[#2c1d13] font-mono tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label="Increase item quantity"
                          className="px-2.5 py-1.5 hover:bg-[#efe5d2] text-[#2c1d13] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-mono tabular-nums font-bold text-sm text-[#2c1d13]">
                        ₹{item.itemTotal}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Add more items button */}
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  onExploreMenu();
                }}
                className="w-full py-2.5 px-4 rounded-xl border border-dashed border-[#c99732] bg-[#faf6ee] hover:bg-[#fdf3dc] text-[#7a5210] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add More Items from Menu</span>
              </button>
            </>
          )}
        </div>

        {/* Footer Totals & Checkout CTA */}
        {cartItems.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-[#e5d8c5] bg-white space-y-4">
            {/* Optional Coupon */}
            {appliedCoupon ? (
              <div className="p-2.5 rounded-xl bg-[#fdf3dc] border border-[#d9b66c] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5 text-[#b87d14]" />
                  <span className="font-semibold text-[#2c1d13]">
                    {appliedCoupon.code} applied (-₹{discountAmount})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-xs text-[#755c47] hover:text-[#2c1d13] underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="space-y-1">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => {
                      setCouponInput(e.target.value.toUpperCase());
                      setCouponError('');
                    }}
                    placeholder="Coupon code (optional)"
                    className="flex-1 px-3 py-2.5 rounded-xl bg-[#faf6ee] border border-[#e5d8c5] text-xs uppercase text-[#2c1d13] placeholder-[#8f7a64] focus:outline-none focus:border-[#b87d14] font-mono"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-[#f2eadc] hover:bg-[#e7dbc5] border border-[#d8c8ae] text-[#2c1d13] font-semibold text-xs transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {couponError && (
                  <p className="text-[11px] text-rose-700">{couponError}</p>
                )}
              </form>
            )}

            {/* Bill Breakdown */}
            <div className="space-y-1.5 text-xs text-[#5c4636] pt-2 border-t border-[#efe6d6]">
              <div className="flex justify-between">
                <span>Subtotal ({totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'})</span>
                <span className="font-mono tabular-nums text-[#2c1d13] font-medium">₹{subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span>Delivery Charges</span>
                <span className="text-right font-mono tabular-nums text-[#2c1d13]">
                  {orderType === 'Pickup'
                    ? '₹0 (Takeaway)'
                    : deliveryFeeConfirmedByRestaurant
                    ? 'As confirmed by restaurant'
                    : deliveryFee === 0
                    ? 'FREE'
                    : `₹${deliveryFee}`}
                </span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span className="font-mono tabular-nums">-₹{discountAmount}</span>
                </div>
              )}

              <div className="flex justify-between text-sm font-bold text-[#2c1d13] pt-2.5 border-t border-[#e5d8c5]">
                <span>Grand Total</span>
                <span className="text-base text-[#b87d14] font-mono tabular-nums">₹{grandTotal}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckoutClick}
              className="w-full py-3.5 px-5 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-sm flex items-center justify-between transition-colors cursor-pointer shadow-sm"
            >
              <span>Proceed to Checkout</span>
              <span className="flex items-center gap-1.5 font-mono tabular-nums">
                <span>₹{grandTotal}</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
