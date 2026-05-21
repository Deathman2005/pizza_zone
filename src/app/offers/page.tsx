"use client";

import React, { useState, useEffect } from "react";
import { Tag, Copy, Sparkles, Clock, Check, Pizza } from "lucide-react";
import { toast } from "@/components/ToastNotification";

export default function OffersPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  
  // Countdown Timer state: 2 hours 14 mins 32 secs remaining
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 14, seconds: 32 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return { hours: 0, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast(`Coupon code "${code}" copied to clipboard!`, "success");
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const activeOffers = [
    {
      code: "PIZZAZONE20",
      title: "Flat 20% Off Everyday",
      description: "Get 20% off on all orders above ₹399. Applicable on premium pizzas, supreme pizzas, garlic bread, and combos!",
      bgStyle: "from-brand-red to-red-900",
      expiry: "Valid till end of month",
    },
    {
      code: "BOGO",
      title: "Buy One Get One (BOGO)",
      description: "Order any two pizzas from our menu and get the cheaper one completely FREE! Ideal for weekend pizza parties.",
      bgStyle: "from-amber-700 to-yellow-900",
      expiry: "Valid on Friday & Saturday",
    },
    {
      code: "FREE50",
      title: "First Order Special",
      description: "Get flat 10% off on your very first order, plus a free garlic bread brushed with dynamic garlic butter cream!",
      bgStyle: "from-blue-900 to-indigo-950",
      expiry: "For new users only",
    },
  ];

  return (
    <div className="flex-1 flex flex-col pt-24 bg-brand-navy">
      {/* Page Header */}
      <section className="relative py-16 bg-brand-navy-dark overflow-hidden border-b border-brand-cream/10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-red/5 blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4 relative">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow bg-brand-yellow/10 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1">
            <Sparkles size={12} className="text-brand-yellow" />
            Mega Deals
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-black text-brand-cream">
            Promo Offers & Coupons
          </h1>
          <p className="text-sm text-brand-cream/60 max-w-xl mx-auto leading-relaxed">
            Feast like a king, spend like a pauper. Click on any coupon card below to copy the discount code instantly to your clipboard!
          </p>
        </div>
      </section>

      {/* 2. Limited Time Countdown Banner */}
      <section className="py-8 bg-brand-red border-y border-brand-cream/10">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left text-brand-cream">
          <div className="flex items-center gap-3">
            <Clock size={28} className="text-brand-yellow shrink-0 animate-pulse" />
            <div>
              <p className="text-base font-bold font-serif tracking-wide leading-none">Limited Time Flash Sale!</p>
              <p className="text-xs text-brand-cream/80 mt-1.5 font-medium">BOGO coupon is extra-boosted. Order now before expiration!</p>
            </div>
          </div>
          
          {/* Timer Display */}
          <div className="flex gap-3">
            <div className="bg-brand-navy-dark px-4 py-2.5 rounded-xl border border-brand-cream/10 min-w-[64px] text-center shadow-lg">
              <span className="block text-xl font-black text-brand-yellow">{timeLeft.hours.toString().padStart(2, "0")}</span>
              <span className="text-[9px] uppercase tracking-wider text-brand-cream/50 mt-0.5 block">Hrs</span>
            </div>
            <div className="bg-brand-navy-dark px-4 py-2.5 rounded-xl border border-brand-cream/10 min-w-[64px] text-center shadow-lg">
              <span className="block text-xl font-black text-brand-yellow">{timeLeft.minutes.toString().padStart(2, "0")}</span>
              <span className="text-[9px] uppercase tracking-wider text-brand-cream/50 mt-0.5 block">Mins</span>
            </div>
            <div className="bg-brand-navy-dark px-4 py-2.5 rounded-xl border border-brand-cream/10 min-w-[64px] text-center shadow-lg animate-pulse">
              <span className="block text-xl font-black text-brand-red">{timeLeft.seconds.toString().padStart(2, "0")}</span>
              <span className="text-[9px] uppercase tracking-wider text-brand-cream/50 mt-0.5 block">Secs</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Coupon Cards Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {activeOffers.map((offer) => (
            <div
              key={offer.code}
              onClick={() => handleCopyCode(offer.code)}
              className={`bg-gradient-to-br ${offer.bgStyle} border border-brand-cream/10 rounded-3xl p-6 shadow-2xl flex flex-col justify-between h-96 group relative overflow-hidden transition-all duration-300 hover:-translate-y-2 cursor-pointer select-none`}
            >
              {/* Decorative Background Pizza SVG cutout */}
              <div className="absolute -bottom-10 -right-10 opacity-5 w-40 h-40 pointer-events-none group-hover:scale-110 transition-transform duration-500">
                <Pizza size={160} />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="p-2.5 bg-white/10 rounded-xl border border-white/5 text-brand-yellow">
                    <Tag size={20} />
                  </span>
                  <span className="text-[10px] uppercase tracking-widest font-bold opacity-60">
                    Click to Copy
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold font-serif text-brand-cream tracking-wide">
                    {offer.title}
                  </h3>
                  <p className="text-xs text-brand-cream/70 leading-relaxed font-medium">
                    {offer.description}
                  </p>
                </div>
              </div>

              {/* Coupon Code Block */}
              <div className="space-y-3.5 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between bg-brand-navy-dark/65 border border-white/10 px-4.5 py-3 rounded-xl shadow-inner group-hover:border-brand-yellow/30 transition-colors">
                  <span className="font-mono text-sm font-black tracking-wider text-brand-yellow">
                    {offer.code}
                  </span>
                  {copiedCode === offer.code ? (
                    <Check size={16} className="text-green-400 font-bold shrink-0 animate-scale-up" />
                  ) : (
                    <Copy size={16} className="text-brand-cream/50 group-hover:text-brand-cream shrink-0 transition-colors" />
                  )}
                </div>
                
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-brand-cream/60">
                  <span>Promo Coupon</span>
                  <span>{offer.expiry}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Extra promo details */}
      <section className="py-16 bg-brand-navy-light/40 border-t border-brand-cream/10">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-2xl font-serif font-black text-brand-cream">
            How to Redeem Your Discounts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            <div className="p-5 bg-brand-navy/60 rounded-2xl border border-brand-cream/5 text-center">
              <span className="w-8 h-8 rounded-full bg-brand-red flex items-center justify-center font-bold text-xs mx-auto mb-3 shadow-md">1</span>
              <h4 className="font-bold text-xs uppercase tracking-wider mb-2 font-serif">Choose Offer</h4>
              <p className="text-[10px] text-brand-cream/65 leading-relaxed">Simply tap any active coupon card listed on this screen to copy its discount code.</p>
            </div>
            <div className="p-5 bg-brand-navy/60 rounded-2xl border border-brand-cream/5 text-center">
              <span className="w-8 h-8 rounded-full bg-brand-red flex items-center justify-center font-bold text-xs mx-auto mb-3 shadow-md">2</span>
              <h4 className="font-bold text-xs uppercase tracking-wider mb-2 font-serif">Order via WhatsApp/Call</h4>
              <p className="text-[10px] text-brand-cream/65 leading-relaxed">Tap the floating WhatsApp or Call button to connect with our hotline order desk.</p>
            </div>
            <div className="p-5 bg-brand-navy/60 rounded-2xl border border-brand-cream/5 text-center">
              <span className="w-8 h-8 rounded-full bg-brand-red flex items-center justify-center font-bold text-xs mx-auto mb-3 shadow-md">3</span>
              <h4 className="font-bold text-xs uppercase tracking-wider mb-2 font-serif">Mention Code</h4>
              <p className="text-[10px] text-brand-cream/65 leading-relaxed">Just mention the copied coupon code to our agent when ordering to claim your discount instantly!</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
