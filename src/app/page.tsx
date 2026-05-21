"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Pizza as PizzaIcon,
  Flame,
  Award,
  Truck,
  TrendingUp,
  Star,
  Users,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
} from "lucide-react";
import { menuItems } from "@/data/menuData";
import { useCart } from "@/context/CartContext";

export default function Home() {
  const { toggleFavorite, isFavorite } = useCart();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Stats counters state
  const [stats, setStats] = useState({ customers: 0, styles: 0, minutes: 0 });

  // Increment counters on mount
  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      setStats({
        customers: Math.round((50000 / steps) * currentStep),
        styles: Math.round((15 / steps) * currentStep),
        minutes: Math.round((20 / steps) * currentStep),
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setStats({ customers: 50000, styles: 15, minutes: 20 });
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const bestSellers = menuItems.filter((item) => item.isBestSeller).slice(0, 3);
  const featuredPizzas = menuItems.filter((item) => item.category === "Premium Pizza" || item.category === "Supreme Pizza").slice(0, 6);

  const testimonials = [
    {
      name: "Anurag Sharma",
      role: "Navsari Food Blogger",
      text: "Pizza Zone is a game-changer in Navsari! The Seven Cheese Pizza has the most spectacular cheese pull I have ever seen. Absolute perfection in every bite, and the delivery is incredibly fast!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&h=120&q=80",
    },
    {
      name: "Priyanka Patel",
      role: "Local Customer",
      text: "The Paneer Tikka Butter Masala Pizza is to die for! As someone who loves spicy Indian fusion, this hit all the right notes. Plus, their Jain menu makes family dinners so much easier!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80",
    },
    {
      name: "Chef Rajan Mehta",
      role: "Gastronomy Expert",
      text: "Highly impressed by their wood-fired crust. The bubble structure and leopard spots on the Margherita are indicators of true low-temp fermentation. Outstanding craftsmanship!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
    },
  ];

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-28 overflow-hidden bg-brand-navy-dark">
        {/* Warm glow gradients */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-red/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-brand-yellow/10 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-12">
          {/* Text Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-navy-light/80 border border-brand-cream/10 shadow-md">
              <Flame size={16} className="text-brand-yellow animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
                Voted Best Pizza in Navsari
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-black tracking-tight leading-tight text-brand-cream">
              Hot. Fresh. <br />
              <span className="text-brand-red">Loaded With Flavor.</span>
            </h1>

            <p className="text-base sm:text-lg text-brand-cream/70 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Crafting state-of-the-art wood-fired pizzas with pure mozzarella cheese, hand-stretched artisan dough, and local fresh farm toppings. Delivered bubbling hot to your doorstep!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link href="/menu">
                <span className="px-8 py-4 bg-brand-red hover:bg-brand-red/90 text-brand-cream font-bold rounded-xl shadow-lg transition-all hover:scale-105 inline-flex items-center gap-2.5 cursor-pointer">
                  Explore Menu
                  <ArrowRight size={18} />
                </span>
              </Link>
              <a
                href="https://wa.me/+916359888111"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-brand-navy-light hover:bg-white/5 text-brand-cream font-bold rounded-xl border border-brand-cream/15 transition-all hover:scale-105 cursor-pointer inline-flex items-center gap-2"
              >
                <MessageCircle size={18} className="fill-white" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Hero Graphics (Animated Pizza) */}
          <div className="relative flex items-center justify-center">
            {/* Spinning background fire ring */}
            <div className="absolute w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] rounded-full border border-dashed border-brand-yellow/10 animate-spin-slow pointer-events-none" />
            
            {/* Pulsing inner background glow */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-r from-brand-red/20 to-brand-yellow/20 blur-[60px] animate-pulse-soft pointer-events-none" />

            {/* High-quality pizza cutout */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80"
              alt="Fresh Loaded Pizza Zone master slice"
              className="w-72 h-72 sm:w-[420px] sm:h-[420px] object-cover rounded-full shadow-2xl border-4 border-brand-cream/10 animate-float"
            />

            {/* Micro Badge Overlay */}
            <div className="absolute -bottom-4 right-1/4 bg-brand-yellow text-brand-navy p-4 rounded-2xl shadow-xl border border-brand-cream/20 flex items-center gap-3 animate-float duration-[8s]">
              <div className="w-10 h-10 rounded-xl bg-brand-navy flex items-center justify-center text-brand-yellow shrink-0">
                <PizzaIcon size={20} />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-wider leading-none">Fresh Dough</p>
                <p className="text-[10px] opacity-75 font-semibold mt-1">Baked Hourly</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="bg-brand-navy-light py-12 border-y border-brand-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <h3 className="text-3xl md:text-4xl font-serif font-black text-brand-yellow">
              {stats.customers.toLocaleString()}+
            </h3>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-cream/60">
              Happy Pizza Lovers
            </p>
          </div>
          <div className="space-y-2 border-y sm:border-y-0 sm:border-x border-brand-cream/10 py-6 sm:py-0">
            <h3 className="text-3xl md:text-4xl font-serif font-black text-brand-red">
              {stats.styles}+ Styles
            </h3>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-cream/60">
              Gourmet Pizza Styles
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl md:text-4xl font-serif font-black text-brand-yellow">
              Under {stats.minutes} Mins
            </h3>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-cream/60">
              Avg Hot Delivery
            </p>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PIZZAS CAROUSEL */}
      <section className="py-24 bg-brand-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12 text-center sm:text-left">
            <div>
              <h2 className="text-3xl font-serif font-black tracking-tight text-brand-cream">
                Featured Gourmet Pizzas
              </h2>
              <p className="text-sm text-brand-cream/60 mt-2">
                Handpicked customer favorites fresh from the wood-fired ovens
              </p>
            </div>
            <Link href="/menu">
              <span className="text-sm font-bold text-brand-yellow hover:text-brand-red transition-colors flex items-center gap-2 cursor-pointer">
                View Entire Menu
                <ArrowRight size={16} />
              </span>
            </Link>
          </div>

          {/* Carousel Grid wrapper */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPizzas.map((item) => (
              <div
                key={item.id}
                className="bg-brand-navy-light border border-brand-cream/10 rounded-3xl overflow-hidden shadow-lg group hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
              >
                {/* Image Section */}
                <div className="relative h-60 overflow-hidden bg-brand-navy-dark shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/85 to-transparent" />
                  
                  {/* Category badge */}
                  <span className="absolute top-4 left-4 bg-brand-red text-white text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md">
                    {item.category}
                  </span>

                  {/* Veg indicator badge */}
                  <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm p-1 rounded-lg border border-green-600 shadow-sm flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-600" />
                  </span>
                </div>

                {/* Content info */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif font-bold text-lg leading-tight group-hover:text-brand-yellow transition-colors">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => toggleFavorite(item.id)}
                        className={`p-1.5 rounded-full hover:bg-white/10 transition-colors ${
                          isFavorite(item.id) ? "text-brand-red" : "text-brand-cream/40"
                        }`}
                      >
                        <Heart size={18} fill={isFavorite(item.id) ? "currentColor" : "none"} />
                      </button>
                    </div>

                    <p className="text-xs text-brand-cream/60 leading-relaxed line-clamp-2">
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
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-24 bg-brand-navy-light relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl font-serif font-black text-brand-cream">
              Why We Are Voted Navsari’s Favorite
            </h2>
            <p className="text-sm text-brand-cream/60 leading-relaxed">
              We stand apart from industrial fast-food grids. Every item is treated like a work of art.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-brand-navy/60 border border-brand-cream/10 rounded-3xl text-center space-y-5 shadow-md">
              <div className="w-14 h-14 bg-brand-red/10 rounded-2xl flex items-center justify-center text-brand-red mx-auto shadow-sm">
                <Flame size={28} />
              </div>
              <h3 className="text-lg font-bold font-serif">Italian Wood-Fired Oven</h3>
              <p className="text-xs text-brand-cream/60 leading-relaxed">
                Baked in our custom Italian oven at over 400°C for that authentic charred crispy crust, bubble structure, and rapid cheese melt.
              </p>
            </div>

            <div className="p-8 bg-brand-navy/60 border border-brand-cream/10 rounded-3xl text-center space-y-5 shadow-md">
              <div className="w-14 h-14 bg-brand-yellow/10 rounded-2xl flex items-center justify-center text-brand-yellow mx-auto shadow-sm">
                <Award size={28} />
              </div>
              <h3 className="text-lg font-bold font-serif">100% Quality Spices & Cheese</h3>
              <p className="text-xs text-brand-cream/60 leading-relaxed">
                We strictly use 100% fresh Mozzarella milk cheese. No analogs, no hydrogenated fats. Made with freshly ground herbs and imported olive oil.
              </p>
            </div>

            <div className="p-8 bg-brand-navy/60 border border-brand-cream/10 rounded-3xl text-center space-y-5 shadow-md">
              <div className="w-14 h-14 bg-brand-red/10 rounded-2xl flex items-center justify-center text-brand-red mx-auto shadow-sm">
                <Truck size={28} />
              </div>
              <h3 className="text-lg font-bold font-serif">Lightning Fast Local Delivery</h3>
              <p className="text-xs text-brand-cream/60 leading-relaxed">
                Our custom insulative delivery backpacks keep your pizza boiling hot. We deliver anywhere in Navsari in under 25 minutes!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BEST SELLERS GRID */}
      <section className="py-24 bg-brand-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red bg-brand-red/10 px-3.5 py-1.5 rounded-full">
              Best Sellers
            </span>
            <h2 className="text-3xl font-serif font-black text-brand-cream mt-3">
              Most Popular Creations
            </h2>
            <p className="text-sm text-brand-cream/60">
              The pizzas that have our customers ordering week after week
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bestSellers.map((item) => (
              <div
                key={item.id}
                className="bg-brand-navy-light border border-brand-cream/10 rounded-3xl overflow-hidden shadow-lg group hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
              >
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden bg-brand-navy-dark shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/85 to-transparent" />
                  
                  {/* Best seller badge */}
                  <span className="absolute top-4 left-4 bg-brand-yellow text-brand-navy text-[10px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1">
                    <TrendingUp size={12} />
                    Best Seller
                  </span>
                </div>

                {/* Content details */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif font-bold text-lg leading-tight group-hover:text-brand-yellow transition-colors">
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-1 text-brand-yellow">
                        <Star size={14} className="fill-brand-yellow" />
                        <span className="text-xs font-bold">{item.rating}</span>
                      </div>
                    </div>

                    <p className="text-xs text-brand-cream/60 leading-relaxed line-clamp-2">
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
        </div>
      </section>

      {/* 6. SPECIAL COMBO PANELS */}
      <section className="py-24 bg-brand-navy-light relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-red/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left promo box */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl border border-brand-cream/15 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
                alt="Pizza Zone Mega Combos"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/95 via-brand-navy-dark/60 to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 space-y-4">
                <span className="px-3.5 py-1.5 bg-brand-yellow text-brand-navy text-[10px] font-black uppercase tracking-wider rounded-full shadow-md">
                  Limited Time Combos
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-black text-brand-cream leading-tight">
                  Mega Family Feast Pack
                </h3>
                <p className="text-xs text-brand-cream/70 leading-relaxed max-w-md">
                  Includes 2 Medium Premium/Supreme Pizzas, 2 Cheesy Garlic Breads, and a Large Drink for only ₹899!
                </p>
                <div className="flex items-center gap-4 pt-1.5">
                  <span className="text-2xl font-black text-brand-yellow">₹899</span>
                  <span className="text-sm text-brand-cream/50 line-through">₹1249</span>
                </div>
              </div>
            </div>

            {/* Right text info */}
            <div className="space-y-8 text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow bg-brand-yellow/10 px-3.5 py-1.5 rounded-full">
                Combo Feasts
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-black text-brand-cream leading-tight">
                Specially Curated Combo Meals
              </h2>
              <p className="text-sm text-brand-cream/70 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Host a party or feed the family. Our special combo packs bring together your favorite pizzas, garlic breads, and loaded fries at irresistible price discounts.
              </p>
              
              <div className="space-y-4 max-w-md mx-auto lg:mx-0">
                <div className="flex items-center gap-4 bg-brand-navy/60 border border-brand-cream/5 p-4 rounded-2xl shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-brand-red/10 flex items-center justify-center text-brand-red shrink-0 font-bold">1</div>
                  <div className="text-left">
                    <p className="font-bold text-sm">Save Up To 30%</p>
                    <p className="text-[10px] text-brand-cream/50 mt-0.5">Direct discounts already bundled into pricing.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-brand-navy/60 border border-brand-cream/5 p-4 rounded-2xl shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-brand-yellow/10 flex items-center justify-center text-brand-yellow shrink-0 font-bold">2</div>
                  <div className="text-left">
                    <p className="font-bold text-sm">Customisable Sides</p>
                    <p className="text-[10px] text-brand-cream/50 mt-0.5">Swap garlic breads for cheesy fries or noodle boxes!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER TESTIMONIALS */}
      <section className="py-24 bg-brand-navy relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red bg-brand-red/10 px-3.5 py-1.5 rounded-full">
              Testimonials
            </span>
            <h2 className="text-3xl font-serif font-black text-brand-cream mt-3">
              What Our Diners Say
            </h2>
          </div>

          {/* Testimonial slider card */}
          <div className="bg-brand-navy-light border border-brand-cream/10 p-8 sm:p-12 rounded-3xl relative shadow-2xl space-y-6">
            {/* Stars */}
            <div className="flex justify-center gap-1.5 text-brand-yellow">
              {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                <Star key={i} size={18} className="fill-brand-yellow" />
              ))}
            </div>

            <blockquote className="text-base sm:text-lg font-serif italic text-brand-cream/80 leading-relaxed">
              &ldquo;{testimonials[activeTestimonial].text}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-center gap-3 pt-4 border-t border-brand-cream/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={testimonials[activeTestimonial].avatar}
                alt={testimonials[activeTestimonial].name}
                className="w-12 h-12 rounded-full object-cover shadow-md border border-brand-cream/10"
              />
              <div className="text-left">
                <p className="font-bold text-sm leading-none">{testimonials[activeTestimonial].name}</p>
                <p className="text-[10px] text-brand-cream/50 mt-1 font-semibold uppercase tracking-wider">
                  {testimonials[activeTestimonial].role}
                </p>
              </div>
            </div>

            {/* Slider controls */}
            <div className="absolute top-1/2 -translate-y-1/2 left-2 right-2 sm:-left-6 sm:-right-6 flex justify-between pointer-events-none">
              <button
                onClick={handlePrevTestimonial}
                className="pointer-events-auto w-10 h-10 sm:w-12 sm:h-12 bg-brand-red hover:bg-brand-red/90 text-brand-cream rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={handleNextTestimonial}
                className="pointer-events-auto w-10 h-10 sm:w-12 sm:h-12 bg-brand-red hover:bg-brand-red/90 text-brand-cream rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. GALLERY PREVIEW GRID */}
      <section className="py-24 bg-brand-navy-light border-t border-brand-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl font-serif font-black text-brand-cream">
              Atmosphere & Baking Moments
            </h2>
            <p className="text-sm text-brand-cream/60">
              A visual sneak peek into our premium ingredients, kitchen, and local dining rooms
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="relative rounded-2xl overflow-hidden h-48 sm:h-64 shadow-md group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1594007654729-407ededc414a?auto=format&fit=crop&w=400&q=80"
                alt="Wood-fired oven"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden h-48 sm:h-64 shadow-md group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80"
                alt="Fresh ingredients"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden h-48 sm:h-64 shadow-md group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1571066811602-71683a3f680d?auto=format&fit=crop&w=400&q=80"
                alt="Freshly baked pizza"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden h-48 sm:h-64 shadow-md group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80"
                alt="Order packaging"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="text-center mt-10">
            <Link href="/gallery">
              <span className="px-6 py-3 bg-brand-navy hover:bg-white/5 border border-brand-cream/10 text-brand-cream font-bold text-xs rounded-xl shadow-md cursor-pointer transition-all">
                View Full Photo Gallery
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER SUBSCRIPTION */}
      <section className="bg-brand-navy-dark border-t border-brand-cream/10 py-20 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-yellow/5 blur-[100px] pointer-events-none" />

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-brand-cream leading-tight">
              Get 20% Off Your Next Meal
            </h2>
            <p className="text-xs sm:text-sm text-brand-cream/60 max-w-md mx-auto leading-relaxed">
              Subscribe to the Pizza Zone VIP list. We will send you exclusive weekend discount codes, BOGO updates, and chef secrets!
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Grazie! You are officially subscribed to Pizza Zone VIP alerts.");
            }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="Your email address"
              required
              className="flex-1 px-5 py-3.5 bg-brand-navy-light rounded-xl border border-brand-cream/10 text-xs font-semibold focus:outline-none focus:border-brand-yellow text-brand-cream placeholder:text-brand-cream/35 shadow-inner"
            />
            <button
              type="submit"
              className="px-6 py-3.5 bg-brand-yellow hover:bg-brand-yellow/90 text-brand-navy font-bold rounded-xl shadow-md transition-all active:scale-95 text-xs uppercase tracking-wider shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
