"use client";

import React from "react";
import Link from "next/link";
import { Phone, MapPin, Clock, Mail, MessageCircle } from "lucide-react";
import Logo from "./Logo";

const FacebookIcon = (props: React.SVGProps<SVGSVGElement> & { size?: number }) => {
  const { size = 18, ...rest } = props;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
};

const InstagramIcon = (props: React.SVGProps<SVGSVGElement> & { size?: number }) => {
  const { size = 18, ...rest } = props;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
};

const TwitterIcon = (props: React.SVGProps<SVGSVGElement> & { size?: number }) => {
  const { size = 18, ...rest } = props;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FacebookIcon, href: "https://facebook.com", label: "Facebook" },
    { icon: InstagramIcon, href: "https://instagram.com", label: "Instagram" },
    { icon: TwitterIcon, href: "https://twitter.com", label: "Twitter" },
    { icon: MessageCircle, href: "https://wa.me/916359888111", label: "WhatsApp Order Support" },
  ];

  const quickLinks = [
    { name: "View Menu", path: "/menu" },
    { name: "Our Story", path: "/about" },
    { name: "Promo Offers", path: "/offers" },
    { name: "Atmosphere Gallery", path: "/gallery" },
    { name: "Read Reviews", path: "/reviews" },
    { name: "Contact & FAQ", path: "/contact" },
  ];

  const categories = [
    { name: "Cheese Pizzas", path: "/menu?category=Premium%20Pizza" },
    { name: "Spicy Pizzas", path: "/menu?category=Supreme%20Pizza" },
    { name: "Jain Specials", path: "/menu?category=Jain%20Specials" },
    { name: "Garlic Breads", path: "/menu?category=Garlic%20Bread" },
    { name: "Combos & Feasts", path: "/menu?category=Combo%20Meals" },
  ];

  return (
    <footer className="bg-brand-navy-dark text-brand-cream border-t border-brand-cream/10 pt-16 pb-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-6">
            <Logo />
            <p className="text-sm text-brand-cream/60 leading-relaxed max-w-sm">
              Crafting premium, mouthwatering Italian wood-fired pizzas in Navsari, India. Made with 100% fresh mozzarella cheese, organic sauce, and dynamic, hand-stretched loaded toppings.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-brand-navy-light hover:bg-brand-yellow hover:text-brand-navy transition-all duration-300 text-brand-cream shadow-md"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-bold font-serif uppercase tracking-wider text-brand-yellow mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.path}>
                    <span className="text-sm text-brand-cream/70 hover:text-brand-yellow hover:translate-x-1.5 transition-all duration-300 inline-block cursor-pointer">
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Categories */}
          <div>
            <h3 className="text-base font-bold font-serif uppercase tracking-wider text-brand-yellow mb-6">
              Popular Menu
            </h3>
            <ul className="space-y-3.5">
              {categories.map((link) => (
                <li key={link.name}>
                  <Link href={link.path}>
                    <span className="text-sm text-brand-cream/70 hover:text-brand-yellow hover:translate-x-1.5 transition-all duration-300 inline-block cursor-pointer">
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Contacts & Info */}
          <div>
            <h3 className="text-base font-bold font-serif uppercase tracking-wider text-brand-yellow mb-6">
              Contact Desk
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-red shrink-0 mt-1" size={18} />
                <span className="text-sm text-brand-cream/70 leading-normal">
                  Shop 12667/13-14-15, The Olivia Building-A, Jamalpore Road, Navsari, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-brand-red shrink-0" size={18} />
                <a
                  href="tel:+916359888111"
                  className="text-sm text-brand-cream/70 hover:text-brand-yellow transition-colors font-semibold"
                >
                  +91 63598 88111
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-brand-red shrink-0" size={18} />
                <a
                  href="mailto:contact@pizzazone.in"
                  className="text-sm text-brand-cream/70 hover:text-brand-yellow transition-colors"
                >
                  order@pizzazone.in
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-brand-red shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="text-sm text-brand-cream/70 font-semibold leading-none">
                    Opening Hours:
                  </p>
                  <p className="text-xs text-brand-cream/50 mt-1.5">
                    11:00 AM - 11:00 PM Everyday
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="border-t border-brand-cream/10 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-cream/50">
          <p>© {currentYear} Pizza Zone Navsari. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-brand-yellow cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-brand-yellow cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-brand-yellow cursor-pointer transition-colors">Refund Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
