import React from 'react';
import { motion } from 'framer-motion';

export const Introduction: React.FC = () => {
  return (
    <section id="introduction" className="py-28 md:py-36 bg-[#F5F2EC] text-[#111111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-block text-[11px] font-sans tracking-[0.3em] uppercase text-[#B08D57] font-semibold border-b border-[#B08D57]/40 pb-1">
              THE MODERN APPROACH
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.15] text-[#111111]">
              Great food is only the beginning.
            </h2>

            <p className="text-lg md:text-xl font-sans text-gray-700 font-light leading-relaxed pt-2">
              From intimate celebrations to grand occasions, Modern Catering creates experiences where food, presentation and hospitality come together beautifully.
            </p>

            <p className="text-sm md:text-base font-sans text-gray-600 font-light leading-relaxed">
              We blend heritage culinary craftsmanship with contemporary editorial aesthetics—delivering flawless execution, bespoke menu design, and attentive service across every event scale.
            </p>
          </motion.div>

          {/* Editorial Image with Slow Scroll Scale Reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div
              data-cursor="VIEW"
              className="relative overflow-hidden rounded-xl shadow-2xl group cursor-pointer aspect-[4/5] bg-neutral-900"
            >
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=85"
                alt="Modern Plated Culinary Art"
                className="w-full h-full object-cover transform group-hover:scale-1.06 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white p-4">
                <span className="text-[10px] font-sans tracking-[0.25em] uppercase text-[#B08D57]">
                  EDITORIAL PRESENTATION
                </span>
                <p className="font-serif text-lg font-light italic mt-1">
                  Artisanal plating crafted for memorable occasions.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
