import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const FeaturedEvents: React.FC = () => {
  const eventStories = [
    {
      title: 'THE WEDDING TABLE',
      subtitle: 'CELEBRATION & HERITAGE',
      description: 'An elegant feast designed around celebration, family and unforgettable moments.',
      detail: 'From royal welcome welcome mocktails to multi-tiered culinary counters and traditional Sadya spreads, we transform wedding celebrations into sensory culinary journeys.',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=85',
      stat: '500+ WEDDINGS HOSTED',
    },
    {
      title: 'THE CORPORATE TABLE',
      subtitle: 'EXECUTIVE EXCELLENCE',
      description: 'Refined catering for teams, meetings and meaningful business occasions.',
      detail: 'Curated box lunches, live live wok stations, and white-glove executive dinner service tailored to international business standards.',
      image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1600&q=85',
      stat: '200+ CORPORATE GALAS',
    },
    {
      title: 'THE PRIVATE TABLE',
      subtitle: 'INTIMATE GATHERINGS',
      description: 'Intimate menus created around the people who matter most.',
      detail: 'Personalized private chef experiences, artisanal pairings, and customized course menus designed for intimate home and estate celebrations.',
      image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1600&q=85',
      stat: '300+ PRIVATE DINNERS',
    },
  ];

  return (
    <section className="py-32 bg-[#F5F2EC] text-[#111111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-24 space-y-4"
        >
          <span className="text-[11px] font-sans tracking-[0.3em] uppercase text-[#B08D57] font-semibold">
            EDITORIAL FEATURE STORIES
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#111111] uppercase tracking-tight">
            MOMENTS WE CATER.
          </h2>
        </motion.div>

        {/* Large Horizontal Event Stories */}
        <div className="space-y-28">
          {eventStories.map((story, idx) => {
            const isReverse = idx % 2 !== 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                  isReverse ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <div
                  className={`lg:col-span-7 ${isReverse ? 'lg:order-2' : 'lg:order-1'}`}
                  data-cursor="VIEW"
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl aspect-[16/10] bg-neutral-900 group">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover transform group-hover:scale-1.06 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 px-4 py-1.5 bg-black/60 backdrop-blur-md rounded-full text-[10px] font-sans tracking-[0.25em] text-[#B08D57] font-semibold border border-white/10">
                      {story.stat}
                    </div>
                  </div>
                </div>

                {/* Text Content */}
                <div className={`lg:col-span-5 space-y-6 ${isReverse ? 'lg:order-1' : 'lg:order-2'}`}>
                  <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-[#B08D57] font-semibold block">
                    {story.subtitle}
                  </span>

                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111111]">
                    {story.title}
                  </h3>

                  <p className="font-serif text-xl italic font-light text-gray-800 leading-relaxed">
                    "{story.description}"
                  </p>

                  <p className="font-sans text-sm sm:text-base text-gray-600 font-light leading-relaxed">
                    {story.detail}
                  </p>

                  <div className="pt-2">
                    <a
                      href="#contact"
                      className="inline-flex items-center space-x-3 text-xs font-sans tracking-[0.2em] uppercase font-semibold text-[#111111] hover:text-[#B08D57] transition-colors border-b border-[#111111] pb-1 hover:border-[#B08D57]"
                    >
                      <span>INQUIRE FOR YOUR EVENT</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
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
