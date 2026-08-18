import React from 'react';
import { motion } from 'framer-motion';

export const SignatureTable: React.FC = () => {
  const signatureItems = [
    {
      category: 'KERALA CUISINE',
      name: 'Heritage Sadya & Seafood Delicacies',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1200&q=85',
      note: 'Slow-cooked in cold-pressed coconut oil & aromatic spices.'
    },
    {
      category: 'SOUTH INDIAN',
      name: 'Artisanal Chettinad & Royal Tiffins',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1200&q=85',
      note: 'Freshly ground masala roasts and steamed tiffins.'
    },
    {
      category: 'MALABAR SPECIALS',
      name: 'Thalassery Biryani & Pathiri Platters',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=85',
      note: 'Short-grain Kaima rice cooked with tender spices.'
    },
    {
      category: 'CONTINENTAL',
      name: 'Charcoal Grilled Filets & Pastas',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85',
      note: 'Pan-seared cuts served with truffle glazes.'
    },
    {
      category: 'ARABIAN TABLE',
      name: 'Mandi Rice, Kebabs & Mezze Platter',
      image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=1200&q=85',
      note: 'Saffron infused basmati with slow-roasted grills.'
    },
    {
      category: 'ASIAN FUSION',
      name: 'Dim Sum, Wok Stir-Fries & Bao Buns',
      image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=85',
      note: 'Hand-crafted dumplings and vibrant umami glazes.'
    },
    {
      category: 'FUSION EXPERIENCES',
      name: 'Modern Malabar & Global Canvas',
      image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=85',
      note: 'East meets West culinary storytelling.'
    },
    {
      category: 'ARTISANAL DESSERTS',
      name: 'Deconstructed Payasam & Pastry Canvas',
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=85',
      note: 'Gold leaf garnishes and French pastry technique.'
    },
  ];

  return (
    <section id="menu" className="py-32 bg-[#F5F2EC] text-[#111111]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 text-center max-w-3xl mx-auto space-y-4"
        >
          <span className="text-[11px] font-sans tracking-[0.3em] uppercase text-[#B08D57] font-semibold">
            THE SIGNATURE TABLE
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#111111] uppercase tracking-tight">
            A MENU DESIGNED TO BE REMEMBERED.
          </h2>
          <p className="text-base sm:text-lg font-sans text-gray-600 font-light">
            Explore our curated culinary collection spanning regional heritage and international gastronomy.
          </p>
        </motion.div>

        {/* Minimal Editorial Food Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {signatureItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.8, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              data-cursor="VIEW"
              className="group cursor-pointer flex flex-col space-y-4"
            >
              <div className="relative overflow-hidden rounded-lg aspect-[4/5] bg-neutral-900 shadow-md">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transform group-hover:scale-1.08 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                
                <div className="absolute top-3 left-3 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[9px] font-sans tracking-[0.25em] text-[#B08D57] uppercase border border-[#B08D57]/30">
                  {item.category}
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="font-serif text-xl font-medium text-[#111111] group-hover:text-[#B08D57] transition-colors">
                  {item.name}
                </h3>
                <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">
                  {item.note}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
