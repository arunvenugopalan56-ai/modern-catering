import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  return (
    <section className="relative w-full min-h-[90vh] py-32 bg-[#111111] text-white flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center filter brightness-[0.4]"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2400&q=90')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/80" />
      </div>

      {/* Dramatic Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <span className="text-[11px] font-sans tracking-[0.35em] uppercase text-[#B08D57] font-semibold bg-white/5 border border-white/10 px-4 py-1.5 rounded-full inline-block backdrop-blur-md">
            START PLANNING TODAY
          </span>

          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.1] text-white uppercase tracking-tight">
            LET'S CREATE SOMETHING <br className="hidden sm:inline" />
            <span className="italic text-[#E5D7C2] font-light">DELICIOUS.</span>
          </h2>

          <p className="max-w-2xl mx-auto text-base sm:text-xl font-sans text-gray-300 font-light leading-relaxed">
            Tell us about your upcoming occasion and let’s build a bespoke menu and dining atmosphere around it.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-4"
        >
          <a
            href="#contact"
            className="group inline-flex items-center space-x-3 bg-[#B08D57] hover:bg-white hover:text-[#111111] text-white px-9 py-4 rounded-lg font-sans text-xs tracking-[0.2em] uppercase font-semibold transition-all duration-300 transform hover:-translate-y-1 shadow-2xl"
          >
            <span>PLAN YOUR EVENT</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
          </a>

          <a
            href="tel:+919876543210"
            className="inline-flex items-center space-x-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-lg font-sans text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 backdrop-blur-md"
          >
            <Phone className="w-4 h-4 text-[#B08D57]" />
            <span>CALL US NOW</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
