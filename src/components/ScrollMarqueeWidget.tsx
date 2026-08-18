import React from 'react';

export const ScrollMarqueeWidget: React.FC = () => {
  const line1Items = [
    'WEDDINGS',
    'CORPORATE',
    'PRIVATE EVENTS',
    'LIVE STATIONS',
    'PREMIUM BUFFETS',
    'CELEBRATIONS',
    'KERALA FEASTS',
  ];

  const line2Items = [
    'CRAFTED WITH CARE',
    'SERVED WITH STYLE',
    'MADE TO BE REMEMBERED',
    'EXCEPTIONAL CUISINE',
  ];

  return (
    <section className="py-20 bg-[#111111] text-white border-y border-white/10 overflow-hidden select-none">
      {/* Top Marquee Row */}
      <div className="mb-6 flex overflow-hidden no-scrollbar">
        <div className="animate-marquee whitespace-nowrap flex items-center space-x-12">
          {[...line1Items, ...line1Items, ...line1Items].map((item, idx) => (
            <div key={idx} className="flex items-center space-x-12">
              <span className="font-serif text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-white/90 hover:text-[#B08D57] transition-colors uppercase">
                {item}
              </span>
              <span className="text-[#B08D57] text-2xl sm:text-4xl">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Reverse Marquee Row */}
      <div className="flex overflow-hidden no-scrollbar">
        <div className="animate-marquee-reverse whitespace-nowrap flex items-center space-x-12">
          {[...line2Items, ...line2Items, ...line2Items].map((item, idx) => (
            <div key={idx} className="flex items-center space-x-12">
              <span className="font-serif text-3xl sm:text-5xl md:text-6xl font-light italic tracking-tight text-[#E5D7C2]/80 hover:text-white transition-colors uppercase">
                {item}
              </span>
              <span className="text-white/40 text-xl sm:text-3xl">—</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
