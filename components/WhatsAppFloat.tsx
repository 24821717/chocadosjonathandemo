"use client"

import { WhatsappIcon } from "./WhatsappIcon"

export function WhatsAppFloat() {
  const phone = "56944740997"
  const message = encodeURIComponent(
    "Hola, quisiera más información sobre sus servicios y vehículos."
  )

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="group fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 p-4 md:py-3.5 md:pl-4 md:pr-6 font-bold text-black shadow-[0_12px_34px_-8px_rgba(245,158,11,0.75),0_4px_14px_rgba(0,0,0,0.55)] ring-1 ring-amber-300/60 hover:from-amber-300 hover:to-amber-400 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-8px_rgba(245,158,11,0.95)] active:scale-95 transition-all duration-300"
    >
      {/* Halo de pulso dorado */}
      <span className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-amber-400 opacity-70 animate-ping group-hover:opacity-0" />

      <WhatsappIcon className="relative h-6 w-6 shrink-0 md:h-5 md:w-5" />
      <span className="relative hidden whitespace-nowrap md:inline">
        Escríbenos por WhatsApp
      </span>
    </a>
  )
}
