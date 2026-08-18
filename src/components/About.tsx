import React from 'react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-[#111111] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Chef / Kitchen Editorial Photography */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
            data-cursor="VIEW"
          >
            <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-neutral-900 shadow-2xl group border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1600&q=85"
                alt="Executive Chef Preparing Food"
                className="w-full h-full object-cover transform group-hover:scale-1.05 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 text-white space-y-1">
                <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-[#B08D57] font-semibold">
                  OUR CULINARY PHILOSOPHY
                </span>
                <p className="font-serif text-xl italic font-light">
                  "Respecting traditional heritage while continually redefining modern presentation."
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Brand Story */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-4">
              <span className="text-[11px] font-sans tracking-[0.3em] uppercase text-[#B08D57] font-semibold border-b border-[#B08D57]/40 pb-1">
                OUR STORY
              </span>

              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.15] text-white">
                Modern food. Thoughtful service. Beautiful occasions.
              </h2>
            </div>

            <p className="font-sans text-base sm:text-lg text-gray-300 font-light leading-relaxed">
              Founded on the principle that exceptional food is the soul of any milestone event, Modern Catering bridges authentic regional Indian gastronomy with contemporary luxury hospitality.
            </p>

            <p className="font-sans text-sm sm:text-base text-gray-400 font-light leading-relaxed">
              Every menu item is meticulously researched, prepared with locally sourced premium ingredients, and presented with clean editorial flair. Our team handles every aspect—from logistics and table styling to seamless service—allowing you to be a guest at your own celebration.
            </p>

            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center space-x-3 bg-[#B08D57] hover:bg-white hover:text-[#111111] text-white px-8 py-4 rounded-lg text-xs font-sans uppercase font-semibold tracking-widest transition-all duration-300 shadow-xl"
              >
                <span>OUR STORY →</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
