"use client"

import { useState } from "react"
import { X } from "lucide-react"

const FloatingPromo = () => {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  return (
    <div className="fixed bottom-[5.75rem] right-5 z-50 animate-float">
      <a
        href="#catalogo"
        aria-label="Ver nuevos ingresos en el catálogo"
        className="group flex items-center gap-2 rounded-full border border-amber-400/40 bg-neutral-900/90 py-2 pl-3.5 pr-9 text-xs font-extrabold uppercase tracking-wider backdrop-blur shadow-[0_8px_26px_-6px_rgba(0,0,0,0.7),0_0_18px_-6px_rgba(245,158,11,0.6)] hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-[0_0_24px_-4px_rgba(245,158,11,0.85)] transition-all"
      >
        {/* Punto dorado pulsante */}
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75 animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
        </span>

        <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
          Nuevos ingresos
        </span>
      </a>

      {/* Botón cerrar */}
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Cerrar aviso de nuevos ingresos"
        className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-neutral-800 text-neutral-300 ring-1 ring-white/20 hover:bg-neutral-700 hover:text-white transition"
      >
        <X size={12} />
      </button>
    </div>
  )
}

export default FloatingPromo
