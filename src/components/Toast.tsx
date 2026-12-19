"use client";

import React from "react";
import { CheckCircle2, Info, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function ToastContainer() {
  const { toasts, dismissToast } = useStore();
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl bg-[#231A14] text-[#FAF6F0] border border-[#B48A3E]/40 shadow-xl text-sm animate-fade-up"
        >
          {toast.tone === "info" ? (
            <Info className="w-4 h-4 text-[#E7D5AD] shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#E7D5AD] shrink-0" />
          )}
          <span className="flex-1 leading-snug">{toast.text}</span>
          <button
            onClick={() => dismissToast(toast.id)}
            className="text-[#E7D5AD]/70 hover:text-white cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
