"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "@/components/ToastNotification";

interface CartContextType {
  favorites: string[];
  toggleFavorite: (itemId: string) => void;
  isFavorite: (itemId: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<string[]>([]);

  // Load from localStorage on client side
  useEffect(() => {
    const savedFavs = localStorage.getItem("pz_favs");
    if (savedFavs) {
      try {
        setFavorites(JSON.parse(savedFavs));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem("pz_favs", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (itemId: string) => {
    setFavorites((prev) => {
      if (prev.includes(itemId)) {
        toast("Removed from favorites", "info");
        return prev.filter((id) => id !== itemId);
      } else {
        toast("Added to favorites!", "success");
        return [...prev, itemId];
      }
    });
  };

  const isFavorite = (itemId: string) => {
    return favorites.includes(itemId);
  };

  return (
    <CartContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
