import React from 'react';
import { CheckCircle2, Clock, MapPin, MessageCircle, ArrowRight, ShoppingBag, Utensils } from 'lucide-react';
import { Order } from '../../types';
import { useOrder } from '../../context/OrderContext';
import { NotificationService } from '../../services/notificationService';

interface OrderConfirmedPageProps {
  order: Order;
  onTrackOrder: () => void;
  onContinueShopping: () => void;
}

export const OrderConfirmedPage: React.FC<OrderConfirmedPageProps> = ({
  order,
  onTrackOrder,
  onContinueShopping,
}) => {
  const { restaurantSettings } = useOrder();
  const whatsappUrl = NotificationService.generateWhatsAppOrderUrl(
    restaurantSettings.whatsappNumber,
    order.orderId
  );

  const steps = [
    { title: 'Received', done: true },
    { title: 'Confirmed', done: true },
    { title: 'Preparing', done: order.orderStatus === 'Preparing' || order.orderStatus === 'Ready' || order.orderStatus === 'Out for Delivery' || order.orderStatus === 'Delivered' },
    { title: 'Ready', done: order.orderStatus === 'Ready' || order.orderStatus === 'Out for Delivery' || order.orderStatus === 'Delivered' },
    { title: 'Out for Delivery', done: order.orderStatus === 'Out for Delivery' || order.orderStatus === 'Delivered' },
  ];

  return (
    <div className="py-10 md:py-16 max-w-3xl mx-auto px-4 sm:px-6 text-[#2c1d13]">
      <div className="bg-white border border-[#e5d8c5] rounded-2xl p-6 sm:p-8 shadow-lg shadow-[#2c1d13]/5 space-y-8">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
            <span>✓ Order Saved at Darbar</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2c1d13]">
            Thank you, {order.customerName}!
          </h1>

          <div className="flex items-center justify-center gap-3 text-xs">
            <span className="text-[#755c47]">Order Number:</span>
            <span className="font-mono font-bold text-[#b87d14] text-sm">#{order.orderId}</span>
          </div>

          <div className="p-3 rounded-xl bg-[#fdf3dc] border border-[#e6cf98] max-w-md mx-auto flex items-center justify-center gap-3 text-xs text-[#2c1d13]">
            <Clock className="w-4 h-4 text-[#b87d14] shrink-0" />
            <span>Estimated Preparation / Delivery: <strong>35–45 minutes</strong></span>
          </div>
        </div>

        {/* Status Stepper Progression */}
        <div className="py-5 border-y border-[#ece1cf]">
          <div className="text-[11px] font-bold text-[#b87d14] uppercase tracking-[0.18em] mb-4 text-center">
            Kitchen Preparation Pipeline
          </div>
          <div className="grid grid-cols-5 gap-1 relative text-center">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold font-mono transition-colors ${
                    step.done
                      ? 'bg-[#b87d14] text-white ring-4 ring-[#fdf3dc]'
                      : 'bg-[#faf6ee] text-[#a08d77] border border-[#e5d8c5]'
                  }`}
                >
                  {step.done ? '✓' : idx + 1}
                </div>
                <span
                  className={`text-[11px] mt-2 font-medium leading-tight ${
                    step.done ? 'text-[#2c1d13] font-semibold' : 'text-[#8f7a64]'
                  }`}
                >
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Order Details & Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="p-4 rounded-xl bg-[#faf6ee] border border-[#e5d8c5] space-y-3">
            <h3 className="font-bold text-[#2c1d13] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <Utensils className="w-3.5 h-3.5 text-[#b87d14]" />
              <span>Dishes Ordered ({order.items.length})</span>
            </h3>

            <div className="divide-y divide-[#ece1cf] space-y-2">
              {order.items.map((item) => (
                <div key={item.id} className="pt-2 first:pt-0 flex items-start justify-between gap-2">
                  <div>
                    <span className="font-semibold text-[#2c1d13]">
                      {item.quantity}x {item.menuItem.name}
                    </span>
                    {item.selectedPortion && (
                      <div className="text-[10px] text-[#b87d14]">
                        Portion: {item.selectedPortion.label}
                      </div>
                    )}
                    {item.selectedAddOns?.length > 0 && (
                      <div className="text-[10px] text-[#755c47]">
                        {item.selectedAddOns.map((a) => a.name).join(', ')}
                      </div>
                    )}
                  </div>
                  <span className="font-mono text-[#2c1d13] font-semibold">₹{item.itemTotal}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#e5d8c5] space-y-1 text-[#5c4636]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono text-[#2c1d13] font-medium">₹{order.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className="font-mono text-[#2c1d13] font-medium">
                  {order.deliveryFee === 0 ? 'As confirmed / Free' : `₹${order.deliveryFee}`}
                </span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Discount</span>
                  <span className="font-mono">-₹{order.discount}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-[#2c1d13] pt-2 text-sm border-t border-[#e5d8c5]">
                <span>Total Amount</span>
                <span className="font-mono text-[#b87d14]">₹{order.total}</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#faf6ee] border border-[#e5d8c5] space-y-4">
            <div>
              <h3 className="font-bold text-[#2c1d13] uppercase tracking-wider text-[11px] flex items-center gap-1.5 mb-2">
                <MapPin className="w-3.5 h-3.5 text-[#b87d14]" />
                <span>Delivery Address</span>
              </h3>
              <p className="text-[#4a3525] leading-relaxed font-medium">
                {order.deliveryAddress || 'Self Pickup / Takeaway at Restaurant'}
              </p>
              {order.landmark && (
                <p className="text-[#755c47] text-[11px] mt-0.5">
                  Landmark: {order.landmark}
                </p>
              )}
              {order.pincode && (
                <p className="text-[#755c47] text-[11px]">
                  Pincode: {order.pincode}
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-[#e5d8c5]">
              <div className="font-bold text-[#2c1d13] uppercase tracking-wider text-[11px] mb-1.5">
                Payment Status
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#4a3525] font-medium">{order.paymentMethod}</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    order.paymentStatus === 'Paid'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-[#fdf3dc] text-[#7a5210] border border-[#e6cf98]'
                  }`}
                >
                  {order.paymentStatus}
                </span>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-[#5c4636] bg-white p-3 rounded-lg border border-[#e5d8c5]">
              Tap <strong className="text-[#2c1d13]">Contact Restaurant</strong> below to confirm your order directly on WhatsApp.
            </div>
          </div>
        </div>

        {/* Bottom CTA Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onTrackOrder}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>Track Order</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onContinueShopping}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white hover:bg-[#faf6ee] text-[#2c1d13] border border-[#d8c8ae] font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#b87d14]" />
            <span>Continue Ordering</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Contact Restaurant</span>
          </a>
        </div>
      </div>
    </div>
  );
};
