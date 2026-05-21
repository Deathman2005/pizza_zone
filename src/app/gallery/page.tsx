"use client";

import React, { useState } from "react";
import { Sparkles, Camera, X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

interface GalleryItem {
  id: string;
  url: string;
  category: "Pizzas" | "Kitchen" | "Ambiance";
  title: string;
  caption: string;
}

export default function GalleryPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const galleryImages: GalleryItem[] = [
    {
      id: "g1",
      url: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=800&q=80",
      category: "Pizzas",
      title: "Wood-Fired Margherita",
      caption: "Classic mozzarella and fresh basil baked to bubbling perfection in our 400°C brick oven.",
    },
    {
      id: "g2",
      url: "https://images.unsplash.com/photo-1594007654729-407ededc414a?auto=format&fit=crop&w=800&q=80",
      category: "Kitchen",
      title: "Our Sourdough Kitchen",
      caption: "Our master pizzaiolos kneading raw sourdough base after a 24-hour slow fermentation cycle.",
    },
    {
      id: "g3",
      url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
      category: "Pizzas",
      title: "Seven Cheese Platter",
      caption: "Artisan blend of Monterey Jack, Provolone, Cheddar, Parmigiano, Cream Cheese, and Mozzarella.",
    },
    {
      id: "g4",
      url: "https://images.unsplash.com/photo-1571066811602-71683a3f680d?auto=format&fit=crop&w=800&q=80",
      category: "Ambiance",
      title: "Pizza Zone Dining Hall",
      caption: "Sophisticated glass and wooden interiors designed for premium Italian warmth and family meals.",
    },
    {
      id: "g5",
      url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
      category: "Pizzas",
      title: "Signature Paneer Makhani",
      caption: "Grilled tikka paneer cubes layered on warm makhani base topped with spicy red paprika.",
    },
    {
      id: "g6",
      url: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=800&q=80",
      category: "Kitchen",
      title: "Baking Garlic Bread",
      caption: "Freshly baked artisan Italian bread loaves brushed with dynamic garlic butter cream.",
    },
    {
      id: "g7",
      url: "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?auto=format&fit=crop&w=800&q=80",
      category: "Pizzas",
      title: "Gourmet Mac N Cheese",
      caption: "Imported elbow macaroni cooked to perfection in matured cheddar cheese sauce.",
    },
    {
      id: "g8",
      url: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80",
      category: "Ambiance",
      title: "Wood fired brick counter",
      caption: "Watch your pizza get customized live at our brick wood fired kitchen bar counters.",
    },
  ];

  const filters = ["All", "Pizzas", "Kitchen", "Ambiance"];

  const filteredImages = selectedFilter === "All"
    ? galleryImages
    : galleryImages.filter((img) => img.category === selectedFilter);

  const handleOpenLightbox = (id: string) => {
    const index = galleryImages.findIndex((item) => item.id === id);
    if (index !== -1) {
      setActiveImageIndex(index);
    }
  };

  const handleCloseLightbox = () => {
    setActiveImageIndex(null);
  };

  const handleNextImage = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((prev) => (prev! + 1) % galleryImages.length);
    }
  };

  const handlePrevImage = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((prev) => (prev! - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  return (
    <div className="flex-1 flex flex-col pt-24 bg-brand-navy">
      {/* 1. Page Header */}
      <section className="relative py-16 bg-brand-navy-dark overflow-hidden border-b border-brand-cream/10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-red/5 blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4 relative">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow bg-brand-yellow/10 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1">
            <Camera size={12} className="text-brand-yellow" />
            Visual Feast
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-black text-brand-cream">
            Our Atmosphere Gallery
          </h1>
          <p className="text-sm text-brand-cream/60 max-w-xl mx-auto leading-relaxed">
            Take a visual tour of our wood-fired brick counters, fresh organic toppings, cozy dining corners, and hand-stretched baking operations.
          </p>
        </div>
      </section>

      {/* 2. Filter Pills Selector */}
      <section className="sticky top-[64px] lg:top-[74px] z-30 bg-brand-navy-light/95 border-b border-brand-cream/10 py-4 shadow-md backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 flex justify-center gap-2.5 overflow-x-auto whitespace-nowrap scrollbar-none">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md ${
                selectedFilter === filter
                  ? "bg-brand-red text-white"
                  : "bg-brand-navy-light/60 hover:bg-white/5 text-brand-cream"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* 3. Masonry Grid Content */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredImages.map((img) => (
            <div
              key={img.id}
              onClick={() => handleOpenLightbox(img.id)}
              className="break-inside-avoid relative rounded-3xl overflow-hidden border border-brand-cream/10 shadow-lg group cursor-pointer transition-all duration-300 hover:border-brand-yellow/30 bg-brand-navy-light"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 rounded-t-3xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/95 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" >
                <span className="text-[9px] uppercase tracking-widest text-brand-red bg-white font-black px-2.5 py-1.5 rounded-full w-max shadow-md leading-none mb-3">
                  {img.category}
                </span>
                <h3 className="font-serif font-bold text-lg text-brand-cream flex items-center gap-1.5">
                  {img.title}
                  <Maximize2 size={14} className="text-brand-yellow" />
                </h3>
                <p className="text-[10px] text-brand-cream/70 leading-normal mt-1 max-w-xs">
                  {img.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Fullscreen Lightbox Modal */}
      {activeImageIndex !== null && (
        <div className="fixed inset-0 bg-brand-navy-dark/95 backdrop-blur-md z-[100] flex flex-col items-center justify-center p-4">
          {/* Close button */}
          <button
            onClick={handleCloseLightbox}
            className="absolute top-6 right-6 p-2 rounded-lg bg-white/10 hover:bg-white/20 text-brand-cream transition-colors z-[105]"
            title="Close Lightbox"
          >
            <X size={24} />
          </button>

          {/* Previous image */}
          <button
            onClick={handlePrevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/5 hover:bg-white/10 text-brand-cream rounded-full transition-transform hover:scale-105 z-[105]"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Active Image Box */}
          <div className="max-w-4xl max-h-[70vh] flex flex-col items-center justify-center space-y-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={galleryImages[activeImageIndex].url}
              alt={galleryImages[activeImageIndex].title}
              className="max-w-full max-h-[65vh] object-contain rounded-2xl shadow-2xl border border-white/5 animate-scale-up"
            />
            
            <div className="text-center space-y-1 max-w-xl animate-fade-in py-3">
              <span className="text-[9px] uppercase tracking-widest text-brand-red bg-brand-red/10 border border-brand-red/20 px-2 py-0.5 rounded font-black inline-block mb-1.5">
                {galleryImages[activeImageIndex].category}
              </span>
              <h3 className="font-serif font-black text-xl text-brand-cream tracking-wide">
                {galleryImages[activeImageIndex].title}
              </h3>
              <p className="text-xs text-brand-cream/70 leading-relaxed">
                {galleryImages[activeImageIndex].caption}
              </p>
            </div>
          </div>

          {/* Next image */}
          <button
            onClick={handleNextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/5 hover:bg-white/10 text-brand-cream rounded-full transition-transform hover:scale-105 z-[105]"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </div>
  );
}
