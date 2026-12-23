import React, { useState } from 'react';
import { Clock, MapPin, AlertCircle, Sparkles, Bike, Phone, MessageCircle, History, RotateCcw } from 'lucide-react';
import { useOrder } from '../../context/OrderContext';
import { useCart } from '../../context/CartContext';
import { NotificationService } from '../../services/notificationService';
import { Order, OrderStatus } from '../../types';

interface OrderTrackingPageProps {
  onBackToMenu: () => void;
}

export const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({ onBackToMenu }) => {
  const { orders, activeOrder, setActiveOrder, updateOrderStatus, restaurantSettings, showToast } = useOrder();
  const { addToCart, setIsCartOpen } = useCart();

  const [lookupId, setLookupId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const currentOrder = activeOrder || orders[0];

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupId.trim()) return;
    const clean = lookupId.trim().replace('#', '').toUpperCase();
    const found = orders.find((o) => o.orderId.toUpperCase() === clean || o.id.toUpperCase() === clean);
    if (found) {
      setActiveOrder(found);
      setErrorMsg('');
    } else {
      setErrorMsg(`No active order found for #${clean}.`);
    }
  };

  const handleReorder = (order: Order) => {
    order.items.forEach((it) => {
      addToCart(it.menuItem, it.quantity, it.selectedAddOns || [], it.specialInstructions || '', it.selectedPortion);
    });
    showToast('Added to Cart', `Items from #${order.orderId} added to your cart`, 'success');
    setIsCartOpen(true);
  };

  const statusPipeline: { status: OrderStatus; label: string; desc: string }[] = [
    { status: 'Received', label: 'Order Received', desc: 'Order details recorded in system' },
    { status: 'Confirmed', label: 'Restaurant Confirmed', desc: 'Kitchen acknowledged order' },
    { status: 'Preparing', label: 'Preparing Your Food', desc: 'Chef is freshly preparing your dishes' },
    { status: 'Ready', label: 'Ready for Pickup / Handover', desc: 'Packed warm in sealed containers' },
    { status: 'Out for Delivery', label: 'Out for Delivery', desc: 'Rider is on the way to your location' },
    { status: 'Delivered', label: 'Delivered', desc: 'Enjoy your meal with family!' },
  ];

  const getStatusIndex = (st: OrderStatus) => {
    const idx = statusPipeline.findIndex((p) => p.status === st);
    return idx >= 0 ? idx : 0;
  };

  const currentIndex = currentOrder ? getStatusIndex(currentOrder.orderStatus) : 0;

  const whatsappUrl = currentOrder
    ? NotificationService.generateWhatsAppOrderUrl(restaurantSettings.whatsappNumber, currentOrder.orderId)
    : '#';

  return (
    <div className="py-8 md:py-12 max-w-4xl mx-auto px-4 sm:px-6 text-[#2c1d13] space-y-10 pb-24">
      {/* Top Search / Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b87d14]">
            Orders &amp; History
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2c1d13] mt-1">
            {currentOrder ? `Order #${currentOrder.orderId}` : 'Track Your Order'}
          </h1>
        </div>

        {/* Lookup bar */}
        <form onSubmit={handleLookup} className="flex gap-2">
          <input
            type="text"
            value={lookupId}
            onChange={(e) => setLookupId(e.target.value)}
            placeholder="Search order ID..."
            className="px-3.5 py-2.5 rounded-xl bg-white border border-[#e5d8c5] text-xs text-[#2c1d13] placeholder-[#8f7a64] font-mono focus:outline-none focus:border-[#b87d14] w-40 sm:w-48 shadow-xs"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-xs transition-colors cursor-pointer"
          >
            Track
          </button>
        </form>
      </div>

      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {currentOrder ? (
        <div className="space-y-8">
          {/* Main Status & Delivery Time Card */}
          <div className="bg-white border border-[#e5d8c5] rounded-2xl p-6 sm:p-8 shadow-sm shadow-[#2c1d13]/5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#ece1cf] gap-4">
              <div>
                <div className="text-xs text-[#755c47] font-medium">Current Order Status</div>
                <div className="text-xl sm:text-2xl font-serif font-bold text-[#b87d14] mt-0.5">
                  {statusPipeline[currentIndex]?.label}
                </div>
                <div className="text-xs text-[#5c4636] mt-1">
                  Customer: <span className="text-[#2c1d13] font-semibold">{currentOrder.customerName}</span> ({currentOrder.phone})
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#fdf3dc] border border-[#e6cf98] flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white text-[#b87d14] border border-[#e6cf98] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-[#755c47] font-medium">Estimated Time</div>
                  <div className="text-base font-bold text-[#2c1d13] font-mono">
                    {currentOrder.orderStatus === 'Delivered' ? 'Completed' : '25–35 Mins'}
                  </div>
                </div>
              </div>
            </div>

            {/* Stepper Vertical Timeline */}
            <div className="py-8">
              <div className="space-y-6 max-w-xl mx-auto">
                {statusPipeline.map((step, idx) => {
                  const isDone = idx < currentIndex;
                  const isCurrent = idx === currentIndex;
                  const isPending = idx > currentIndex;

                  return (
                    <div key={step.status} className="flex items-start gap-4 relative">
                      {idx < statusPipeline.length - 1 && (
                        <div
                          className={`absolute left-3.5 top-7 bottom-0 w-0.5 -mb-6 transition-colors ${
                            idx < currentIndex ? 'bg-[#b87d14]' : 'bg-[#e5d8c5]'
                          }`}
                        />
                      )}

                      <div className="relative z-10 shrink-0">
                        {isDone ? (
                          <div className="w-7 h-7 rounded-full bg-[#b87d14] text-white flex items-center justify-center text-xs font-bold">
                            ✓
                          </div>
                        ) : isCurrent ? (
                          <div className="w-7 h-7 rounded-full bg-[#fdf3dc] border-2 border-[#b87d14] text-[#b87d14] flex items-center justify-center text-xs font-bold">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#b87d14]" />
                          </div>
                        ) : (
                          <div className="w-7 h-7 rounded-full bg-[#faf6ee] border border-[#d8c8ae] text-[#a08d77] flex items-center justify-center text-xs">
                            ○
                          </div>
                        )}
                      </div>

                      <div className="flex-1 pt-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <h4
                            className={`text-sm font-bold ${
                              isCurrent
                                ? 'text-[#b87d14]'
                                : isDone
                                ? 'text-[#2c1d13]'
                                : 'text-[#8f7a64]'
                            }`}
                          >
                            {step.label}
                          </h4>
                          {isCurrent && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#fdf3dc] text-[#7a5210] border border-[#e6cf98] uppercase tracking-wide">
                              In Progress
                            </span>
                          )}
                        </div>
                        <p className={`text-xs mt-0.5 ${isPending ? 'text-[#a08d77]' : 'text-[#5c4636]'}`}>
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Advance Preview Control */}
            <div className="p-3.5 bg-[#faf6ee] rounded-xl border border-[#e5d8c5] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <span className="text-[#5c4636] flex items-center gap-1.5 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-[#b87d14]" />
                <span>Simulate Status:</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {statusPipeline.map((st) => (
                  <button
                    key={st.status}
                    onClick={() => updateOrderStatus(currentOrder.orderId, st.status)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                      currentOrder.orderStatus === st.status
                        ? 'bg-[#b87d14] text-white'
                        : 'bg-white text-[#5c4636] hover:text-[#2c1d13] border border-[#e5d8c5]'
                    }`}
                  >
                    {st.status}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Delivery Preview Card */}
          <div className="bg-white border border-[#e5d8c5] rounded-2xl overflow-hidden shadow-sm shadow-[#2c1d13]/5">
            <div className="p-4 sm:p-5 bg-[#faf6ee] border-b border-[#e5d8c5] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bike className="w-4 h-4 text-[#b87d14]" />
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#2c1d13]">
                  Delivery Route Preview
                </h3>
              </div>
              <span className="text-[11px] text-[#755c47] font-medium">
                Direct WhatsApp Support
              </span>
            </div>

            <div className="relative h-56 w-full bg-[#f5efe3] overflow-hidden flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
                <pattern id="track-grid-warm" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#d9cbb3" strokeWidth="0.8" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#track-grid-warm)" />
                <path d="M 120 175 C 220 135, 340 185, 520 95" fill="none" stroke="#b87d14" strokeWidth="3.5" strokeDasharray="6 5" />
              </svg>

              <div className="absolute left-1/4 top-1/2 -translate-y-1/2 text-center">
                <div className="w-9 h-9 rounded-full bg-white border-2 border-[#b87d14] text-[#b87d14] flex items-center justify-center shadow-md mx-auto font-serif font-bold text-sm">
                  D
                </div>
                <div className="text-[10px] text-[#2c1d13] font-semibold bg-white/95 px-2.5 py-0.5 rounded mt-1 border border-[#e5d8c5]">
                  Darbar Kitchen
                </div>
              </div>

              <div className="absolute left-1/2 top-1/3 -translate-y-1/2 text-center">
                <div className="w-10 h-10 rounded-full bg-[#b87d14] text-white flex items-center justify-center shadow-md mx-auto">
                  <Bike className="w-5 h-5" />
                </div>
                <div className="text-[10px] text-[#2c1d13] font-semibold bg-white/95 px-2.5 py-0.5 rounded mt-1 border border-[#e6cf98]">
                  On the way
                </div>
              </div>

              <div className="absolute right-1/4 top-1/4 text-center">
                <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md mx-auto">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="text-[10px] text-[#2c1d13] font-semibold bg-white/95 px-2.5 py-0.5 rounded mt-1 border border-[#e5d8c5]">
                  Your Address
                </div>
              </div>

              <div className="absolute bottom-3 left-3 right-3 bg-white/95 p-2.5 rounded-xl border border-[#e5d8c5] text-[11px] text-[#5c4636] text-center">
                For live delivery updates, reach Darbar directly on phone or WhatsApp below.
              </div>
            </div>

            <div className="p-4 sm:p-5 bg-[#faf6ee] border-t border-[#e5d8c5] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#fdf3dc] border border-[#e6cf98] flex items-center justify-center font-bold text-[#b87d14] text-sm font-serif">
                  D
                </div>
                <div>
                  <div className="font-semibold text-[#2c1d13]">Darbar Cafe &amp; Restaurant</div>
                  <div className="text-[#755c47] text-[11px]">Freshly prepared · Sealed packaging</div>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <a
                  href={`tel:${restaurantSettings.phone}`}
                  className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-white hover:bg-[#f2eadc] text-[#2c1d13] border border-[#d8c8ae] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#b87d14]" />
                  <span>Call Kitchen</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Help</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-12 text-center bg-white rounded-2xl border border-[#e5d8c5] space-y-4">
          <p className="text-[#5c4636] text-sm">No active orders being tracked right now.</p>
          <button
            onClick={onBackToMenu}
            className="px-6 py-3 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-xs cursor-pointer transition-colors"
          >
            Order Food Now
          </button>
        </div>
      )}

      {/* Order History Section */}
      {orders.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-[#b87d14]" />
            <h2 className="text-xl font-serif font-bold text-[#2c1d13]">Order History</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="bg-white border border-[#e5d8c5] rounded-2xl p-5 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-sm text-[#b87d14]">#{ord.orderId}</span>
                    <span className="text-[11px] font-medium text-[#5c4636]">{ord.orderStatus}</span>
                  </div>
                  <div className="text-xs text-[#755c47]">
                    {ord.customerName} · {ord.orderType} · {ord.createdAt}
                  </div>
                  <div className="text-xs text-[#4a3525] line-clamp-2">
                    {ord.items.map((i) => `${i.quantity}x ${i.menuItem.name}${i.selectedPortion ? ` (${i.selectedPortion.label})` : ''}`).join(', ')}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#efe6d6] flex items-center justify-between gap-2">
                  <span className="font-mono tabular-nums font-bold text-sm text-[#2c1d13]">
                    ₹{ord.total}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveOrder(ord);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#faf6ee] hover:bg-[#f2eadc] border border-[#e5d8c5] text-xs font-medium text-[#2c1d13] cursor-pointer"
                    >
                      View
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReorder(ord)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#b87d14] hover:bg-[#9f6a0e] text-white text-xs font-semibold cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Reorder
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
