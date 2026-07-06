"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phone = "639123456789";

  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-green-500/40 animate-bounce">
        <MessageCircle size={32} />
      </div>
    </a>
  );
}