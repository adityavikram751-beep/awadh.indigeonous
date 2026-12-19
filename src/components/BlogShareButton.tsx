"use client";

import React from "react";
import { Share2, Check } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function BlogShareButton({ title }: { title: string }) {
  const { showToast } = useStore();
  const [copied, setCopied] = React.useState(false);

  const handleShare = async () => {
    try {
      const url = window.location.href;
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      showToast("Article link copied to share with family!");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast("Copy the page URL from your address bar to share.", "info");
    }
  };

  return (
    <button
      onClick={handleShare}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#DFD2BE] bg-white hover:bg-[#F3ECE1] text-xs font-semibold text-[#231A14] transition-colors cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-[#2F523A]" />
          Link Copied
        </>
      ) : (
        <>
          <Share2 className="w-3.5 h-3.5 text-[#9B2C25]" />
          Share Article
        </>
      )}
    </button>
  );
}
