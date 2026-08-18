import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';

export const FlipBoxCarouselWidget: React.FC = () => {
  const [flippedCards, setFlippedCards] = useState<{ [key: number]: boolean }>({});
  const [currentIndex, setCurrentIndex] = useState(0);

  const flipCardsData = [
    {
      title: 'KERALA FEAST',
      frontImage: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1200&q=85',
      subtitle: 'ROYAL SADYA EXPERIENCE',
      backDescription: 'Authentic Kerala flavours prepared with carefully selected ingredients, traditional slow-cooking techniques, and contemporary editorial presentation.',
      highlights: ['Banana Leaf Presentation', 'Nadan Kozhi Varuthathu', 'Fish Molee', 'Payasam Trio']
    },
    {
      title: 'MALABAR SPECIALS',
      frontImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=85',
      subtitle: 'COASTAL SPICE HARMONY',
      backDescription: 'Rich aromatics and heritage recipes from the Malabar coast, celebrating spices, slow-dump cooked biryanis, and artisanal breads.',
      highlights: ['Thalassery Dum Biryani', 'Kallummakkaya Roast', 'Coin Parotta', 'Sulaimani Tea Bar']
    },
    {
      title: 'ARABIAN TABLE',
      frontImage: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=1200&q=85',
      subtitle: 'MIDDLE EASTERN GRANDEUR',
      backDescription: 'A opulent spread of grilled charcoal kebabs, fragrant Mandi rice, smooth hummus and fresh artisan flatbreads.',
      highlights: ['Chicken Mandi', 'Shish Taouk', 'Cold Mezze Platter', 'Baklava & Kunafa']
    },
    {
      title: 'CONTEMPORARY INDIAN',
      frontImage: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=85',
      subtitle: 'MODERN DESI GASTRONOMY',
      backDescription: 'Classic North & South Indian regional favorites reimagined with elevated presentation, subtle spicing, and pan-seared finesse.',
      highlights: ['Dal Makhani Truffle', 'Butter Chicken Tartlets', 'Amritsari Kulcha', 'Zafrani Pulao']
    },
    {
      title: 'ASIAN FUSION',
      frontImage: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=85',
      subtitle: 'PAN-ASIAN FLAVORS',
      backDescription: 'Vibrant wok-tossed delights, handcrafted dim sums, and delicate sushi platters infused with umami balance.',
      highlights: ['Truffle Edamame Dim Sum', 'Kung Pao Chicken', 'Pad Thai Live Counter', 'Matcha Parfait']
    },
    {
      title: 'DESSERT CANVAS',
      frontImage: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1200&q=85',
      subtitle: 'SWEET FINALE',
      backDescription: 'An impressive grand dessert buffet featuring deconstructed Indian sweets, French patisserie, and artisanal ice cream counters.',
      highlights: ['Elaneer Payasam Mousse', 'Belgian Chocolate Dome', 'Live Gelato Bar', 'Berry Pavlova']
    },
  ];

  const handleCardClick = (index: number) => {
    setFlippedCards((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1 >= flipCardsData.length - 2 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? flipCardsData.length - 3 : prev - 1));
  };

  return (
    <section className="py-28 bg-[#111111] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3"
          >
            <span className="text-[11px] font-sans tracking-[0.3em] uppercase text-[#B08D57] font-semibold">
              UNLIMITED ELEMENTS WIDGET • FLIP BOX CAROUSEL
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight uppercase">
              DISCOVER THE MENU.
            </h2>
            <p className="text-xs sm:text-sm font-sans text-gray-400 font-light">
              Click or hover any card to flip and view signature items & culinary notes.
            </p>
          </motion.div>

          {/* Carousel Navigation Buttons */}
          <div className="flex items-center space-x-3">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-white/20 hover:border-[#B08D57] hover:bg-[#B08D57] flex items-center justify-center text-white transition-all duration-300"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-white/20 hover:border-[#B08D57] hover:bg-[#B08D57] flex items-center justify-center text-white transition-all duration-300"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3D Flip Card Carousel Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {flipCardsData.slice(currentIndex, currentIndex + 3).map((card, i) => {
            const index = currentIndex + i;
            const isFlipped = !!flippedCards[index];

            return (
              <div
                key={card.title + index}
                className="w-full h-[460px] [perspective:1200px] cursor-pointer"
                onClick={() => handleCardClick(index)}
                data-cursor="FLIP"
              >
                <motion.div
                  className="relative w-full h-full rounded-2xl transition-transform duration-700 [transform-style:preserve-3d]"
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* FRONT OF CARD */}
                  <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-2xl [backface-visibility:hidden] bg-neutral-900 border border-white/10 flex flex-col justify-end p-8">
                    <img
                      src={card.frontImage}
                      alt={card.title}
                      className="absolute inset-0 w-full h-full object-cover filter brightness-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    
                    <div className="relative z-10 space-y-2">
                      <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-[#B08D57] font-semibold">
                        {card.subtitle}
                      </span>
                      <h3 className="font-serif text-3xl font-medium tracking-wide text-white">
                        {card.title}
                      </h3>
                      <div className="inline-flex items-center space-x-2 text-xs font-sans text-gray-300 font-light pt-2">
                        <RotateCw className="w-3.5 h-3.5 text-[#B08D57] animate-spin-slow" />
                        <span>Tap to flip details</span>
                      </div>
                    </div>
                  </div>

                  {/* BACK OF CARD */}
                  <div className="absolute inset-0 w-full h-full rounded-2xl p-8 bg-[#1A1A1A] border border-[#B08D57]/40 text-white [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col justify-between shadow-2xl">
                    <div className="space-y-4">
                      <div className="flex justify-between items-start border-b border-white/10 pb-4">
                        <div>
                          <span className="text-[9px] font-sans tracking-[0.25em] text-[#B08D57] uppercase font-bold">
                            CUISINE HIGHLIGHT
                          </span>
                          <h4 className="font-serif text-2xl font-medium mt-1">{card.title}</h4>
                        </div>
                        <RotateCw className="w-4 h-4 text-[#B08D57]" />
                      </div>

                      <p className="text-xs sm:text-sm font-sans text-gray-300 font-light leading-relaxed">
                        {card.backDescription}
                      </p>

                      <div className="pt-2">
                        <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-gray-400 block mb-2 font-semibold">
                          SIGNATURE INCLUSIONS:
                        </span>
                        <ul className="grid grid-cols-1 gap-1.5 text-xs font-sans text-gray-200">
                          {card.highlights.map((h, idx) => (
                            <li key={idx} className="flex items-center space-x-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#B08D57]" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex justify-between items-center text-xs font-sans text-[#B08D57] tracking-widest uppercase font-medium">
                      <span>EXPLORE MENU OPTIONS</span>
                      <span>→</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
