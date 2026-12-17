import React, { useState, useEffect } from "react";
import { Sparkles, ShieldCheck, Truck, ArrowRight } from "lucide-react";
import { useProducts } from "../../context/ProductContext";
import { useAuth } from "../../context/AuthContext";
import { resolveStoreBrand, buildWhatsAppUrl } from "../../utils/security";

const ANNOUNCEMENTS = [
  {
    icon: Truck,
    text: "Complimentary Farm Delivery on orders above ₹499",
    code: "CODE: WELCOME10 for 10% OFF"
  },
  {
    icon: ShieldCheck,
    text: "100% Organic & Chemical-Free Daily Harvests",
    code: "Farm to Table"
  },
  {
    icon: Sparkles,
    text: "Fresh Morning Harvest Basket is now available",
    code: "Shop Fresh"
  }
];

export default function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { storeSettings } = useProducts();
  const { currentUser } = useAuth();
  const { fullBrand, recipientName } = resolveStoreBrand(storeSettings);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = ANNOUNCEMENTS[currentIndex];
  const Icon = current.icon;

  return (
    <aside aria-label="Announcements" className="bg-noir-950 text-sand-100 text-[11px] sm:text-xs py-2 px-4 transition-all border-b border-white/5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="hidden md:flex items-center gap-2 font-sans font-bold tracking-tight shrink-0">
          {/^\s*bannar\s*farmers/i.test(fullBrand) ? (
            <span>
              <span className="text-[#86EFAC]">Bannar</span>
              <span className="text-[#FACC15]">Farmers</span>
            </span>
          ) : (
            <span className="text-gold-300 font-serif italic">{fullBrand}</span>
          )}
          <span className="text-white/30 font-normal">•</span>
          <span className="text-[10px] tracking-widest uppercase font-sans font-light text-sand-300">
            Fresh Organic Produce
          </span>
        </div>

        <div className="flex-1 flex items-center justify-center gap-2 text-center transition-all duration-500 ease-in-out">
          <Icon className="w-3.5 h-3.5 text-gold-400 shrink-0 animate-pulse-subtle" />
          <span className="font-light tracking-wide text-sand-100">
            {current.text}
          </span>
          <span className="hidden sm:inline-block text-[10px] uppercase tracking-widest font-medium text-gold-300 bg-white/10 px-2 py-0.5 rounded-full ml-1.5">
            {current.code}
          </span>
        </div>

        <div className="hidden md:flex items-center gap-4 text-[10px] tracking-widest uppercase text-sand-300 font-light shrink-0">
          <a
            href={buildWhatsAppUrl(
              storeSettings,
              `Hello ${recipientName}, I'd like to inquire about organic produce availability` +
                (currentUser?.name ? `\nCustomer: ${currentUser.name}` : "")
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold-300 transition-colors flex items-center gap-1"
          >
            <span>WhatsApp Support</span>
            <ArrowRight className="w-2.5 h-2.5" />
          </a>
        </div>
      </div>
    </aside>
  );
}

