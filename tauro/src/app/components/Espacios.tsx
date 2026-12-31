import Image from "next/image";
import { fotosSalon, fotosQuincho, fotosPileta } from "./fotos-espacios";

const espacios = [
  {
    id: "salon",
    nombre: "Salón",
    texto: "Climatizado, con capacidad para hasta 100 invitados, jardín y deck.",
    fotos: fotosSalon,
    fondo: "bg-red-800",
    boton: "text-red-800",
  },
  {
    id: "quincho",
    nombre: "Quincho",
    texto: "Ya está habilitado. Un espacio para juntarte con los tuyos.",
    fotos: fotosQuincho,
    fondo: "bg-neutral-800",
    boton: "text-neutral-800",
  },
  {
    id: "pileta",
    nombre: "Pileta",
    texto: "Ya está habilitada. Consultanos disponibilidad y condiciones de uso.",
    fotos: fotosPileta,
    fondo: "bg-sky-900",
    boton: "text-sky-900",
  },
];

export default function Espacios() {
  return (
    <section id="espacios">
      {espacios.map(({ id, nombre, texto, fotos, fondo, boton }) => (
        <div key={id} id={id} className={`${fondo} text-white py-16 scroll-mt-16`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-10 lg:items-center">
            <div className={fotos.length ? "lg:w-1/3" : "max-w-2xl"}>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">{nombre}</h2>
              <p className="text-lg text-white/85 mb-6">{texto}</p>
              <a
                href={`https://wa.me/5491170295182?text=${encodeURIComponent(`Hola, quiero consultar por: ${nombre}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-block bg-white ${boton} font-semibold px-6 py-3 rounded-lg hover:bg-gray-100`}
              >
                Consultar por WhatsApp
              </a>
            </div>

            {fotos.length > 0 && (
              <div className="lg:w-2/3 grid grid-cols-2 gap-3">
                {fotos.slice(0, 3).map((foto, i) => (
                  <div key={foto.src} className={`relative ${i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"}`}>
                    <Image
                      src={foto}
                      alt={`${nombre} de Tauro's, foto ${i + 1}`}
                      fill
                      sizes="(min-width: 1024px) 66vw, 100vw"
                      className="object-cover rounded-lg"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}