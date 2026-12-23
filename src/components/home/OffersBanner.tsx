import React, { useState } from 'react';
import { Percent, Crown, Users, Check, Copy } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useOrder } from '../../context/OrderContext';

export const OffersBanner: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const { applyCoupon } = useCart();
  const { showToast } = useOrder();

  const offers = [
    {
      id: 'off-1',
      code: 'DARBAR20',
      title: '20% OFF on your first order',
      desc: 'Welcome offer for families ordering directly from Darbar. Min order ₹299.',
      icon: Percent,
    },
    {
      id: 'off-2',
      code: 'WEEKEND100',
      title: 'Flat ₹100 OFF on Family Feasts',
      desc: 'Save flat ₹100 on weekend lunches and dinners above ₹799.',
      icon: Users,
    },
    {
      id: 'off-3',
      code: 'ROYAL50',
      title: 'Flat ₹50 OFF on Orders Above ₹499',
      desc: 'Direct savings when placing your food order through WhatsApp.',
      icon: Crown,
    },
  ];

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    const res = applyCoupon(code);
    showToast(
      res.success ? 'Coupon Applied' : 'Code Copied',
      res.success ? res.message : `Code ${code} copied to clipboard!`,
      'success'
    );
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="text-xs font-semibold text-[#b87d14] mb-1">
          Value for Every Table
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2c1d13]">
          Family Offers &amp; Coupons
        </h2>
        <p className="text-sm text-[#5c4636] mt-1">
          Tap any code below to apply savings before sending your order on WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {offers.map((offer) => {
          const Icon = offer.icon;
          const isCopied = copiedCode === offer.code;
          return (
            <div
              key={offer.id}
              className="bg-white border border-[#e5d8c5] hover:border-[#c99732] rounded-2xl p-6 shadow-sm shadow-[#2c1d13]/5 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#fdf3dc] border border-[#e6cf98] flex items-center justify-center text-[#b87d14] mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif font-bold text-[#2c1d13] mb-2">
                  {offer.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5c4636] leading-relaxed mb-6">
                  {offer.desc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(offer.code)}
                className="w-full py-3 px-4 rounded-xl bg-[#faf6ee] hover:bg-[#fdf3dc] text-[#2c1d13] font-mono text-xs font-bold tracking-wider flex items-center justify-between border border-dashed border-[#c99732] transition-colors cursor-pointer"
              >
                <span>{offer.code}</span>
                {isCopied ? (
                  <span className="text-emerald-700 flex items-center gap-1 text-xs font-sans">
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </span>
                ) : (
                  <span className="text-[#b87d14] flex items-center gap-1 text-xs font-sans font-semibold">
                    <Copy className="w-3.5 h-3.5" />
                    Apply Code
                  </span>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
