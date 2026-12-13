"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site";

interface WhatsAppFloatProps {
  tooltip: string;
  ariaLabel: string;
  prefillMessage: string;
}

export function WhatsAppFloat({
  tooltip,
  ariaLabel,
  prefillMessage,
}: WhatsAppFloatProps) {
  const url = getWhatsAppUrl(prefillMessage);

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, duration: 0.35 }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#197F34] px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-[#0D1F45]/20 transition-colors hover:bg-[#14682A] sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">{tooltip}</span>
    </motion.a>
  );
}
