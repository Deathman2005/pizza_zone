"use client";

import React, { useState } from "react";
import { Phone, MapPin, Clock, Mail, MessageSquare, Send, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { toast } from "@/components/ToastNotification";

interface FAQItem {
  q: string;
  a: string;
}

export default function ContactPage() {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(0);
  
  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const faqs: FAQItem[] = [
    {
      q: "Where is Pizza Zone located in Navsari?",
      a: "We are located at: Shop 12667/13-14-15, The Olivia Building-A, Jamalpore Road, Navsari, India. We have a beautiful indoor dining hall and an open wood-fired kitchen counter where you can see your pizzas baked live!",
    },
    {
      q: "Do you offer pure vegetarian and Jain options?",
      a: "Yes! We are 100% vegetarian. We also have a specialized, dedicated 'Jain Specials' menu. All our Jain items are strictly prepared without onion, garlic, or root vegetables in separate sanitized prep zones.",
    },
    {
      q: "What is your delivery coverage in Navsari?",
      a: "We deliver across Navsari city limits, including Jamalpore, Lunsikui, Sayaji Road, grid roads, and surrounding residential areas. Delivery is completely FREE on orders above ₹499!",
    },
    {
      q: "How can I place a bulk party or catering order?",
      a: "We would love to cater your next birthday or family event! You can contact our bulk ordering desk directly at +91 63598 88111 or email us at bulk@pizzazone.in for special party discounts.",
    },
  ];

  const handleToggleFAQ = (index: number) => {
    setOpenFAQIndex((prev) => (prev === index ? null : index));
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast("Please fill in all required fields!", "error");
      return;
    }

    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    toast("Mamma Mia! Your message has been sent to our restaurant team. We'll reply within 24 hours!", "success");
  };

  return (
    <div className="flex-1 flex flex-col pt-24 bg-brand-navy">
      {/* Page Header */}
      <section className="relative py-16 bg-brand-navy-dark overflow-hidden border-b border-brand-cream/10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-red/5 blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4 relative">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow bg-brand-yellow/10 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1">
            <MessageSquare size={12} className="text-brand-yellow" />
            Reach Us
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-black text-brand-cream">
            Contact & Directions
          </h1>
          <p className="text-sm text-brand-cream/60 max-w-xl mx-auto leading-relaxed">
            Have a question, feedback, or hosting a celebration? Reach out to our Navsari store, or check our FAQs below.
          </p>
        </div>
      </section>

      {/* Contact Grid details & Form */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left Column: Info & Map mock card */}
        <div className="space-y-8">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-brand-cream leading-tight">
              Get in Touch Directly
            </h2>
            <p className="text-xs sm:text-sm text-brand-cream/65 leading-relaxed">
              We value guest feedback immensely. Whether you want to customize your cheese blend, check active local deliveries, or review your dining table experience, our team is standing by!
            </p>
          </div>

          {/* Quick Info Grid cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-brand-navy-light border border-brand-cream/10 p-5 rounded-2xl flex items-start gap-4">
              <Phone className="text-brand-red shrink-0" size={20} />
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-brand-yellow font-serif">Order Hotline</h4>
                <a href="tel:+916359888111" className="text-sm font-bold text-brand-cream hover:underline block mt-1">
                  +91 63598 88111
                </a>
                <p className="text-[10px] text-brand-cream/40 mt-1">Calling active from 11 AM - 11 PM</p>
              </div>
            </div>

            <div className="bg-brand-navy-light border border-brand-cream/10 p-5 rounded-2xl flex items-start gap-4">
              <MapPin className="text-brand-red shrink-0" size={20} />
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-brand-yellow font-serif">Address Details</h4>
                <p className="text-xs text-brand-cream mt-1 leading-normal">
                  Shop 12667/13-14-15, The Olivia Building-A, Jamalpore Road, Navsari
                </p>
              </div>
            </div>

            <div className="bg-brand-navy-light border border-brand-cream/10 p-5 rounded-2xl flex items-start gap-4">
              <Clock className="text-brand-red shrink-0" size={20} />
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-brand-yellow font-serif">Opening Hours</h4>
                <p className="text-xs text-brand-cream mt-1 font-semibold">11:00 AM - 11:00 PM</p>
                <p className="text-[10px] text-brand-cream/40 mt-0.5">Everyday, including weekends</p>
              </div>
            </div>

            <div className="bg-brand-navy-light border border-brand-cream/10 p-5 rounded-2xl flex items-start gap-4">
              <Mail className="text-brand-red shrink-0" size={20} />
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-brand-yellow font-serif">Support Email</h4>
                <a href="mailto:order@pizzazone.in" className="text-xs font-semibold text-brand-cream hover:underline block mt-1">
                  order@pizzazone.in
                </a>
              </div>
            </div>
          </div>

          {/* Styled Google Maps iframe simulator */}
          <div className="bg-brand-navy-light border border-brand-cream/10 rounded-3xl p-4 shadow-xl space-y-3 relative overflow-hidden">
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-brand-navy-dark border border-brand-cream/5 flex items-center justify-center relative">
              {/* Map background illustration */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80"
                alt="Map representation"
                className="absolute inset-0 w-full h-full object-cover opacity-20 filter grayscale saturate-200"
              />
              {/* Map overlay indicator pin */}
              <div className="relative text-center space-y-2 z-10 flex flex-col items-center">
                <div className="relative">
                  <MapPin size={40} className="text-brand-red fill-brand-red animate-bounce" />
                  <div className="w-4 h-4 bg-brand-red/30 rounded-full blur-sm absolute -bottom-1 left-1/2 -translate-x-1/2 animate-pulse" />
                </div>
                <div className="bg-brand-navy-dark/95 border border-brand-yellow/30 px-4 py-2 rounded-xl backdrop-blur-md">
                  <p className="text-xs font-serif font-black text-brand-yellow tracking-wider">PIZZA ZONE NAVSARI</p>
                  <p className="text-[9px] text-brand-cream/70 mt-0.5">Olivia Building-A, Jamalpore Road</p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-between items-center px-2">
              <span className="text-[10px] text-brand-cream/50 font-bold uppercase tracking-wider">Coordinates: 20.9328° N, 72.9360° E</span>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-black text-brand-yellow hover:underline uppercase tracking-wider"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Message Form */}
        <div className="bg-brand-navy-light border border-brand-cream/10 p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-serif font-black text-xl tracking-wide border-b border-brand-cream/5 pb-3">
              Drop Us a Message
            </h3>
            <p className="text-xs text-brand-cream/65 leading-relaxed">
              Fill out the form below and Chef Pepo&apos;s support desk will get back to your email inbox as quickly as possible.
            </p>
          </div>

          <form onSubmit={handleSendMessage} className="space-y-5 mt-6">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-cream/50">Your Name</label>
              <input
                type="text"
                placeholder="e.g. Sanjay Patel"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 bg-brand-navy rounded-xl border border-brand-cream/10 text-xs font-semibold focus:outline-none focus:border-brand-yellow text-brand-cream shadow-inner"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-cream/50">Email Address</label>
              <input
                type="email"
                placeholder="e.g. sanjay@gmail.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-brand-navy rounded-xl border border-brand-cream/10 text-xs font-semibold focus:outline-none focus:border-brand-yellow text-brand-cream shadow-inner"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-cream/50">Subject (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Party Catering Inquiry"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-2.5 bg-brand-navy rounded-xl border border-brand-cream/10 text-xs font-semibold focus:outline-none focus:border-brand-yellow text-brand-cream shadow-inner"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-cream/50">Message Body</label>
              <textarea
                placeholder="Write your culinary queries here..."
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-2.5 bg-brand-navy rounded-xl border border-brand-cream/10 text-xs font-semibold focus:outline-none focus:border-brand-yellow text-brand-cream shadow-inner resize-none leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-brand-red hover:bg-brand-red/90 text-brand-cream font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 hover:scale-[1.01]"
            >
              Send Message
              <Send size={14} />
            </button>
          </form>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-24 bg-brand-navy-light/45 border-t border-brand-cream/10">
        <div className="max-w-4xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow bg-brand-yellow/10 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
              <HelpCircle size={14} />
              FAQ Help
            </span>
            <h2 className="text-3xl font-serif font-black text-brand-cream">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFAQIndex === index;
              return (
                <div
                  key={index}
                  className="bg-brand-navy border border-brand-cream/10 rounded-2xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => handleToggleFAQ(index)}
                    className="w-full p-5 text-left flex items-center justify-between font-bold text-sm font-serif text-brand-cream hover:text-brand-yellow transition-colors gap-4"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && (
                    <div className="p-5 border-t border-brand-cream/5 bg-brand-navy-light/30 text-xs text-brand-cream/70 leading-relaxed font-medium animate-slide-in">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
