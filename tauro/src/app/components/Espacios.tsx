import Image, { type StaticImageData } from "next/image";
import { fotosSalon, fotosQuinchoPileta } from "./fotos-espacios";

type Espacio = {
  id: string;
  nombre: string;
  texto: string;
  opciones?: { titulo: string; detalle: string }[];
  fotos: StaticImageData[];
  fondo: string;
  boton: string;
};

const espacios: Espacio[] = [
  {
    id: "salon",
    nombre: "Salón",
    texto: "Climatizado, con capacidad para hasta 100 invitados, jardín y deck.",
    fotos: fotosSalon,
    fondo: "bg-red-800 text-white",
    boton: "text-red-800",
  },
  {
    id: "quincho",
    nombre: "Quincho y pileta",
    texto: "Para hasta 30 personas. Incluye metegol, cancha, parrilla, pileta y vajilla.",
    opciones: [
      { titulo: "Con cuidadora", detalle: "8 horas" },
      { titulo: "Con personal completo", detalle: "6 horas, con parrillero, animadora, moza y cuidadora" },
    ],
    fotos: fotosQuinchoPileta,
    fondo: "bg-blue-800 text-white",
    boton: "text-blue-900",
  },
];

export default function Espacios() {
  return (
    <section id="espacios">
      {espacios.map(({ id, nombre, texto, opciones, fotos, fondo, boton }) => (
        <div key={id} id={id} className={`${fondo} py-16 scroll-mt-16`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-10 lg:items-center">
            <div className={fotos.length ? "lg:w-1/3" : "max-w-2xl"}>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">{nombre}</h2>
              <p className="text-lg mb-6">{texto}</p>
              {opciones && (
                <dl className="mb-6 space-y-3">
                  {opciones.map((opcion) => (
                    <div key={opcion.titulo} className="border-l-4 border-sky-300 pl-4">
                      <dt className="text-xl font-semibold">{opcion.titulo}</dt>
                      <dd>{opcion.detalle}</dd>
                    </div>
                  ))}
                </dl>
              )}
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