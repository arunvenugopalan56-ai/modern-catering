import React from 'react';
import { motion } from 'framer-motion';

export const Stats: React.FC = () => {
  const statsData = [
    { number: '10+', label: 'Years of Experience' },
    { number: '500+', label: 'Events Catered' },
    { number: '50K+', label: 'Guests Served' },
    { number: '25+', label: 'Signature Menus' },
  ];

  return (
    <section className="py-20 bg-[#111111] text-white border-y border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          {statsData.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="pt-6 md:pt-0 px-4 first:pt-0 flex flex-col items-center"
            >
              <span className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#B08D57] tracking-tight">
                {stat.number}
              </span>
              <span className="mt-3 text-xs md:text-sm font-sans tracking-[0.2em] uppercase text-gray-400 font-light">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
