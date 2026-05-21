"use client";

import React, { useState, useEffect } from "react";
import { Search, SlidersHorizontal, Heart, MessageCircle, Flame, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { menuItems, MenuItem, CATEGORIES } from "@/data/menuData";

export default function MenuPage() {
  const { toggleFavorite, isFavorite } = useCart();
  
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [jainOnly, setJainOnly] = useState(false);
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>(menuItems);

  // Sync category query from URL if present
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get("category");
      if (catParam) {
        setSelectedCategory(catParam);
      }
    }
  }, []);

  // Filter items whenever state changes
  useEffect(() => {
    let result = menuItems;

    // Search query filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== "All") {
      result = result.filter((item) => item.category === selectedCategory);
    }

    // Veg filter
    if (vegOnly) {
      result = result.filter((item) => item.isVeg);
    }

    // Jain filter
    if (jainOnly) {
      result = result.filter((item) => item.isJain);
    }

    setFilteredItems(result);
  }, [searchQuery, selectedCategory, vegOnly, jainOnly]);

  return (
    <div className="flex-1 flex flex-col pt-24 bg-brand-navy">
      {/* 1. Page Header */}
      <section className="relative py-16 bg-brand-navy-dark overflow-hidden border-b border-brand-cream/10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-red/5 blur-[120px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4 relative">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-red bg-brand-red/10 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1">
            <Sparkles size={12} className="animate-spin-slow" />
            Wood-Fired Pizzeria
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-black text-brand-cream">
            The Full Menu
          </h1>
          <p className="text-sm text-brand-cream/60 max-w-xl mx-auto leading-relaxed">
            From bubbling cheese premium pizzas to crispy loaded fries and authentic cold salads, explore the absolute finest in Navsari.
          </p>
        </div>
      </section>

      {/* 2. Interactive Search & Filters Panel */}
      <section className="sticky top-[64px] lg:top-[74px] z-30 bg-brand-navy-light/95 border-b border-brand-cream/10 py-5 shadow-lg backdrop-blur-md transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input bar */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-cream/40" size={18} />
              <input
                type="text"
                placeholder="Search pizzas, pastas, desserts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-brand-navy rounded-xl border border-brand-cream/10 text-xs font-semibold focus:outline-none focus:border-brand-yellow text-brand-cream placeholder:text-brand-cream/30 shadow-inner"
              />
            </div>

            {/* Quick Toggle Toggles */}
            <div className="flex gap-4 items-center shrink-0 w-full md:w-auto justify-end">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={vegOnly}
                  onChange={(e) => {
                    setVegOnly(e.target.checked);
                    if (e.target.checked) setJainOnly(false); // clear jain if veg is selected
                  }}
                  className="w-4 h-4 rounded text-brand-red bg-brand-navy border-brand-cream/10 focus:ring-0 cursor-pointer accent-green-600"
                />
                <span className="text-xs font-bold text-green-400">Green Veg Only</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none border-l border-brand-cream/15 pl-4">
                <input
                  type="checkbox"
                  checked={jainOnly}
                  onChange={(e) => {
                    setJainOnly(e.target.checked);
                    if (e.target.checked) setVegOnly(false); // clear veg if jain is selected
                  }}
                  className="w-4 h-4 rounded text-brand-red bg-brand-navy border-brand-cream/10 focus:ring-0 cursor-pointer accent-brand-yellow"
                />
                <span className="text-xs font-bold text-brand-yellow">Jain Specials Only</span>
              </label>
            </div>
          </div>

          {/* Categories Pill select bar */}
          <div className="flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1 border-t border-brand-cream/5 pt-3">
            <button
              onClick={() => setSelectedCategory("All")}
              className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md ${
                selectedCategory === "All"
                  ? "bg-brand-red text-white"
                  : "bg-brand-navy-light/60 hover:bg-white/5 text-brand-cream"
              }`}
            >
              All Items
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md ${
                  selectedCategory === cat
                    ? "bg-brand-red text-white"
                    : "bg-brand-navy-light/60 hover:bg-white/5 text-brand-cream"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Products Grid Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        {filteredItems.length === 0 ? (
          <div className="py-24 text-center space-y-4 text-brand-cream/70 max-w-md mx-auto">
            <SlidersHorizontal size={48} className="mx-auto text-brand-cream/25 stroke-[1.5]" />
            <div>
              <p className="text-lg font-bold">No items found</p>
              <p className="text-sm mt-1">We couldn&apos;t find any items matching your active search or filters. Try adjusting your selections!</p>
            </div>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setVegOnly(false);
                setJainOnly(false);
              }}
              className="mt-2 px-5 py-2 bg-brand-red hover:bg-brand-red/90 text-white rounded-full font-bold transition-all text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-brand-navy-light border border-brand-cream/10 rounded-3xl overflow-hidden shadow-lg group hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full"
              >
                {/* Image panel */}
                <div className="relative h-56 sm:h-60 overflow-hidden bg-brand-navy-dark shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/85 to-transparent" />

                  {/* Veg indicator badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm p-1 rounded-lg border border-green-600 shadow-sm flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-600" />
                  </div>

                  {/* Spicy icon indicator */}
                  {item.spicyLevel !== undefined && item.spicyLevel > 0 && (
                    <div className="absolute top-4 left-4 bg-red-950/85 backdrop-blur-sm border border-brand-red/20 px-2 py-1 rounded-lg shadow-sm flex items-center gap-0.5">
                      {[...Array(item.spicyLevel)].map((_, i) => (
                        <Flame key={i} size={12} className="text-brand-red fill-brand-red" />
                      ))}
                    </div>
                  )}

                  {/* Badges indicators (Jain, Best Seller) */}
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    {item.isJain && (
                      <span className="bg-brand-yellow text-brand-navy text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-md shadow-md">
                        Jain Available
                      </span>
                    )}
                    {item.isBestSeller && (
                      <span className="bg-brand-red text-white text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-md shadow-md">
                        Popular
                      </span>
                    )}
                  </div>
                </div>

                {/* Content details */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif font-bold text-lg leading-tight group-hover:text-brand-yellow transition-colors">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => toggleFavorite(item.id)}
                        className={`p-1.5 rounded-full hover:bg-white/10 transition-colors shrink-0 ${
                          isFavorite(item.id) ? "text-brand-red" : "text-brand-cream/40"
                        }`}
                      >
                        <Heart size={18} fill={isFavorite(item.id) ? "currentColor" : "none"} />
                      </button>
                    </div>

                    <p className="text-xs text-brand-cream/65 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-brand-cream/5 pt-4 mt-5">
                    <span className="text-xl font-black text-brand-yellow">₹{item.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
