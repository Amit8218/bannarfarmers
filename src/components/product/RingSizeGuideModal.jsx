import React, { useState } from "react";
import { X, Scale, HelpCircle, MessageCircle } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useProducts } from "../../context/ProductContext";
import { useAuth } from "../../context/AuthContext";
import { resolveStoreBrand, buildWhatsAppUrl } from "../../utils/security";

const PACK_WEIGHTS = [
  { pack: "250g Bundle", servings: "2-3 Meals", ideal: "Fresh leafy greens, coriander, mint & honey tasting jars" },
  { pack: "500g Pack", servings: "4-6 Meals", ideal: "Small families, daily sabzi, tomatoes & cold-pressed oils" },
  { pack: "1kg Standard", servings: "Weekly Staple", ideal: "Regular kitchen produce, atta, rice & seasonal baskets" },
  { pack: "2.5kg Family Box", servings: "7-10 Days", ideal: "Mixed seasonal vegetable crates for family kitchens" },
  { pack: "5kg Farm Sack", servings: "Monthly Supply", ideal: "Stone-ground whole wheat atta & aged organic basmati" },
];

export default function RingSizeGuideModal() {
  const { isRingGuideOpen, setIsRingGuideOpen } = useCart();
  const { storeSettings } = useProducts();
  const { currentUser } = useAuth();
  const { brandName, fullBrand, recipientName } = resolveStoreBrand(storeSettings);
  const [activeTab, setActiveTab] = useState("chart"); // 'chart' | 'calculator'
  const [familySize, setFamilySize] = useState(4);

  if (!isRingGuideOpen) return null;

  const weeklyVegKg = (familySize * 0.75).toFixed(1);
  const weeklyAttaKg = (familySize * 0.6).toFixed(1);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-noir-950/75 backdrop-blur-sm transition-opacity"
        onClick={() => setIsRingGuideOpen(false)}
      />

      {/* Modal */}
      <div className="relative bg-sand-50 w-full max-w-2xl shadow-2xl z-10 border border-sand-200 overflow-hidden my-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-sand-200">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-gold-600 font-medium block">
              {brandName} Kitchen Guide
            </span>
            <h3 className="font-serif text-xl text-noir-950 font-normal">
              Pack Weights &amp; Weekly Portion Guide
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setIsRingGuideOpen(false)}
            className="p-1.5 text-noir-800 hover:text-gold-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-sand-200 bg-sand-100/50">
          <button
            onClick={() => setActiveTab("chart")}
            className={`flex-1 py-3 text-xs uppercase tracking-widest font-light transition-all ${
              activeTab === "chart"
                ? "border-b-2 border-noir-950 font-medium text-noir-950 bg-sand-50"
                : "text-stone-600 hover:text-noir-900"
            }`}
          >
            Pack Sizes Chart
          </button>
          <button
            onClick={() => setActiveTab("calculator")}
            className={`flex-1 py-3 text-xs uppercase tracking-widest font-light transition-all ${
              activeTab === "calculator"
                ? "border-b-2 border-noir-950 font-medium text-noir-950 bg-sand-50"
                : "text-stone-600 hover:text-noir-900"
            }`}
          >
            Family Portion Planner
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
          {activeTab === "chart" ? (
            <div>
              <p className="text-xs text-stone-600 font-light leading-relaxed mb-4">
                All {fullBrand} produce is freshly weighed at morning packing without cold-storage moisture loss. Choose pack sizes that match your weekly kitchen needs.
              </p>

              {/* Table */}
              <div className="overflow-x-auto border border-sand-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-sand-100/80 text-[10px] uppercase tracking-widest text-noir-900 border-b border-sand-200">
                    <tr>
                      <th className="py-2.5 px-3">Pack Size</th>
                      <th className="py-2.5 px-3">Approx Usage</th>
                      <th className="py-2.5 px-3">Best For</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sand-200/60 font-light text-stone-700">
                    {PACK_WEIGHTS.map((row) => (
                      <tr key={row.pack} className="hover:bg-sand-100/40">
                        <td className="py-2.5 px-3 font-medium text-noir-900 whitespace-nowrap">{row.pack}</td>
                        <td className="py-2.5 px-3 whitespace-nowrap">{row.servings}</td>
                        <td className="py-2.5 px-3">{row.ideal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Storage Tips */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 text-xs text-stone-600 font-light">
                <div className="p-4 bg-sand-100/60 border border-sand-200/80">
                  <strong className="text-noir-900 block font-medium mb-1">
                    Leafy Greens Care
                  </strong>
                  Keep spinach &amp; coriander wrapped in breathable paper inside the crisper drawer for up to 5 days of fresh crunch.
                </div>
                <div className="p-4 bg-sand-100/60 border border-sand-200/80">
                  <strong className="text-noir-900 block font-medium mb-1">
                    Unrefined Atta &amp; Oils
                  </strong>
                  Store stone-ground whole wheat in an airtight steel container and Kachi Ghani mustard oil away from direct stove heat.
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <p className="text-xs text-stone-600 font-light">
                Slide to match your household size for a suggested weekly fresh organic order:
              </p>

              {/* Interactive Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-light text-stone-500">Family Members:</span>
                  <span className="font-serif text-lg font-medium text-noir-950">
                    {familySize} {familySize === 1 ? "Person" : "People"}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={familySize}
                  onChange={(e) => setFamilySize(parseInt(e.target.value, 10))}
                  className="w-full accent-noir-950 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 bg-sand-100/60 border border-sand-200 p-5 text-center">
                <div>
                  <Scale className="w-5 h-5 text-noir-800 mx-auto mb-1" />
                  <span className="text-[10px] uppercase tracking-wider text-stone-500 block">Weekly Vegetables</span>
                  <span className="font-serif text-xl text-noir-950 font-medium">{weeklyVegKg} kg</span>
                </div>
                <div>
                  <Scale className="w-5 h-5 text-gold-600 mx-auto mb-1" />
                  <span className="text-[10px] uppercase tracking-wider text-stone-500 block">Weekly Whole Wheat</span>
                  <span className="font-serif text-xl text-noir-950 font-medium">{weeklyAttaKg} kg</span>
                </div>
              </div>

              {/* Recommendation Box */}
              <div className="p-4 bg-gold-100/60 border border-gold-300 text-center">
                <span className="text-[10px] uppercase tracking-widest text-gold-700 font-medium block">
                  Recommended Basket
                </span>
                <p className="font-serif text-xl text-noir-950 mt-1">
                  {familySize <= 2 ? "1kg Produce + 1kg Atta" : familySize <= 5 ? "2.5kg Family Box + 5kg Atta" : "2x Family Boxes + 10kg Sack"}
                </p>
              </div>
            </div>
          )}

          {/* Need help? WhatsApp */}
          <div className="pt-4 border-t border-sand-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-stone-600 font-light">
              <HelpCircle className="w-4 h-4 text-gold-600 shrink-0" />
              <span>Need custom bulk sacks or restaurant orders?</span>
            </div>
            <a
              href={buildWhatsAppUrl(
                storeSettings,
                `Hello ${recipientName}, I'd like help choosing farm pack weights` +
                  (currentUser?.name ? `\nCustomer: ${currentUser.name}` : "")
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-wider text-noir-900 hover:text-gold-600 flex items-center gap-1 font-medium whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
