import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "Every detail was handled beautifully, and the food was undeniably the highlight of the evening for all our guests.",
      author: "Vikram & Ananya Nair",
      event: "Grand Wedding Banquet • Kochi",
    },
    {
      quote: "Modern Catering elevated our annual corporate summit to an editorial level. The live Asian stations were spectacular.",
      author: "Rohan Mehta",
      event: "Managing Director, Apex Global",
    },
    {
      quote: "The Kerala Sadya fusion menu was cooked with pure soul and served with white-glove precision. Flawless execution.",
      author: "Dr. Lakshmi Menon",
      event: "Private Estate Celebration",
    },
    {
      quote: "Bespoke presentation, warm hospitality, and unforgettable flavors. They transformed our vision into culinary art.",
      author: "Siddharth & Priya Varma",
      event: "Destination Engagement Gala",
    },
  ];

  const next = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section className="py-32 bg-[#F5F2EC] text-[#111111] overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-4 mb-16"
        >
          <span className="text-[11px] font-sans tracking-[0.3em] uppercase text-[#B08D57] font-semibold">
            TESTIMONIALS • GUEST REVIEWS
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#111111] uppercase tracking-tight">
            HEARD FROM THE TABLE.
          </h2>
        </motion.div>

        {/* Minimal Quote Showcase with Ample Whitespace */}
        <div className="relative py-12 px-4 min-h-[260px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8 max-w-3xl"
            >
              <Quote className="w-10 h-10 text-[#B08D57] mx-auto opacity-40" />

              <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl font-light text-[#111111] leading-relaxed italic">
                "{testimonials[activeTestimonial].quote}"
              </blockquote>

              <div className="space-y-1">
                <h4 className="font-sans text-base font-semibold tracking-widest uppercase text-[#111111]">
                  {testimonials[activeTestimonial].author}
                </h4>
                <p className="font-sans text-xs tracking-wider text-[#B08D57] font-medium">
                  {testimonials[activeTestimonial].event}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Dots & Controls */}
        <div className="flex items-center justify-center space-x-6 pt-12">
          <button
            onClick={prev}
            className="p-3 rounded-full border border-[#111111]/20 hover:border-[#B08D57] hover:bg-[#B08D57] hover:text-white transition-all duration-300"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex space-x-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  activeTestimonial === i ? 'w-8 bg-[#B08D57]' : 'w-2 bg-[#111111]/20'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="p-3 rounded-full border border-[#111111]/20 hover:border-[#B08D57] hover:bg-[#B08D57] hover:text-white transition-all duration-300"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
