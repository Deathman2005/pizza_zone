"use client";
 
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Pizza, PhoneCall } from "lucide-react";
 
export default function MobileBottomNav() {
  const pathname = usePathname();
 
  const bottomLinks = [
    { name: "Home", icon: Home, path: "/" },
    { name: "Menu", icon: Pizza, path: "/menu" },
    { name: "Contact", icon: PhoneCall, path: "/contact" },
  ];
 
  return (
    <div className="lg:hidden fixed bottom-0 left-0 w-full z-40 bg-brand-navy-light/90 backdrop-blur-lg border-t border-brand-cream/10 shadow-2xl py-2.5 px-4 flex items-center justify-around text-brand-cream transition-colors">
      {bottomLinks.map((link) => {
        const Icon = link.icon;
        const isActive = pathname === link.path;
 
        return (
          <Link key={link.name} href={link.path}>
            <span
              className={`flex flex-col items-center justify-center gap-1.5 p-1 cursor-pointer select-none transition-colors ${
                isActive
                  ? "text-brand-yellow font-black"
                  : "text-brand-cream/70 hover:text-brand-yellow"
              }`}
            >
              <Icon size={20} className={isActive ? "scale-110" : ""} />
              <span className="text-[10px] font-bold tracking-wide uppercase">
                {link.name}
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
