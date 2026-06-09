"use client"

import { useState } from "react"
import { Volume2, VolumeX, ChevronDown } from "lucide-react"

export function Hero() {
  const [muted, setMuted] = useState(true)

  const toggleSonido = () => {
    const video = document.getElementById("hero-video") as HTMLVideoElement | null
    if (!video) return
    video.muted = !video.muted
    if (!video.muted) video.volume = 1
    setMuted(video.muted)
  }

  return (
    <section className="relative h-[72vh] min-h-[420px] w-full overflow-hidden bg-black">
      <video
        id="hero-video"
        className="absolute inset-0 w-full h-full object-contain md:object-cover"
        src="/videbanner.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-label="Video de presentación de Chocados Jonathan Chocados"
      />

      {/* Degradado cinematográfico: oscurece arriba y funde con el negro de la página abajo */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

      {/* Botón de sonido (glass) */}
      <button
        onClick={toggleSonido}
        aria-label={muted ? "Activar sonido del video" : "Silenciar video"}
        className="absolute bottom-6 right-6 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-md hover:bg-black/70 hover:border-amber-400/50 active:scale-95 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
      >
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} className="text-amber-400" />}
        {muted ? "Activar sonido" : "Silenciar"}
      </button>

      {/* Indicador de scroll */}
      <a
        href="#catalogo"
        aria-label="Ir al catálogo"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-amber-400 backdrop-blur-md animate-bounce hover:bg-black/70 transition"
      >
        <ChevronDown size={22} />
      </a>
    </section>
  )
}
