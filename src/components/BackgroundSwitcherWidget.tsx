import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const BackgroundSwitcherWidget: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const eventAtmospheres = [
    {
      id: 0,
      category: 'WEDDING',
      title: 'Regal Wedding Banquets',
      description: 'Sophisticated dining architecture designed for grand receptions, intimate pheras, and memorable family feasts.',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85',
      features: ['Curated 5-Course Plated Menus', 'Custom Dessert Canvases', 'Live Chef Carving Stations'],
    },
    {
      id: 1,
      category: 'CORPORATE',
      title: 'Executive Galas & Launches',
      description: 'Flawless culinary timing, discreet white-glove service, and high-impact presentation for brand milestones.',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=2000&q=85',
      features: ['Networking Finger Food Platters', 'Barista & Mocktail Lounges', 'VVIP Plated Seating'],
    },
    {
      id: 2,
      category: 'BIRTHDAY',
      title: 'Milestone Celebrations',
      description: 'Vibrant, interactive food counters, signature cocktail pairings, and custom artisanal cake displays.',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=2000&q=85',
      features: ['Live Flame Grill Stations', 'Gourmet Dessert Buffets', 'Kids & Adults Themed Menus'],
    },
    {
      id: 3,
      category: 'ENGAGEMENT',
      title: 'Intimate Betrothals',
      description: 'Refined gatherings where traditional hospitality meets minimalist editorial elegance.',
      image: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=2000&q=85',
      features: ['Bespoke Welcome Cocktails', 'Regional Heritage Platters', 'Personalized Menu Cards'],
    },
    {
      id: 4,
      category: 'PRIVATE DINNER',
      title: 'Chef Table Experience',
      description: 'An exclusive multi-course dining story prepared privately for your guest of honor.',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=2000&q=85',
      features: ['Personal Executive Chef On-site', 'Wine & Beverage Pairing', 'Sommelier & Steward Service'],
    },
  ];

  const currentAtmosphere = eventAtmospheres[activeTab];

  return (
    <section id="events" className="relative min-h-[700px] py-32 bg-[#111111] text-white overflow-hidden flex items-center">
      {/* Dynamic Background Image Crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentAtmosphere.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${currentAtmosphere.image}')` }}
        >
          {/* Dark Overlay for Text Legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/50" />
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
      </AnimatePresence>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Interactive Selector Tabs */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-3"
            >
              <span className="text-[11px] font-sans tracking-[0.3em] uppercase text-[#B08D57] font-semibold">
                UNLIMITED ELEMENTS WIDGET • BACKGROUND SWITCHER
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal uppercase tracking-tight">
                YOUR OCCASION. <br /> YOUR ATMOSPHERE.
              </h2>
            </motion.div>

            {/* Event Category Buttons */}
            <div className="flex flex-col space-y-2 pt-4">
              {eventAtmospheres.map((item, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={item.id}
                    onMouseEnter={() => setActiveTab(idx)}
                    onClick={() => setActiveTab(idx)}
                    className={`group text-left px-6 py-4 rounded-xl transition-all duration-500 flex items-center justify-between border ${
                      isActive
                        ? 'bg-[#B08D57] border-[#B08D57] text-white shadow-xl translate-x-2'
                        : 'bg-black/40 backdrop-blur-md border-white/10 text-gray-300 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <span className="font-serif text-lg tracking-wider font-medium">{item.category}</span>
                    <ArrowRight
                      className={`w-4 h-4 transform transition-transform ${
                        isActive ? 'translate-x-1' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Active Atmosphere Details */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentAtmosphere.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="bg-black/60 backdrop-blur-xl border border-white/15 p-8 sm:p-12 rounded-2xl space-y-6 shadow-2xl"
              >
                <div className="inline-block px-3 py-1 bg-[#B08D57]/20 border border-[#B08D57]/50 rounded-full text-[10px] font-sans tracking-[0.25em] text-[#B08D57] uppercase">
                  EXPERIENCE HIGHLIGHT
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-normal text-white">
                  {currentAtmosphere.title}
                </h3>

                <p className="font-sans text-base text-gray-300 font-light leading-relaxed">
                  {currentAtmosphere.description}
                </p>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-gray-400 font-semibold block">
                    WHAT WE PROVIDE:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentAtmosphere.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center space-x-3 text-xs font-sans text-gray-200">
                        <CheckCircle2 className="w-4 h-4 text-[#B08D57] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <a
                    href="#contact"
                    className="inline-flex items-center space-x-3 bg-white text-[#111111] hover:bg-[#B08D57] hover:text-white px-6 py-3 rounded-lg font-sans text-xs tracking-widest uppercase font-semibold transition-all duration-300"
                  >
                    <span>CURATE THIS EVENT</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
