"use client";

import { Facebook } from "lucide-react";

interface FacebookShareButtonProps {
  path: string;
  title: string;
}

function getFullUrl(path: string): string {
  if (typeof window === "undefined") return path;
  return window.location.origin + path;
}

export default function FacebookShareButton({ path, title }: FacebookShareButtonProps) {
  function handleShare() {
    const url = getFullUrl(path);
    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=600,height=400");
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="flex items-center justify-center gap-2.5 rounded-2xl border-2 border-amber-200 bg-white py-4 px-6 font-bold text-[#FF6B00] hover:bg-amber-50 hover:border-[#FF6B00]/50 transition-all duration-200"
      aria-label={`Compartir ${title} en Facebook`}
    >
      <Facebook className="h-5 w-5" aria-hidden />
      Facebook
    </button>
  );
}
