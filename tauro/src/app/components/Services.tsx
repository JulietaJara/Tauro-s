import Image from "next/image";
import { Users, Utensils, Music, Calendar, Waves } from "lucide-react";
import mesa from "./images/salon4.jpg";

const services = [
  { icon: Users, title: "Capacidad", desc: "Salón para hasta 100 invitados" },
  { icon: Waves, title: "Quincho y pileta", desc: "Hasta 30 personas" },
  { icon: Utensils, title: "Catering", desc: "Menús personalizados" },
  { icon: Music, title: "Audio y video", desc: "Equipo profesional" },
  { icon: Calendar, title: "Coordinación", desc: "Planificación completa" },
];

export default function Services() {
  return (
    <section id="servicios" className="scroll-mt-16 bg-rose-50 py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative h-72 overflow-hidden rounded-t-full sm:h-96 lg:h-[36rem]">
          <Image
            src={mesa}
            alt="Mesa servida en el salón de Tauro's"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="mb-3 text-4xl font-bold text-[#1d0f16] md:text-5xl">Nuestros servicios</h2>
          <p className="mb-8 text-lg text-gray-600">Todo lo que necesitás para tu evento perfecto.</p>

          <ul className="divide-y divide-rose-200">
            {services.map(({ icon: Icon, title, desc }) => (
              <li key={title} className="flex items-center gap-5 py-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-red-700 text-white">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-[#1d0f16]">{title}</h3>
                  <p className="text-gray-600">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}