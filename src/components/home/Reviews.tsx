import React from 'react';
import { Star, CheckCircle } from 'lucide-react';

export const Reviews: React.FC = () => {
  const reviews = [
    {
      stars: 5,
      review:
        'The Chicken Al-Faham Mandi and Garlic Naan were outstanding. Rich flavours, generous portions, and warm family hospitality.',
      author: 'Rajesh Kapoor',
      tag: 'Family Dinner Guest',
    },
    {
      stars: 5,
      review:
        'Ordering on WhatsApp is so simple. Our Paneer Butter Masala, Biryani, and Momos arrived freshly packed and piping hot.',
      author: 'Dr. Sneha Iyer',
      tag: 'Online Order Regular',
    },
    {
      stars: 5,
      review:
        'A truly welcoming family atmosphere with great food for both elders and kids. The Murgh Malai Tikka straight from the tandoor is a must-try.',
      author: 'Rohit Yadav',
      tag: 'Dine-In Guest',
    },
  ];

  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-[#b87d14] mb-1">
            Warm Memories
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2c1d13]">
            Guest Stories
          </h2>
          <p className="text-sm text-[#5c4636] mt-1">
            Dining experiences shared by Darbar families and regulars.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-[#2c1d13] self-start sm:self-auto">
          <Star className="w-4 h-4 text-[#c98c1e] fill-[#c98c1e]" />
          <span>4.8 / 5 Rating</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((r, i) => (
          <div
            key={i}
            className="bg-white border border-[#e5d8c5] rounded-2xl p-6 shadow-sm shadow-[#2c1d13]/5 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex text-[#c98c1e]">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-3.5 h-3.5 ${
                        idx < r.stars ? 'fill-[#c98c1e] text-[#c98c1e]' : 'text-[#e5d8c5]'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-[#755c47]">{r.tag}</span>
              </div>

              <p className="text-sm text-[#4a3525] leading-relaxed italic">
                "{r.review}"
              </p>
            </div>

            <div className="pt-3 border-t border-[#ece1cf] flex items-center justify-between text-xs">
              <div className="font-semibold text-[#2c1d13]">{r.author}</div>
              <div className="flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Verified Guest</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
