"use client"

import { useState } from "react"
import { Menu, X, MessageCircle } from "lucide-react"

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-amber-500/15 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO + NOMBRE */}
        <div className="flex items-center gap-4">
          <img
            src="/videologo.webp"
            alt="Chocados Jonathan Chocados"
            width={96}
            height={54}
            className="h-12 w-auto drop-shadow-[0_0_12px_rgba(255,191,0,0.6)]"
          />

          <span className="text-xl md:text-2xl font-extrabold tracking-wide bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 bg-clip-text text-transparent">
            Chocados Jonathan Chocados
          </span>
        </div>

        {/* DESKTOP NAV + CTA */}
        <div className="hidden md:flex items-center gap-7">
          <nav className="flex gap-7 text-sm font-semibold text-neutral-300">
            {[
              { href: "#catalogo", label: "Catálogo" },
              { href: "#servicios", label: "Servicios" },
              { href: "#testimonios", label: "Clientes" },
              { href: "#contacto", label: "Contacto" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative hover:text-amber-400 transition after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:rounded-full after:bg-amber-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="https://wa.me/56944740997"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2 text-sm font-bold text-black shadow-[0_0_18px_rgba(245,158,11,0.45)] hover:from-amber-300 hover:to-amber-400 hover:shadow-[0_0_26px_rgba(245,158,11,0.7)] active:scale-95 transition"
          >
            <MessageCircle size={16} /> WhatsApp
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex items-center justify-center text-amber-400 p-1 rounded-md hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400 transition"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div id="mobile-menu" className="md:hidden bg-black/95 backdrop-blur border-t border-amber-500/15 px-6 py-5 space-y-1">
          {[
            { href: "#catalogo", label: "Catálogo" },
            { href: "#servicios", label: "Servicios" },
            { href: "#testimonios", label: "Clientes" },
            { href: "#contacto", label: "Contacto" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 font-medium text-neutral-200 hover:bg-white/5 hover:text-amber-400 transition"
            >
              {item.label}
            </a>
          ))}

          <a
            href="https://wa.me/56944740997"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-3 font-bold text-black shadow-[0_0_18px_rgba(245,158,11,0.45)] active:scale-95 transition"
          >
            <MessageCircle size={18} /> Escríbenos por WhatsApp
          </a>
        </div>
      )}
    </header>
  )
}
