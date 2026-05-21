"use client";

import React from "react";
import { Flame, Award, Heart, ShieldCheck, Users, Users2 } from "lucide-react";

export default function AboutPage() {
  const chefs = [
    {
      name: "Chef Pepo Galliano",
      role: "Master Pizzaiolo",
      bio: "Trained in Naples, Chef Pepo brings over 15 years of artisan baking expertise, specializing in sourdough fermentation and high-temperature wood-fired ovens.",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=300&h=350&q=80",
    },
    {
      name: "Sanjay Mehta",
      role: "Co-Founder & Head of Taste",
      bio: "Sanjay coordinates all local spices and Indian fusion items. He crafted our signature Paneer Tikka Butter Masala recipe, which is a local legend in Navsari!",
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=300&h=350&q=80",
    },
  ];

  return (
    <div className="flex-1 flex flex-col pt-24 bg-brand-navy">
      {/* Page Header */}
      <section className="relative py-20 bg-brand-navy-dark overflow-hidden border-b border-brand-cream/10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-red/5 blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4 relative">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow bg-brand-yellow/10 px-3.5 py-1.5 rounded-full">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-black text-brand-cream">
            The Legend of Pizza Zone
          </h1>
          <p className="text-sm sm:text-base text-brand-cream/70 max-w-2xl mx-auto leading-relaxed">
            From a tiny traditional brick oven to Navsari’s high-end culinary destination, we craft pizzas that feed your soul.
          </p>
        </div>
      </section>

      {/* Story & Commitment Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Graphics */}
        <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl border border-brand-cream/15 group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1594007654729-407ededc414a?auto=format&fit=crop&w=800&q=80"
            alt="Pizza baking inside wood-fired brick oven"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/75 to-transparent" />
        </div>

        {/* Right Content */}
        <div className="space-y-6">
          <h2 className="text-3xl font-serif font-black text-brand-cream">
            Hot, Bubbling Masterpieces Made Everyday
          </h2>
          <p className="text-sm text-brand-cream/70 leading-relaxed">
            Founded in Navsari, India, **Pizza Zone** was born out of a single obsession: to create a pizza restaurant that rivals high-end gourmet brands, combined with a dynamic modern spirit. We rejected industrial pre-frozen dough, analog synthetic cheese, and watered-down toppings.
          </p>
          <p className="text-sm text-brand-cream/70 leading-relaxed">
            Our secret lies in our process. We slow-ferment our dough for 24 hours to achieve optimal carbon dioxide bubbles, stretch every base by hand, and bake them in high-temperature wood-fired ovens. We source our tomatoes from organic farms and handpick our paneer and garden greens daily to ensure crisp freshness.
          </p>
          
          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-brand-cream/5">
            <div className="flex gap-3">
              <Flame className="text-brand-red shrink-0" size={24} />
              <div>
                <h4 className="font-bold text-sm">Wood-Fired Crust</h4>
                <p className="text-[10px] text-brand-cream/50 mt-1">Crisp, smoky, light.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Award className="text-brand-yellow shrink-0" size={24} />
              <div>
                <h4 className="font-bold text-sm">Gourmet Quality</h4>
                <p className="text-[10px] text-brand-cream/50 mt-1">100% Mozzarella cheese.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="bg-brand-navy-light py-24 border-y border-brand-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Mission */}
          <div className="p-8 bg-brand-navy/60 border border-brand-cream/10 rounded-3xl space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center text-brand-red shadow-sm">
              <Heart size={24} />
            </div>
            <h3 className="text-xl font-bold font-serif">Our Culinary Mission</h3>
            <p className="text-xs text-brand-cream/60 leading-relaxed">
              To bring the authentic premium flavor of artisan Italian pizzerias to the food lovers of Navsari. We refuse compromises, ensuring every customer enjoys absolute freshness, high-grade spices, and top-tier hospitality.
            </p>
          </div>

          {/* Vision */}
          <div className="p-8 bg-brand-navy/60 border border-brand-cream/10 rounded-3xl space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-brand-yellow/10 flex items-center justify-center text-brand-yellow shadow-sm">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-xl font-bold font-serif">Our Brand Vision</h3>
            <p className="text-xs text-brand-cream/60 leading-relaxed">
              To redefine the pizza delivery and dining sector in South Gujarat. We aim to show that high-end quality doesn&apos;t have to be restricted to metropolitan areas — Navsari deserves the absolute finest, crafted lovingly and delivered instantly.
            </p>
          </div>
        </div>
      </section>

      {/* Chef & Team Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-red bg-brand-red/10 px-3.5 py-1.5 rounded-full">
            The Kitchen Masters
          </span>
          <h2 className="text-3xl font-serif font-black text-brand-cream mt-3">
            Meet the Artisans
          </h2>
          <p className="text-sm text-brand-cream/60 leading-relaxed">
            The culinary experts behind every hand-stretched crust and slow-cooked sauce
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {chefs.map((chef) => (
            <div
              key={chef.name}
              className="bg-brand-navy-light border border-brand-cream/10 rounded-3xl overflow-hidden shadow-lg group hover:-translate-y-1.5 transition-all duration-300 flex flex-col sm:flex-row"
            >
              {/* Image */}
              <div className="relative w-full sm:w-[160px] h-60 sm:h-auto shrink-0 bg-brand-navy-dark">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Info */}
              <div className="p-6 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-bold text-lg leading-tight group-hover:text-brand-yellow transition-colors font-serif">
                    {chef.name}
                  </h3>
                  <p className="text-[10px] text-brand-red uppercase tracking-wider font-bold mt-1">
                    {chef.role}
                  </p>
                </div>
                <p className="text-xs text-brand-cream/60 leading-relaxed">{chef.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quality Showcase */}
      <section className="py-24 bg-brand-navy-dark border-t border-brand-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl font-serif font-black text-brand-cream">
              Pure Ingredients, Elite Taste
            </h2>
            <p className="text-sm text-brand-cream/60">
              Every detail is calibrated to deliver the ultimate pizza slice experience
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="p-6 bg-brand-navy-light/40 border border-brand-cream/5 rounded-2xl text-center space-y-3">
              <p className="text-4xl">🧀</p>
              <h4 className="font-bold text-sm font-serif">Fresh Mozzarella</h4>
              <p className="text-[10px] text-brand-cream/50 leading-relaxed">
                100% milk fat cheese with maximum chewiness.
              </p>
            </div>
            <div className="p-6 bg-brand-navy-light/40 border border-brand-cream/5 rounded-2xl text-center space-y-3">
              <p className="text-4xl">🍅</p>
              <h4 className="font-bold text-sm font-serif">Organic Marinara</h4>
              <p className="text-[10px] text-brand-cream/50 leading-relaxed">
                Slow-simmered plum tomatoes, garlic, and fresh basil.
              </p>
            </div>
            <div className="p-6 bg-brand-navy-light/40 border border-brand-cream/5 rounded-2xl text-center space-y-3">
              <p className="text-4xl">🌾</p>
              <h4 className="font-bold text-sm font-serif">Artisan Flour</h4>
              <p className="text-[10px] text-brand-cream/50 leading-relaxed">
                Sourced organic wheat slow-fermented for 24 hours.
              </p>
            </div>
            <div className="p-6 bg-brand-navy-light/40 border border-brand-cream/5 rounded-2xl text-center space-y-3">
              <p className="text-4xl">🌶️</p>
              <h4 className="font-bold text-sm font-serif">Gourmet Spices</h4>
              <p className="text-[10px] text-brand-cream/50 leading-relaxed">
                Premium oregano flakes, chilli, and basil oil drizzle.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
