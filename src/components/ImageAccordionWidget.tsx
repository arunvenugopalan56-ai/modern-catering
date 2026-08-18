import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export const ImageAccordionWidget: React.FC = () => {
  const [activePanel, setActivePanel] = useState<number>(0);

  const accordionPanels = [
    {
      id: 0,
      title: 'WEDDING',
      subtitle: 'THE GRAND CELEBRATION',
      description: 'Orchestrated menus and regal presentation crafted for lifetime memories.',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=85',
    },
    {
      id: 1,
      title: 'CORPORATE',
      subtitle: 'EXECUTIVE DINE & NETWORK',
      description: 'Sleek, high-caliber catering designed to impress clients and partners.',
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1600&q=85',
    },
    {
      id: 2,
      title: 'KERALA FEAST',
      subtitle: 'HERITAGE SADYA & FLAVORS',
      description: 'Authentic Kerala culinary traditions served with refined luxury styling.',
      image: 'https://media.istockphoto.com/id/838927480/photo/onam-sadya-on-a-banana-leaf.jpg?s=1024x1024&w=is&k=20&c=muzWqdwIGG_giMihE3Cr4vE1fx-I5-07tyLdn71lcvg=',
    },
    {
      id: 3,
      title: 'PRIVATE CELEBRATION',
      subtitle: 'INTIMATE OCCASIONS',
      description: 'Customized gourmet dining tailored to your closest guests.',
      image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1600&q=85',
    },
    {
      id: 4,
      title: 'PREMIUM BUFFET',
      subtitle: 'CURATED CULINARY SHOWCASE',
      description: 'An expansive array of global and regional dishes presented as edible art.',
      image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1600&q=85',
    },
  ];

  return (
    <section className="py-28 bg-[#111111] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 text-center max-w-3xl mx-auto space-y-4"
        >
          <span className="text-[11px] font-sans tracking-[0.3em] uppercase text-[#B08D57] font-semibold">
            UNLIMITED ELEMENTS WIDGET • IMAGE ACCORDION
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight uppercase">
            EVERY EVENT HAS A DIFFERENT FLAVOR.
          </h2>
          <p className="text-sm sm:text-base font-sans text-gray-400 font-light">
            Hover over any panel to expand and explore our tailored event experiences.
          </p>
        </motion.div>

        {/* Large Accordion Container */}
        <div className="flex flex-col lg:flex-row h-[600px] gap-3 w-full">
          {accordionPanels.map((panel, idx) => {
            const isActive = activePanel === idx;
            return (
              <motion.div
                key={panel.id}
                onMouseEnter={() => setActivePanel(idx)}
                onClick={() => setActivePanel(idx)}
                className={`relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex-1 ${
                  isActive ? 'lg:flex-[3.5]' : 'lg:flex-[1]'
                }`}
                data-cursor="EXPLORE"
              >
                {/* Background Image */}
                <img
                  src={panel.image}
                  alt={panel.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ${
                    isActive ? 'scale-105' : 'scale-100 filter brightness-75'
                  }`}
                />

                {/* Dark Gradient Overlay */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-black/90 via-black/40 to-transparent'
                      : 'bg-black/60 hover:bg-black/40'
                  }`}
                />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between z-10">
                  {/* Top Badge */}
                  <div className="flex justify-between items-start">
                    <span className="font-sans text-[10px] tracking-[0.25em] text-[#B08D57] uppercase font-bold bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-[#B08D57]/30">
                      0{idx + 1}
                    </span>

                    <div
                      className={`w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white backdrop-blur-md transition-all duration-500 ${
                        isActive ? 'bg-[#B08D57] border-[#B08D57] rotate-45' : 'bg-black/30'
                      }`}
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Bottom Text Panel */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-gray-300 font-light block">
                      {panel.subtitle}
                    </span>

                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white tracking-wide">
                      {panel.title}
                    </h3>

                    {/* Description - Fades in on Active */}
                    <div
                      className={`overflow-hidden transition-all duration-500 ${
                        isActive ? 'max-h-24 opacity-100 mt-2' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p className="text-xs sm:text-sm font-sans text-gray-300 font-light leading-relaxed max-w-md">
                        {panel.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
