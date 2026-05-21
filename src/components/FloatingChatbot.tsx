"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, User, Pizza } from "lucide-react";


interface Message {
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
}

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");

  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome message
  useEffect(() => {
    setMessages([
      {
        sender: "bot",
        text: "Ciao! 🍕 Welcome to Pizza Zone Support! I'm Chef Pepo, your AI assistant. How can I help you feed your cravings today? You can ask about our special menus, track an order, or check our delivery times in Navsari!",
        timestamp: new Date(),
      },
    ]);
  }, []);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = {
      sender: "user",
      text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");

    // Simulate bot thinking and reply
    setTimeout(() => {
      let replyText = "";
      const lowerText = text.toLowerCase();

      if (lowerText.includes("menu") || lowerText.includes("pizza") || lowerText.includes("eat")) {
        replyText = "Our top pizzas are the Margherita (classic!), the Seven Cheese Pizza (ultimate cheese pull!), and the fiery Burn To Hell Pizza. We also have amazing Garlic Bread with Cheese, Mac N Cheese Pasta, and Jain-friendly specials! Click on 'Menu' at the top to see all of them.";
      } else if (lowerText.includes("location") || lowerText.includes("where") || lowerText.includes("address") || lowerText.includes("navsari")) {
        replyText = "We are located at: Shop 12667/13-14-15, The Olivia Building-A, Jamalpore Road, Navsari, India. Stop by for a freshly baked wood-fired pizza straight out of the oven!";
      } else if (lowerText.includes("phone") || lowerText.includes("call") || lowerText.includes("contact")) {
        replyText = "You can contact our hot order desk directly at +91 63598 88111. We are happy to take your customized orders over the phone!";
      } else if (lowerText.includes("time") || lowerText.includes("hour") || lowerText.includes("open")) {
        replyText = "We are open everyday from 11:00 AM to 11:00 PM, including weekends and public holidays. Hot & fresh pizzas are always ready for you!";
      } else if (lowerText.includes("coupon") || lowerText.includes("offer") || lowerText.includes("discount") || lowerText.includes("promo")) {
        replyText = "Mamma Mia! You can use 'PIZZAZONE20' to get 20% off your order, or mention coupon 'BOGO' when ordering 2 or more pizzas to get the cheapest one completely FREE! Just tell our order agent about the code when messaging on WhatsApp or calling!";
      } else if (lowerText.includes("track") || lowerText.includes("order") || lowerText.includes("status")) {
        replyText = "Since orders are processed directly through WhatsApp or phone, you can get a live status update by chatting with our hotline agent at +91 63598 88111! Just mention your name or phone number.";
      } else if (lowerText.includes("jain")) {
        replyText = "Yes! We specialize in Jain food. We have a dedicated 'Jain Specials' menu featuring onion-free, garlic-free, and root-vegetable-free custom creations like the Jain Cheese Pizza Special and Jain Paneer Tikka Pizza.";
      } else if (lowerText.includes("cart") || lowerText.includes("buy") || lowerText.includes("order now")) {
        replyText = "Pizza Zone operates as a premium digital menu showcase! You can order any of our gourmet pizzas directly by tapping the 'Order via WhatsApp' button on the menu cards, or by calling our hot order desk at +91 63598 88111.";
      } else {
        replyText = "Grazie! That sounds wonderful. As an AI chef, I can assist you with our Navsari store timings, delivery guidelines, coupon applications, and finding vegetarian/Jain specials. What can I fetch for you?";
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: replyText,
          timestamp: new Date(),
        },
      ]);
    }, 850);
  };

  const quickChips = [
    "Recommend a Pizza",
    "Active Coupon Codes",
    "Track my Order",
    "Are you open?",
  ];

  return (
    <>
      {/* Floating Chat Icon */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-20 lg:bottom-6 right-6 z-[80] flex items-center justify-center w-14 h-14 bg-brand-red hover:bg-brand-red/90 text-brand-cream rounded-full shadow-2xl transition-all duration-300 hover:scale-110 hover:rotate-12 hover:-translate-y-1"
        title="Chat with Chef Pepo"
      >
        {isOpen ? <X size={26} /> : <MessageSquare size={26} />}
      </button>

      {/* Chat Window Panel */}
      {isOpen && (
        <div className="fixed bottom-36 lg:bottom-24 right-6 w-full max-w-[calc(100vw-48px)] sm:max-w-sm h-[450px] sm:h-[500px] z-[85] glass-panel rounded-2xl flex flex-col overflow-hidden text-brand-cream border border-brand-cream/10 shadow-2xl animate-scale-up">
          {/* Header */}
          <div className="bg-brand-red p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-brand-yellow flex items-center justify-center text-brand-navy shadow-md shrink-0">
              <Bot size={20} />
            </div>
            <div>
              <h3 className="font-bold font-serif text-sm leading-none flex items-center gap-1.5">
                Chef Pepo
                <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-ping" />
              </h3>
              <p className="text-[10px] text-brand-cream/80 mt-1 font-medium uppercase tracking-wider">
                Pizza Zone Culinary Helper
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="ml-auto p-1 rounded hover:bg-white/10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Grid */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-brand-navy-dark/30 scrollbar-thin">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2 max-w-[85%] ${
                  msg.sender === "user" ? "ml-auto flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                    msg.sender === "user"
                      ? "bg-brand-yellow text-brand-navy"
                      : "bg-brand-red text-brand-cream"
                  }`}
                >
                  {msg.sender === "user" ? <User size={14} /> : <Pizza size={14} />}
                </div>
                <div
                  className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-brand-yellow text-brand-navy rounded-tr-none font-semibold shadow-md"
                      : "bg-brand-navy-light border border-brand-cream/5 rounded-tl-none shadow-sm"
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className="block text-[8px] text-right mt-1.5 opacity-55">
                    {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="p-2 border-t border-brand-cream/5 bg-brand-navy/60 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none py-2.5">
            {quickChips.map((chip) => (
              <button
                key={chip}
                onClick={() => handleSendMessage(chip)}
                className="px-3 py-1.5 rounded-full bg-brand-navy-light hover:bg-brand-yellow hover:text-brand-navy border border-brand-cream/5 text-[10px] font-bold tracking-wide transition-all shadow-sm"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Panel */}
          <div className="p-3 border-t border-brand-cream/10 bg-brand-navy-light flex gap-2">
            <input
              type="text"
              placeholder="Ask Chef Pepo anything..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1 px-3.5 py-2.5 bg-brand-navy rounded-xl border border-brand-cream/10 text-xs font-semibold focus:outline-none focus:border-brand-yellow placeholder:text-brand-cream/30 text-brand-cream"
            />
            <button
              onClick={() => handleSendMessage()}
              className="p-2.5 bg-brand-red hover:bg-brand-red/90 text-brand-cream rounded-xl shadow-md transition-transform active:scale-95 shrink-0 flex items-center justify-center"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes scaleUp {
          from {
            transform: scale(0.9) translateY(20px);
            opacity: 0;
          }
          to {
            transform: scale(1) translateY(0);
            opacity: 1;
          }
        }
        .animate-scale-up {
          animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </>
  );
}
