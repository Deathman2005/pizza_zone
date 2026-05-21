"use client";

import React, { useState, useEffect } from "react";
import { X, CheckCircle, Info, AlertCircle } from "lucide-react";

export type ToastType = "success" | "info" | "warning" | "error";

export interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

let toastCallback: (message: string, type: ToastType) => void = () => {};

export const toast = (message: string, type: ToastType = "success") => {
  toastCallback(message, type);
};

export default function ToastNotification() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    toastCallback = (message: string, type: ToastType) => {
      const id = Math.random().toString(36).substring(2, 9);
      setToasts((prev) => [...prev, { id, message, type }]);

      // Auto remove after 3.5 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3500);
    };
  }, []);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="fixed top-6 right-6 z-[100] flex flex-col gap-3 w-full max-w-sm pointer-events-none">
      {toasts.map((item) => {
        let Icon = CheckCircle;
        let colorClasses = "border-green-500/20 bg-green-950/80 text-green-300";
        if (item.type === "info") {
          Icon = Info;
          colorClasses = "border-blue-500/20 bg-blue-950/80 text-blue-300";
        } else if (item.type === "warning") {
          Icon = AlertCircle;
          colorClasses = "border-brand-yellow/20 bg-amber-950/80 text-brand-yellow";
        } else if (item.type === "error") {
          Icon = AlertCircle;
          colorClasses = "border-brand-red/20 bg-red-950/80 text-red-300";
        }

        return (
          <div
            key={item.id}
            className={`pointer-events-auto flex items-center gap-3 p-4 rounded-xl border backdrop-blur-md shadow-2xl transition-all duration-300 animate-slide-in ${colorClasses}`}
            style={{
              animation: "slide-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards",
            }}
          >
            <Icon size={20} className="shrink-0" />
            <p className="text-sm font-medium leading-normal flex-1">{item.message}</p>
            <button
              onClick={() => removeToast(item.id)}
              className="p-1 rounded-lg hover:bg-white/10 transition-colors text-current shrink-0"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}

      <style jsx global>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%) translateY(-10px);
            opacity: 0;
          }
          to {
            transform: translateX(0) translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
