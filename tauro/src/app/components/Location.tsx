import { MapPin, Clock, Navigation } from "lucide-react"

const horarios = [
  { dia: "Lunes a viernes", verano: "17:00 a 19:00", invierno: "16:00 a 18:00" },
  { dia: "Sábados", verano: "10:00 a 12:00", invierno: "10:00 a 12:00" },
]

export default function Location() {
  return (
    <section id="ubicacion" className="scroll-mt-16 bg-rose-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-4xl font-bold text-[#1d0f16] md:text-5xl">Vení a conocernos ❤️</h2>

        <div className="grid overflow-hidden rounded-3xl bg-[#1d0f16] text-white shadow-xl lg:grid-cols-5">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3276.522998649641!2d-58.2184962249329!3d-34.79278176750647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a328e9f5e3d53d%3A0xbe4617b769e966ff!2sTauro&#39;s%20Eventos!5e0!3m2!1ses!2sus!4v1738036223815!5m2!1ses!2sus"
            title="Mapa de Tauro's Eventos"
            allowFullScreen
            loading="lazy"
            className="h-80 w-full border-0 lg:col-span-3 lg:h-full lg:min-h-[30rem]"
          />

          <div className="p-8 lg:col-span-2">
            <h3 className="mb-3 flex items-center gap-2 text-2xl font-bold">
              <MapPin className="text-red-400" aria-hidden /> Dirección
            </h3>
            <address className="mb-5 not-italic leading-relaxed text-rose-50">
              Av. Valentín Vergara 3497
              <br />
              Ranelagh, Argentina (CP 1884)
            </address>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Tauro%27s+Eventos%2C+Av.+Valent%C3%ADn+Vergara+3497%2C+Ranelagh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 font-semibold hover:bg-red-700"
            >
              <Navigation size={18} aria-hidden /> Cómo llegar
            </a>

            <h3 className="mb-3 mt-10 flex items-center gap-2 text-2xl font-bold">
              <Clock className="text-red-400" aria-hidden /> Horario de atención
            </h3>
            <table className="w-full text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b border-white/20 text-rose-300">
                  <th className="py-2 font-semibold"><span className="sr-only">Día</span></th>
                  <th className="py-2 font-semibold">Verano</th>
                  <th className="py-2 font-semibold">Invierno</th>
                </tr>
              </thead>
              <tbody>
                {horarios.map(({ dia, verano, invierno }) => (
                  <tr key={dia} className="border-b border-white/10">
                    <th scope="row" className="py-3 pr-2 font-medium">{dia}</th>
                    <td className="py-3 pr-2">{verano}</td>
                    <td className="py-3">{invierno}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}