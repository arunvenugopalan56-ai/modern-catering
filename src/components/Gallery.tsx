import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export const Gallery: React.FC = () => {
  const galleryItems = [
    {
      title: 'Artisanal Plating',
      category: 'CUISINE',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=85',
      span: 'col-span-1 md:col-span-2 row-span-2', // Vertical / Tall
      height: 'h-[500px]',
    },
    {
      title: 'Grand Banquet Table',
      category: 'ATMOSPHERE',
      image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1600&q=85',
      span: 'col-span-1 md:col-span-4 row-span-1', // Wide Landscape
      height: 'h-[240px]',
    },
    {
      title: 'Fresh Ingredients',
      category: 'CRAFT',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=85',
      span: 'col-span-1 md:col-span-2 row-span-1', // Square
      height: 'h-[240px]',
    },
    {
      title: 'Chef Precision',
      category: 'KITCHEN',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1200&q=85',
      span: 'col-span-1 md:col-span-2 row-span-1', // Square
      height: 'h-[240px]',
    },
    {
      title: 'Gourmet Dessert Canvas',
      category: 'DESSERT',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=85',
      span: 'col-span-1 md:col-span-4 row-span-1', // Wide
      height: 'h-[240px]',
    },
  ];

  return (
    <section id="gallery" className="py-32 bg-[#111111] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 space-y-4 text-center max-w-3xl mx-auto"
        >
          <span className="text-[11px] font-sans tracking-[0.3em] uppercase text-[#B08D57] font-semibold">
            VISUAL JOURNAL • GALLERY
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl font-normal text-white uppercase tracking-tight">
            MOMENTS IN FOCUS.
          </h2>
          <p className="text-sm sm:text-base font-sans text-gray-400 font-light">
            An asymmetric showcase of culinary artistry, luxury table setups, and behind-the-scenes mastery.
          </p>
        </motion.div>

        {/* Asymmetric Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              data-cursor="EXPLORE"
              className={`relative group cursor-pointer overflow-hidden rounded-lg bg-neutral-900 border border-white/10 shadow-xl ${item.span} ${item.height}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transform group-hover:scale-[1.03] group-hover:brightness-105 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-50 group-hover:opacity-70 transition-opacity duration-500" />

              {/* Hover Badge Info */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-sans tracking-[0.25em] text-[#B08D57] uppercase font-bold bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    {item.category}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transform translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-white font-medium group-hover:text-[#B08D57] transition-colors">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
