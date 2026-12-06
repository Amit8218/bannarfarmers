import React from "react";

export default function BrandStory() {
  return (
    <section id="brand-philosophy" className="py-12 sm:py-16 bg-sand-100 border-y border-sand-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[10px] uppercase tracking-widest text-gold-600 font-semibold block">
            Our Story
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-noir-950 font-normal">
            Fresh From Our Fields To Your Table
          </h2>
          <p className="text-xs sm:text-sm text-noir-800/80 font-light leading-relaxed">
            We are a family-run organic farm dedicated to growing the freshest produce without chemicals or pesticides. Every harvest is picked carefully and delivered naturally fresh to your doorstep.
          </p>
        </div>

        {/* Imagery Showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
          <div className="aspect-[4/3] bg-sand-200 overflow-hidden shadow-sm border border-sand-300">
            <img
              src="/farm/harvest-crate.jpg"
              alt="BannarFarmers Morning Organic Harvest"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="aspect-[4/3] bg-sand-200 overflow-hidden shadow-sm border border-sand-300">
            <img
              src="/farm/mixed-veg.webp"
              alt="Seasonal Chemical-Free Farm Vegetables"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
