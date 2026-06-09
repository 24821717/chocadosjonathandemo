"use client"

const PROMO_TEXT =
  "🚨 NUEVOS INGRESOS TODAS LAS SEMANAS 🚗 • PRECIOS LIQUIDACIÓN 🔥 • VEHÍCULOS DESDE $2.490.000 💰 • TODOS FUNCIONANDO ✅ • TRANSFERENCIA INCLUIDA 📄 •"

const PromoBar = () => {
  return (
    <div className="w-full mt-6 mb-6 px-4">
      <a href="#catalogo" className="block group" aria-label="Ver catálogo de vehículos">
        <div className="relative overflow-hidden rounded-xl border border-amber-500/30 bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 py-4 shadow-[0_0_28px_-8px_rgba(245,158,11,0.5)] ring-1 ring-inset ring-white/5">

          {/* Pista animada con desvanecido en los bordes y pausa al hover */}
          <div
            className="flex w-max gap-10 animate-marquee group-hover:[animation-play-state:paused]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
              maskImage:
                "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
            }}
          >
            {[0, 1].map((n) => (
              <span
                key={n}
                aria-hidden={n === 1}
                className="whitespace-nowrap text-base md:text-lg font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 [text-shadow:0_0_18px_rgba(245,158,11,0.25)]"
              >
                {PROMO_TEXT}
              </span>
            ))}
          </div>

        </div>
      </a>
    </div>
  )
}

export default PromoBar
