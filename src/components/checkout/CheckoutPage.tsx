import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  MessageCircle,
  ShoppingBag,
  AlertCircle,
  CheckCircle2,
  Trash2,
  Eye,
  EyeOff,
  ExternalLink,
  MapPin,
  Loader2,
  Plus,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useOrder } from '../../context/OrderContext';
import { FirebaseService } from '../../services/firebaseService';
import { Order } from '../../types';
import {
  RESTAURANT_CONFIG,
  RESTAURANT_WHATSAPP_NUMBER,
  formatWhatsAppOrderMessage,
  buildWhatsAppUrl,
} from '../../config/restaurantConfig';

interface CheckoutPageProps {
  onBackToMenu: () => void;
  onOrderSuccess?: (order: Order) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onBackToMenu }) => {
  const {
    cartItems,
    subtotal,
    deliveryFee,
    deliveryFeeConfirmedByRestaurant,
    discountAmount,
    grandTotal,
    totalItemsCount,
    appliedCoupon,
    orderType,
    setOrderType,
    clearCart,
  } = useCart();

  const { showToast, refreshOrders, setActiveOrder } = useOrder();

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');
  const [landmark, setLandmark] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [whatsappError, setWhatsappError] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string | null>(null);
  const [orderDispatched, setOrderDispatched] = useState(false);

  // Automatic location detection state
  const [isLocating, setIsLocating] = useState(false);
  const [locationMsg, setLocationMsg] = useState('');
  const [locationError, setLocationError] = useState('');
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

  const normalizedOrderType: 'Home Delivery' | 'Takeaway' =
    orderType === 'Pickup' ? 'Takeaway' : 'Home Delivery';

  const handleDetectLocation = () => {
    setLocationError('');
    setLocationMsg('');

    if (!navigator.geolocation) {
      setLocationError('Location detection is not supported on this device/browser. Please type your address manually.');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setCoords({ lat, lng });

        try {
          const resp = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
          );
          if (resp.ok) {
            const data = await resp.json();
            if (data?.display_name) {
              setAddress(data.display_name);
              setErrors((prev) => ({ ...prev, address: '' }));
              setLocationMsg('Location detected! Please check and add your house/flat number if needed.');
              setIsLocating(false);
              return;
            }
          }
        } catch {
          // Safe fallback to coordinates below
        }

        const fallbackText = `Pinned Location (${lat.toFixed(5)}, ${lng.toFixed(5)}) — https://maps.google.com/?q=${lat},${lng}`;
        setAddress((prev) => (prev.trim() ? `${prev}\n${fallbackText}` : fallbackText));
        setErrors((prev) => ({ ...prev, address: '' }));
        setLocationMsg('GPS coordinates detected! Please add your house/flat number or street name for easy delivery.');
        setIsLocating(false);
      },
      (err) => {
        setIsLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          setLocationError('Location permission denied. Please allow location access or type your address manually.');
        } else {
          setLocationError('Unable to detect your location right now. Please type your address manually.');
        }
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const whatsappMessage = useMemo(() => {
    const items = cartItems.map((ci) => {
      const addOnTotal = (ci.selectedAddOns || []).reduce((s, a) => s + a.price, 0);
      const unitPrice = (ci.selectedPortion ? ci.selectedPortion.price : ci.menuItem.price) + addOnTotal;
      return {
        name: ci.menuItem.name,
        portionLabel: ci.selectedPortion?.label,
        quantity: ci.quantity,
        unitPrice,
        totalPrice: ci.itemTotal,
        specialInstructions: ci.specialInstructions,
      };
    });

    const combinedInstructions = [
      specialInstructions.trim(),
      coords && normalizedOrderType === 'Home Delivery'
        ? `Map Pin: https://maps.google.com/?q=${coords.lat},${coords.lng}`
        : '',
    ]
      .filter(Boolean)
      .join(' | ');

    return formatWhatsAppOrderMessage({
      customerName: fullName || 'Customer Name',
      customerMobile: mobile || 'Customer Mobile',
      orderType: normalizedOrderType,
      address,
      landmark,
      items,
      subtotal,
      discount: discountAmount,
      couponCode: appliedCoupon?.code,
      deliveryCharge: deliveryFeeConfirmedByRestaurant ? null : deliveryFee,
      grandTotal,
      specialInstructions: combinedInstructions,
    });
  }, [
    cartItems,
    fullName,
    mobile,
    normalizedOrderType,
    address,
    landmark,
    subtotal,
    discountAmount,
    appliedCoupon,
    deliveryFee,
    deliveryFeeConfirmedByRestaurant,
    grandTotal,
    specialInstructions,
    coords,
  ]);

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (cartItems.length === 0) {
      nextErrors.cart = 'Your cart is empty. Please add at least one dish before placing an order.';
    }
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = mobile.replace(/[^0-9]/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (normalizedOrderType === 'Home Delivery' && !address.trim()) {
      nextErrors.address = 'Delivery address is required for Home Delivery.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleOrderOnWhatsApp = async (e: React.FormEvent) => {
    e.preventDefault();
    setWhatsappError('');

    if (!validate()) {
      return;
    }

    const { url, error } = buildWhatsAppUrl(whatsappMessage);
    if (!url) {
      setWhatsappError(
        error || 'Restaurant WhatsApp number is not configured. Please call us directly.'
      );
      return;
    }

    // Save into local Order History without clearing cart
    try {
      const savedOrder = await FirebaseService.createOrder({
        customerId: `cust-${Date.now()}`,
        customerName: fullName.trim(),
        phone: mobile.trim(),
        email: '',
        orderType,
        items: [...cartItems],
        subtotal,
        deliveryFee: deliveryFeeConfirmedByRestaurant ? 0 : deliveryFee,
        discount: discountAmount,
        couponCode: appliedCoupon?.code,
        total: grandTotal,
        paymentMethod: 'Cash on Delivery',
        paymentStatus: 'Pending',
        orderStatus: 'Received',
        deliveryAddress: normalizedOrderType === 'Home Delivery' ? address.trim() : undefined,
        landmark: landmark.trim() || undefined,
        estimatedDeliveryMinutes: normalizedOrderType === 'Home Delivery' ? 35 : 20,
      });
      setActiveOrder(savedOrder);
      await refreshOrders();
    } catch {
      // Saving history is best-effort; never block WhatsApp ordering
    }

    setLastWhatsappUrl(url);
    setOrderDispatched(true);

    window.open(url, '_blank');

    showToast(
      'WhatsApp Opened',
      'Please press Send inside WhatsApp to complete your order with Darbar.',
      'whatsapp'
    );
  };

  if (cartItems.length === 0 && !orderDispatched) {
    return (
      <div className="py-16 max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-[#fdf3dc] border border-[#e6cf98] text-[#b87d14] flex items-center justify-center mx-auto">
          <ShoppingBag className="w-7 h-7" />
        </div>
        <h1 className="text-3xl font-serif font-bold text-[#2c1d13]">Your Cart is Empty</h1>
        <p className="text-sm text-[#5c4636]">
          Add your favourite dishes from the Darbar menu before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={onBackToMenu}
          className="px-6 py-3 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-sm transition-colors cursor-pointer"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  return (
    <div className="py-8 md:py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={onBackToMenu}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#5c4636] hover:text-[#b87d14] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Add More Items / Back to Menu</span>
        </button>
      </div>

      <div className="mb-8">
        <div className="text-xs font-semibold text-[#b87d14] mb-1">
          Simple &amp; Fast Ordering
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2c1d13]">
          Checkout &amp; Order on WhatsApp
        </h1>
        <p className="text-xs sm:text-sm text-[#5c4636] mt-1">
          {RESTAURANT_CONFIG.name} · Orders are sent directly to WhatsApp ({RESTAURANT_CONFIG.phoneDisplay})
        </p>
      </div>

      {/* Post-Click WhatsApp Instructions (Cart is NOT auto-cleared!) */}
      {orderDispatched && (
        <div className="mb-8 p-5 sm:p-6 rounded-2xl bg-emerald-50 border border-emerald-300 space-y-4 shadow-sm">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h2 className="text-lg font-serif font-bold text-[#2c1d13]">
                WhatsApp Opened — Please Press Send
              </h2>
              <p className="text-xs sm:text-sm text-[#4a3525] leading-relaxed">
                Your pre-filled order message is ready for{' '}
                <strong>Darbar Cafe &amp; Restaurant</strong>. Please tap{' '}
                <strong className="text-emerald-800">Send</strong> inside WhatsApp so our kitchen
                receives your order. Your cart is kept safe until you choose to clear it.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {lastWhatsappUrl && (
              <a
                href={lastWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Open WhatsApp Again</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onBackToMenu}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-[#faf6ee] border border-[#d8c8ae] text-[#2c1d13] font-semibold text-xs transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#b87d14]" />
              <span>Order Additional Items</span>
            </button>
            <button
              type="button"
              onClick={() => {
                clearCart();
                setOrderDispatched(false);
                showToast('Cart Cleared', 'Thank you for ordering with Darbar!', 'success');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-rose-50 border border-[#e5d8c5] text-[#5c4636] hover:text-rose-700 font-semibold text-xs transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-600" />
              <span>Clear Cart After Sending</span>
            </button>
          </div>
        </div>
      )}

      {whatsappError && (
        <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 text-xs flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{whatsappError}</span>
        </div>
      )}

      {errors.cart && (
        <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 text-xs flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errors.cart}</span>
        </div>
      )}

      <form onSubmit={handleOrderOnWhatsApp} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Customer & Delivery Form */}
        <div className="lg:col-span-7 space-y-6">
          {/* Order Type */}
          <div className="p-5 rounded-2xl bg-white border border-[#e5d8c5] shadow-xs space-y-3">
            <h2 className="text-sm font-serif font-bold text-[#2c1d13]">Order Type</h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setOrderType('Delivery');
                  setErrors((prev) => ({ ...prev, address: '' }));
                }}
                className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  normalizedOrderType === 'Home Delivery'
                    ? 'bg-[#fdf3dc] border-[#b87d14] text-[#2c1d13]'
                    : 'bg-[#faf6ee] border-[#e5d8c5] text-[#5c4636] hover:border-[#c99732]'
                }`}
              >
                Home Delivery
              </button>
              <button
                type="button"
                onClick={() => {
                  setOrderType('Pickup');
                  setErrors((prev) => ({ ...prev, address: '' }));
                }}
                className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  normalizedOrderType === 'Takeaway'
                    ? 'bg-[#fdf3dc] border-[#b87d14] text-[#2c1d13]'
                    : 'bg-[#faf6ee] border-[#e5d8c5] text-[#5c4636] hover:border-[#c99732]'
                }`}
              >
                Takeaway
              </button>
            </div>
          </div>

          {/* Customer Details */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#e5d8c5] shadow-xs space-y-4">
            <h2 className="text-sm font-serif font-bold text-[#2c1d13]">Customer Details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="checkout-name" className="text-xs font-semibold text-[#4a3525] block mb-1.5">
                  Full Name *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
                  }}
                  placeholder="Enter your full name"
                  className={`w-full px-3.5 py-3 rounded-xl bg-[#faf6ee] border text-sm text-[#2c1d13] placeholder-[#8f7a64] focus:outline-none transition-colors ${
                    errors.fullName ? 'border-rose-500' : 'border-[#e5d8c5] focus:border-[#b87d14]'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-[11px] text-rose-700 mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-mobile" className="text-xs font-semibold text-[#4a3525] block mb-1.5">
                  Mobile Number *
                </label>
                <input
                  id="checkout-mobile"
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value);
                    if (errors.mobile) setErrors((p) => ({ ...p, mobile: '' }));
                  }}
                  placeholder="10-digit mobile number"
                  className={`w-full px-3.5 py-3 rounded-xl bg-[#faf6ee] border text-sm text-[#2c1d13] placeholder-[#8f7a64] focus:outline-none transition-colors font-mono ${
                    errors.mobile ? 'border-rose-500' : 'border-[#e5d8c5] focus:border-[#b87d14]'
                  }`}
                />
                {errors.mobile && (
                  <p className="text-[11px] text-rose-700 mt-1">{errors.mobile}</p>
                )}
              </div>

              {normalizedOrderType === 'Home Delivery' && (
                <>
                  <div className="sm:col-span-2 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label htmlFor="checkout-address" className="text-xs font-semibold text-[#4a3525]">
                        Delivery Address *
                      </label>
                      <button
                        type="button"
                        onClick={handleDetectLocation}
                        disabled={isLocating}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#fdf3dc] hover:bg-[#f6e5b8] border border-[#d9b66c] text-[#7a5210] font-semibold text-xs transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {isLocating ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <MapPin className="w-3.5 h-3.5" />
                        )}
                        <span>{isLocating ? 'Detecting...' : 'Detect My Location'}</span>
                      </button>
                    </div>

                    {locationMsg && (
                      <p className="text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5">
                        {locationMsg}
                      </p>
                    )}
                    {locationError && (
                      <p className="text-[11px] text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-1.5">
                        {locationError}
                      </p>
                    )}

                    <textarea
                      id="checkout-address"
                      rows={3}
                      required
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (errors.address) setErrors((p) => ({ ...p, address: '' }));
                      }}
                      placeholder="House / Flat No., Street, Colony, Area..."
                      className={`w-full px-3.5 py-3 rounded-xl bg-[#faf6ee] border text-sm text-[#2c1d13] placeholder-[#8f7a64] focus:outline-none transition-colors resize-none ${
                        errors.address ? 'border-rose-500' : 'border-[#e5d8c5] focus:border-[#b87d14]'
                      }`}
                    />
                    {errors.address && (
                      <p className="text-[11px] text-rose-700 mt-1">{errors.address}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="checkout-landmark" className="text-xs font-semibold text-[#4a3525] block mb-1.5">
                      Landmark (Optional)
                    </label>
                    <input
                      id="checkout-landmark"
                      type="text"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      placeholder="Near temple, school, market, etc."
                      className="w-full px-3.5 py-3 rounded-xl bg-[#faf6ee] border border-[#e5d8c5] focus:border-[#b87d14] text-sm text-[#2c1d13] placeholder-[#8f7a64] focus:outline-none transition-colors"
                    />
                  </div>
                </>
              )}

              <div className="sm:col-span-2">
                <label htmlFor="checkout-instructions" className="text-xs font-semibold text-[#4a3525] block mb-1.5">
                  Special Instructions (Optional)
                </label>
                <textarea
                  id="checkout-instructions"
                  rows={2}
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="Less spicy, extra chutney, cutlery needed, delivery timing..."
                  className="w-full px-3.5 py-3 rounded-xl bg-[#faf6ee] border border-[#e5d8c5] focus:border-[#b87d14] text-sm text-[#2c1d13] placeholder-[#8f7a64] focus:outline-none transition-colors resize-none"
                />
              </div>
            </div>
          </div>

          {/* Toggleable WhatsApp Message Preview */}
          <div className="p-5 rounded-2xl bg-white border border-[#e5d8c5] shadow-xs space-y-3">
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              className="w-full flex items-center justify-between text-xs font-semibold text-[#2c1d13] cursor-pointer"
            >
              <span className="flex items-center gap-2">
                {showPreview ? <EyeOff className="w-4 h-4 text-[#b87d14]" /> : <Eye className="w-4 h-4 text-[#b87d14]" />}
                <span>{showPreview ? 'Hide' : 'Preview'} WhatsApp Order Message</span>
              </span>
              <span className="text-[11px] font-mono text-[#755c47]">
                To: {RESTAURANT_WHATSAPP_NUMBER}
              </span>
            </button>

            {showPreview && (
              <pre className="p-4 rounded-xl bg-[#faf6ee] border border-[#e5d8c5] text-[11px] text-[#2c1d13] font-mono whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
                {whatsappMessage}
              </pre>
            )}
          </div>
        </div>

        {/* Right: Order Summary & ORDER ON WHATSAPP */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#e5d8c5] shadow-sm space-y-4 lg:sticky lg:top-24">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-serif font-bold text-[#2c1d13]">Order Summary</h2>
              <span className="text-xs font-mono tabular-nums text-[#755c47]">
                {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}
              </span>
            </div>

            <div className="divide-y divide-[#efe6d6] max-h-64 overflow-y-auto pr-1">
              {cartItems.map((item) => {
                const addOnTotal = (item.selectedAddOns || []).reduce((s, a) => s + a.price, 0);
                const unitPrice =
                  (item.selectedPortion ? item.selectedPortion.price : item.menuItem.price) +
                  addOnTotal;
                return (
                  <div key={item.id} className="py-3 first:pt-0 flex items-start justify-between gap-3 text-xs">
                    <div className="min-w-0">
                      <div className="font-semibold text-[#2c1d13]">
                        {item.menuItem.name}
                      </div>
                      <div className="text-[11px] text-[#755c47] mt-0.5">
                        {item.selectedPortion ? `${item.selectedPortion.label} · ` : ''}
                        Qty {item.quantity} × ₹{unitPrice}
                      </div>
                      {item.specialInstructions && (
                        <div className="text-[10px] text-[#b87d14] italic mt-0.5">
                          Note: {item.specialInstructions}
                        </div>
                      )}
                    </div>
                    <span className="font-mono tabular-nums font-bold text-[#2c1d13] shrink-0">
                      ₹{item.itemTotal}
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onBackToMenu}
              className="w-full py-2 px-3 rounded-xl border border-dashed border-[#c99732] bg-[#faf6ee] hover:bg-[#fdf3dc] text-[#7a5210] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Additional Items</span>
            </button>

            <div className="pt-3 border-t border-[#e5d8c5] space-y-2 text-xs text-[#5c4636]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-[#2c1d13] font-medium">₹{subtotal}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Delivery Charges</span>
                <span className="text-right font-mono tabular-nums text-[#2c1d13]">
                  {normalizedOrderType === 'Takeaway'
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
              <div className="flex justify-between text-base font-bold text-[#2c1d13] pt-3 border-t border-[#e5d8c5]">
                <span>Grand Total</span>
                <span className="font-mono tabular-nums text-[#b87d14]">₹{grandTotal}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={cartItems.length === 0}
              className="w-full py-4 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <MessageCircle className="w-5 h-5" />
              <span>ORDER ON WHATSAPP</span>
            </button>

            <p className="text-[11px] text-[#5c4636] text-center leading-relaxed">
              Clicking opens WhatsApp with your pre-filled order. You must tap{' '}
              <strong className="text-[#2c1d13]">Send</strong> in WhatsApp to confirm with the restaurant.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};
