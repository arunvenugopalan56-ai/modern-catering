import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';

export const EventEnquiry: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: 'Wedding',
    eventDate: '',
    location: '',
    guests: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-32 bg-[#F5F2EC] text-[#111111]">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center space-y-4"
        >
          <span className="text-[11px] font-sans tracking-[0.3em] uppercase text-[#B08D57] font-semibold">
            GET IN TOUCH • ENQUIRY
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#111111] uppercase tracking-tight">
            PLAN YOUR EVENT.
          </h2>
          <p className="text-sm sm:text-base font-sans text-gray-600 font-light max-w-xl mx-auto">
            Fill out your celebration details below and our executive event director will respond within 24 hours.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-[#B08D57]/30 p-12 rounded-2xl text-center space-y-6 shadow-xl"
          >
            <CheckCircle className="w-16 h-16 text-[#B08D57] mx-auto" />
            <h3 className="font-serif text-3xl text-[#111111]">Thank You, {formData.name || 'Friend'}</h3>
            <p className="font-sans text-gray-600 font-light max-w-md mx-auto">
              Your event enquiry has been received. Our culinary director will review your details and contact you at {formData.phone || formData.email || 'your provided contact'}.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="inline-block mt-4 px-6 py-2.5 bg-[#111111] text-white text-xs font-sans tracking-widest uppercase rounded-md"
            >
              Submit Another Enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-8 bg-white p-8 sm:p-12 rounded-2xl shadow-xl border border-black/5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-xs font-sans tracking-widest uppercase text-gray-500 font-medium">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Ananya Nair"
                  className="w-full bg-[#F5F2EC]/50 border-b-2 border-gray-300 focus:border-[#B08D57] px-4 py-3 text-sm font-sans text-[#111111] outline-none transition-colors"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-xs font-sans tracking-widest uppercase text-gray-500 font-medium">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#F5F2EC]/50 border-b-2 border-gray-300 focus:border-[#B08D57] px-4 py-3 text-sm font-sans text-[#111111] outline-none transition-colors"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-xs font-sans tracking-widest uppercase text-gray-500 font-medium">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="ananya@example.com"
                  className="w-full bg-[#F5F2EC]/50 border-b-2 border-gray-300 focus:border-[#B08D57] px-4 py-3 text-sm font-sans text-[#111111] outline-none transition-colors"
                />
              </div>

              {/* Event Type */}
              <div className="space-y-2">
                <label className="text-xs font-sans tracking-widest uppercase text-gray-500 font-medium">
                  Event Type
                </label>
                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  className="w-full bg-[#F5F2EC]/50 border-b-2 border-gray-300 focus:border-[#B08D57] px-4 py-3 text-sm font-sans text-[#111111] outline-none transition-colors"
                >
                  <option value="Wedding">Wedding Banquet</option>
                  <option value="Corporate">Corporate Gala</option>
                  <option value="Private Event">Private Celebration</option>
                  <option value="Outdoor Catering">Outdoor Catering</option>
                  <option value="Live Stations">Live Food Stations</option>
                  <option value="Premium Buffet">Premium Buffet</option>
                </select>
              </div>

              {/* Event Date */}
              <div className="space-y-2">
                <label className="text-xs font-sans tracking-widest uppercase text-gray-500 font-medium">
                  Event Date
                </label>
                <input
                  type="date"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  className="w-full bg-[#F5F2EC]/50 border-b-2 border-gray-300 focus:border-[#B08D57] px-4 py-3 text-sm font-sans text-[#111111] outline-none transition-colors"
                />
              </div>

              {/* Number of Guests */}
              <div className="space-y-2">
                <label className="text-xs font-sans tracking-widest uppercase text-gray-500 font-medium">
                  Estimated Guests
                </label>
                <input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  placeholder="e.g. 250"
                  className="w-full bg-[#F5F2EC]/50 border-b-2 border-gray-300 focus:border-[#B08D57] px-4 py-3 text-sm font-sans text-[#111111] outline-none transition-colors"
                />
              </div>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label className="text-xs font-sans tracking-widest uppercase text-gray-500 font-medium">
                Event Location / Venue City
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Bolgatty Palace, Kochi"
                className="w-full bg-[#F5F2EC]/50 border-b-2 border-gray-300 focus:border-[#B08D57] px-4 py-3 text-sm font-sans text-[#111111] outline-none transition-colors"
              />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label className="text-xs font-sans tracking-widest uppercase text-gray-500 font-medium">
                Tell Us About Your Vision & Menu Preferences
              </label>
              <textarea
                rows={4}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Share your culinary preferences, dietary needs, or event themes..."
                className="w-full bg-[#F5F2EC]/50 border-b-2 border-gray-300 focus:border-[#B08D57] px-4 py-3 text-sm font-sans text-[#111111] outline-none transition-colors resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4 text-center">
              <button
                type="submit"
                className="group w-full sm:w-auto inline-flex items-center justify-center space-x-3 bg-[#111111] hover:bg-[#B08D57] text-white px-10 py-4 rounded-lg font-sans text-xs tracking-[0.25em] uppercase font-semibold transition-all duration-300 shadow-xl transform hover:-translate-y-0.5"
              >
                <span>SEND ENQUIRY</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
};
