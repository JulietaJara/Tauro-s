import Image from "next/image";
import alfombra from "./images/salon2.jpg";
import fiesta from "./images/salon6.jpg";

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 bg-white py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <h2 className="mb-6 text-4xl font-bold text-[#1d0f16] md:text-5xl">Sobre nosotros</h2>
          <p className="mb-10 text-lg leading-relaxed text-gray-600">
            En Tauro&apos;s nos especializamos en crear experiencias memorables. Ya sea una boda, un
            cumpleaños, un evento corporativo o cualquier celebración especial, nuestro compromiso es
            ofrecer un espacio único y un servicio excepcional que supere tus expectativas.
          </p>

          <div className="rounded-3xl bg-[#1d0f16] p-8 text-white">
            <h3 className="mb-3 text-2xl font-bold text-rose-300">Nuestra misión</h3>
            <p className="leading-relaxed text-rose-50">
              Ofrecer un espacio versátil y elegante, con un servicio de calidad y atención
              personalizada, adaptándonos a lo que necesitás para crear el ambiente perfecto para tu
              celebración.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pb-10">
          <div className="relative aspect-[3/5] overflow-hidden rounded-3xl">
            <Image
              src={alfombra}
              alt="Alfombra roja preparada para una ceremonia"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[3/5] translate-y-10 overflow-hidden rounded-3xl">
            <Image
              src={fiesta}
              alt="Decoración de cumpleaños con pista iluminada"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}