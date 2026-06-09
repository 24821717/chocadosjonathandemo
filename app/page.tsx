"use client"

import { cars } from "@/lib/car-data"
import { Hero } from "@/components/hero"
import React from "react"
import PromoBar from "@/components/PromoBar"
import FloatingPromo from "@/components/FloatingPromo"
import { WhatsappIcon } from "@/components/WhatsappIcon"
import {
  Target,
  Eye,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  Quote,
  Star,
  ChevronRight,
  ChevronLeft,
  Calendar,
  Gauge,
  Settings2,
  Wrench,
  ShieldCheck,
} from "lucide-react"

const CarItem = ({ car }: { car: any }) => {

  const [index, setIndex] = React.useState(0)

  const waMensaje = encodeURIComponent(
    `Hola, me interesa el ${car.marca} ${car.modelo} ${car.año} (${car.precio}). ¿Sigue disponible?`
  )

  return (
    <div className="group flex flex-col bg-gradient-to-b from-neutral-900 to-neutral-950 rounded-2xl overflow-hidden border border-neutral-800 hover:border-amber-500/60 hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.8),0_0_0_1px_rgba(245,158,11,0.12)] hover:-translate-y-1.5 transition-all duration-300">

      <div className="relative h-60 overflow-hidden bg-neutral-950">
        <img
          key={index}
          src={car.imagenes[index]}
          alt={`${car.marca} ${car.modelo}`}
          loading="lazy"
          decoding="async"
          width={400}
          height={240}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-safe:animate-[fadeIn_0.4s_ease]"
        />

        {/* Degradado inferior para legibilidad de badges */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

        {/* Badge NUEVO INGRESO sobre la imagen */}
        {car.nuevo && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-black shadow-lg">
            ★ NUEVO INGRESO
          </span>
        )}

        {car.imagenes.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Imagen anterior"
              onClick={() =>
                setIndex(index === 0 ? car.imagenes.length - 1 : index - 1)
              }
              className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white ring-1 ring-white/25 shadow-lg backdrop-blur hover:bg-amber-400 hover:text-black hover:ring-amber-300 hover:scale-110 active:scale-95 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              <ChevronLeft size={22} strokeWidth={2.75} />
            </button>

            <button
              type="button"
              aria-label="Imagen siguiente"
              onClick={() =>
                setIndex(index === car.imagenes.length - 1 ? 0 : index + 1)
              }
              className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white ring-1 ring-white/25 shadow-lg backdrop-blur hover:bg-amber-400 hover:text-black hover:ring-amber-300 hover:scale-110 active:scale-95 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              <ChevronRight size={22} strokeWidth={2.75} />
            </button>

            <div className="absolute right-3 top-3 rounded-full bg-black/65 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
              {index + 1}/{car.imagenes.length}
            </div>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {car.imagenes.map((_: string, i: number) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Ver imagen ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-amber-400" : "w-1.5 bg-white/50 hover:bg-white/80"}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">

        <h3 className="text-lg font-bold leading-tight text-white">
          {car.marca} {car.modelo}
        </h3>

        <p className="mt-1 flex items-center gap-1.5 text-xs text-neutral-500">
          <Calendar size={13} className="text-neutral-500" />
          Año: {car.año} en venta
        </p>

        {/* PRECIO destacado */}
        <p className="mt-3 text-3xl font-extrabold text-gold">
          {car.precio}
        </p>

        {/* SPECS con iconos (texto original intacto) */}
        <div className="mt-4 space-y-1.5 text-sm">
          {car.kilometraje && (
            <div className="flex items-center gap-2.5 text-neutral-300">
              <Gauge size={15} className="shrink-0 text-amber-400" />
              <span>Kilometraje: {car.kilometraje}</span>
            </div>
          )}
          {car.transmision && (
            <div className="flex items-center gap-2.5 text-neutral-300">
              <Settings2 size={15} className="shrink-0 text-amber-400" />
              <span>Transmisión: {car.transmision}</span>
            </div>
          )}
          {car.estado && (
            <div className="flex items-center gap-2.5 text-neutral-300">
              <Wrench size={15} className="shrink-0 text-amber-400" />
              <span>Estado: {car.estado}</span>
            </div>
          )}
          {car.airbag && (
            <div className="flex items-center gap-2.5 text-neutral-300">
              <ShieldCheck size={15} className="shrink-0 text-amber-400" />
              <span>Airbag: {car.airbag}</span>
            </div>
          )}
        </div>

        {car.descripcion && (
          <p className="mt-4 pt-4 border-t border-neutral-800 text-sm text-neutral-300">
            {car.descripcion}
          </p>
        )}

        {/* BOTONES */}
        <div className="mt-auto flex gap-2.5 pt-5">
          <a
            href={`https://wa.me/56944740997?text=${waMensaje}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-3 text-sm font-bold text-black shadow-[0_0_18px_-4px_rgba(245,158,11,0.6)] hover:from-amber-300 hover:to-amber-400 hover:shadow-[0_0_24px_-2px_rgba(245,158,11,0.8)] active:scale-[0.98] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            <WhatsappIcon className="h-5 w-5" />
            WhatsApp
          </a>

          <a
            href="mailto:jonathanchocados@gmail.com"
            aria-label="Enviar email"
            className="flex items-center justify-center rounded-xl border border-white/25 px-4 py-3 text-neutral-200 hover:border-amber-400/60 hover:bg-white/5 hover:text-amber-400 active:scale-[0.98] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            <Mail size={18} />
          </a>
        </div>

      </div>

    </div>
  )
}


export default function Home() {
  return (
    <main className="bg-black text-white">

   <Hero /> 
       <PromoBar />

{/* PRESENTACIÓN */}
<section className="py-24 px-6 max-w-5xl mx-auto text-center animate-fade-up">
  <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-300 mb-6">
    <Star size={14} className="fill-amber-400 text-amber-400" />
    MÁS DE 15 AÑOS DE EXPERIENCIA
  </span>

  <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-[1.05] text-gold">
    CHOCADOS JONATHAN CHOCADOS
  </h1>

  <h2 className="sr-only">MÁS DE 15 AÑOS DE EXPERIENCIA</h2>

  <p className="text-xl text-neutral-200 mb-4">
    Autos chocados en venta en Santiago Chile
  </p>

  <p className="text-neutral-400 max-w-3xl mx-auto">
    Venta de autos chocados en Chile, vehículos funcionando.
    Ubicados en Lonquén, Santiago. Contamos con variedad de autos chocados baratos,
    camionetas 4x4 y SUV disponibles.
  </p>

  <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
    <a
      href="#catalogo"
      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-7 py-3.5 font-bold text-black shadow-[0_0_22px_rgba(245,158,11,0.45)] hover:from-amber-300 hover:to-amber-400 hover:shadow-[0_0_32px_rgba(245,158,11,0.7)] active:scale-95 transition"
    >
      Ver catálogo <ChevronRight size={18} />
    </a>
    <a
      href="https://wa.me/56944740997"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white hover:border-amber-400/60 hover:bg-white/5 active:scale-95 transition"
    >
      <MessageCircle size={18} className="text-amber-400" /> Escríbenos por WhatsApp
    </a>
  </div>
</section>

      

     {/* MISIÓN & VISIÓN */}
<section className="py-24 px-6 max-w-6xl mx-auto grid gap-8 md:grid-cols-2">

  <div className="card-pro rounded-2xl p-8">
    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/10 ring-1 ring-amber-400/30 text-amber-400">
      <Target size={24} />
    </div>
    <h2 className="text-2xl md:text-3xl font-bold mb-4 text-amber-400">
      Nuestra Misión
    </h2>

    <p className="text-neutral-300 leading-relaxed">
      En <strong>Jonathan Chocados</strong> nos especializamos en la venta de vehículos
      provenientes de compañías de seguros, ofreciendo alternativas accesibles,
      transparentes y competitivas dentro del mercado automotriz chileno.
      Trabajamos con ingreso constante de vehículos, atención clara y beneficios
      adicionales como servicio de grúa y transferencia gratuita para nuestros clientes.
    </p>
  </div>

  <div className="card-pro rounded-2xl p-8">
    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/10 ring-1 ring-amber-400/30 text-amber-400">
      <Eye size={24} />
    </div>
    <h2 className="text-2xl md:text-3xl font-bold mb-4 text-amber-400">
      Nuestra Visión
    </h2>

    <p className="text-neutral-300 leading-relaxed">
      Ser un referente nacional en la comercialización transparente de vehículos
      chocados y de seguro, destacando por la honestidad, precios justos y procesos
      claros de compra, brindando confianza total a cada cliente que elige trabajar
      con nosotros.
    </p>
  </div>

</section>

<section id="catalogo" className="py-24 px-6 max-w-7xl mx-auto">
  <div className="text-center mb-16">
    <h2 className="heading-accent text-4xl md:text-5xl font-extrabold text-gold">
      Catálogo de Vehículos
    </h2>
  </div>

  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
    {cars.map((car) => (
      <CarItem key={car.id} car={car} />
    ))}
  </div>
</section>


      {/* SERVICIOS */}
<section id="servicios" className="py-24 px-6 max-w-7xl mx-auto">
  <div className="text-center mb-6">
    <h2 className="heading-accent text-4xl md:text-5xl font-extrabold text-gold">
      Nuestros Servicios
    </h2>
  </div>

  <p className="text-center text-neutral-400 max-w-3xl mx-auto mb-16">
    En <strong>Chocados Jonathan Chocados</strong> ofrecemos soluciones completas para vehículos chocados,
    combinando experiencia técnica, transparencia y atención personalizada.
  </p>

  <div className="grid gap-8 sm:grid-cols-2 max-w-4xl mx-auto">

    {/* SERVICIO 4 */}
    <div className="card-pro rounded-2xl p-8">
      <h3 className="text-xl font-bold mb-3 text-amber-400">
        🚛 Servicio de Grúa
      </h3>
      <p className="text-neutral-300 leading-relaxed">
        Contamos con servicio de grúa rápido y seguro para el traslado de vehículos,
        brindando apoyo inmediato en situaciones de emergencia o traslado a taller.
      </p>
    </div>

    {/* SERVICIO 5 */}
    <div className="card-pro rounded-2xl p-8">
      <h3 className="text-xl font-bold mb-3 text-amber-400">
        🤝 Asesoría Personalizada
      </h3>
      <p className="text-neutral-300 leading-relaxed">
        Acompañamos a nuestros clientes en cada etapa, resolviendo dudas y ofreciendo
        orientación transparente para tomar la mejor decisión según sus necesidades.
      </p>
    </div>

  </div>
</section>

{/* INFORMACIÓN DE COMPRA */}
<section className="py-24 px-6 max-w-5xl mx-auto text-center">

  <div className="text-center mb-8">
    <h2 className="heading-accent text-4xl font-extrabold text-gold">
      Información Importante para Compradores
    </h2>
  </div>

  <p className="text-neutral-300 mb-10 max-w-3xl mx-auto">
    En <strong>Jonathan Chocados</strong> comercializamos vehículos provenientes de
    compañías de seguros con ingreso de unidades nuevas todas las semanas,
    ofreciendo precios altamente competitivos y un stock en constante renovación.
  </p>

  <div className="grid gap-3 sm:grid-cols-2 text-left max-w-3xl mx-auto">
    <p className="rounded-xl border border-neutral-800 bg-neutral-900/60 px-5 py-4 text-neutral-300">✔️ Todos los vehículos se venden en el estado en que se encuentran.</p>
    <p className="rounded-xl border border-neutral-800 bg-neutral-900/60 px-5 py-4 text-neutral-300">✔️ Invitamos a realizar una revisión completa antes de comprar.</p>
    <p className="rounded-xl border border-neutral-800 bg-neutral-900/60 px-5 py-4 text-neutral-300">✔️ Puede asistir con mecánico, escáner o herramientas de diagnóstico.</p>
    <p className="rounded-xl border border-neutral-800 bg-neutral-900/60 px-5 py-4 text-neutral-300">✔️ Una vez que el vehículo sale del recinto, no existe derecho a reclamo.</p>
    <p className="rounded-xl border border-neutral-800 bg-neutral-900/60 px-5 py-4 text-neutral-300">✔️ Incluimos transferencia gratuita como beneficio adicional.</p>
    <p className="rounded-xl border border-neutral-800 bg-neutral-900/60 px-5 py-4 text-neutral-300">✔️ Contamos con servicio de grúa disponible.</p>
  </div>

</section>


      {/* CATÁLOGO */}

      <section className="text-center max-w-4xl mx-auto px-6 mb-16">
  <div className="relative overflow-hidden rounded-2xl border border-amber-500/25 bg-gradient-to-b from-amber-500/[0.07] to-neutral-900/70 p-8 space-y-3 text-neutral-300 shadow-[0_0_40px_-12px_rgba(245,158,11,0.35)]">

    <p className="text-2xl font-extrabold text-gold">
      🚘 {cars.length} Vehículos Disponibles
    </p>

    <p>✅ Todos funcionando</p>
    <p>🚛 Contamos con servicio de grúa</p>

<p>
  📱 Videos publicados en{" "}
  <a
    href="https://instagram.com/jonathanchocados1"
    target="_blank"
    className="text-amber-400 hover:underline"
  >
    Instagram
  </a>{" "}
  y{" "}
  <a
    href="https://www.tiktok.com/@jonathanchocados1"
    target="_blank"
    className="text-amber-400 hover:underline"
  >
    TikTok @jonathanchocados1
  </a>
</p>

    <div className="pt-4 text-sm text-neutral-400 space-y-1">
      <p>✔ Valores incluyen transferencia</p>
      <p>✔ Vehículos se venden tal cual están chocados</p>
      <p>✔ Pueden revisarse completamente antes de comprar</p>
      <p>✔ Sin responsabilidad una vez retirado del recinto</p>
    </div>

  </div>
</section>

     

      {/* TESTIMONIOS */}
    <section id="testimonios" className="py-24 px-6 max-w-6xl mx-auto text-center">
  <div className="text-center mb-14">
    <h2 className="heading-accent text-4xl font-extrabold text-gold">
      Clientes que confiaron en nosotros
    </h2>
  </div>

  <div className="grid gap-8 sm:grid-cols-2 max-w-3xl mx-auto">
    {[
      "Excelente servicio, precios accequibles y justos",
      "Muy responsables y claros en todo el proceso."

    ].map((text, i) => (
      <div
        key={i}
        className="card-pro relative rounded-2xl p-8 text-left"
      >
        <Quote className="absolute top-6 right-6 text-amber-400/20" size={44} />

        <div className="mb-4 flex gap-1 text-amber-400">
          {Array.from({ length: 5 }).map((_, s) => (
            <Star key={s} size={16} className="fill-amber-400" />
          ))}
        </div>

        <p className="text-neutral-200 mb-6 leading-relaxed">
          “{text}”
        </p>

        <div className="flex items-center gap-3 pt-4 border-t border-neutral-800">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/15 text-amber-400 font-bold ring-1 ring-amber-400/30">
            ★
          </span>
          <span className="text-sm font-medium text-neutral-400">
            Cliente verificado
          </span>
        </div>
      </div>
    ))}
  </div>
</section>


      {/* CONTACTO */}
      <section id="contacto" className="py-24 px-6 max-w-5xl mx-auto text-center">
        <div className="text-center mb-4">
          <h2 className="heading-accent text-4xl md:text-5xl font-extrabold text-gold">
            Contáctanos
          </h2>
        </div>

        <p className="text-neutral-400 mb-12">
          Camino Lonquén, Paradero 34 · Santiago, Chile
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href="https://wa.me/56944740997"
            target="_blank"
            rel="noopener noreferrer"
            className="card-pro group flex flex-col items-center rounded-2xl p-7 text-center"
          >
            <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10 ring-1 ring-amber-400/30 text-amber-400 transition group-hover:scale-110">
              <MessageCircle size={26} />
            </span>
            <span className="font-bold text-white">WhatsApp</span>
            <span className="mt-1 text-sm text-neutral-400">+56 9 4474 0997</span>
          </a>

          <a
            href="tel:+56978605469"
            className="card-pro group flex flex-col items-center rounded-2xl p-7 text-center"
          >
            <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10 ring-1 ring-amber-400/30 text-amber-400 transition group-hover:scale-110">
              <Phone size={26} />
            </span>
            <span className="font-bold text-white">Llamar</span>
            <span className="mt-1 text-sm text-neutral-400">+56 9 7860 5469</span>
          </a>

          <a
            href="mailto:jonathanchocados@gmail.com"
            className="card-pro group flex flex-col items-center rounded-2xl p-7 text-center"
          >
            <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10 ring-1 ring-amber-400/30 text-amber-400 transition group-hover:scale-110">
              <Mail size={26} />
            </span>
            <span className="font-bold text-white">Email</span>
            <span className="mt-1 text-xs text-neutral-400 break-all">jonathanchocados@gmail.com</span>
          </a>

          <a
            href="https://www.google.com/maps?q=Camino%20Lonqu%C3%A9n%20Paradero%2034%2C%20Santiago%2C%20Chile"
            target="_blank"
            rel="noopener noreferrer"
            className="card-pro group flex flex-col items-center rounded-2xl p-7 text-center"
          >
            <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10 ring-1 ring-amber-400/30 text-amber-400 transition group-hover:scale-110">
              <MapPin size={26} />
            </span>
            <span className="font-bold text-white">Cómo llegar</span>
            <span className="mt-1 text-sm text-neutral-400">Camino Lonquén, Paradero 34</span>
          </a>
        </div>

        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/60 px-5 py-2.5 text-sm text-neutral-300">
          <Clock size={16} className="text-amber-400" />
          Lunes a Viernes: 10:00 – 18:00 · Sábados: 10:00 – 14:00
        </div>
      </section>
      <FloatingPromo />
    </main>
  )
}


