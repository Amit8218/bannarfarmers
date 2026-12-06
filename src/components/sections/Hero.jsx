import React from "react";
import { Leaf, Sprout, Truck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-sand-100 via-gold-100/70 to-sand-100 border-b border-sand-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-5 text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 bg-noir-950 text-gold-300 px-3 py-0.5 rounded-full text-[10px] sm:text-[11px] uppercase tracking-widest font-medium shadow-sm">
          <Sprout className="w-3 h-3 text-gold-400" />
          <span>Fresh From Our Fields To Your Table</span>
        </div>

        <h1 className="font-serif text-xl sm:text-3xl lg:text-4xl text-noir-950 font-normal tracking-tight">
          Pure Organic Harvest.{" "}
          <span className="italic font-medium gold-gradient-text">
            Grown Without Chemicals.
          </span>
        </h1>

        <div className="hidden sm:flex items-center justify-center gap-5 text-[11px] text-noir-800 font-normal pt-0.5">
          <span className="inline-flex items-center gap-1">
            <Leaf className="w-3.5 h-3.5 text-noir-800" />
            <span>100% Pesticide-Free Produce</span>
          </span>
          <span className="text-gold-500">•</span>
          <span className="inline-flex items-center gap-1">
            <Truck className="w-3.5 h-3.5 text-gold-600" />
            <span>Free Delivery Above ₹499</span>
          </span>
        </div>
      </div>
    </section>
  );
}

