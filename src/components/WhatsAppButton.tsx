"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "+916359888111";
  const message = encodeURIComponent("Hi Pizza Zone! I'd like to explore the menu and place an order.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-36 lg:bottom-24 right-6 z-[80] flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:-translate-y-1 group aria-label='Order on WhatsApp'"
      title="Order on WhatsApp"
    >
      <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-25 group-hover:hidden" />
      <MessageCircle size={28} className="fill-white" />
      <span className="absolute right-16 bg-brand-navy-light text-brand-cream text-xs px-3 py-1.5 rounded-lg whitespace-nowrap shadow-md border border-brand-cream/10 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none font-medium">
        Order on WhatsApp
      </span>
    </a>
  );
}
