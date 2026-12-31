import Image from "next/image";
import pileta from "./images/pileta1.jpg";
import fiesta from "./images/salon6.jpg";

export default function Hero() {
  return (
    <section id="inicio" className="scroll-mt-16 overflow-hidden bg-[#1d0f16] text-white">
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="text-center lg:text-left">
          <h1 className="mb-6 text-balance text-5xl font-bold leading-[1.05] xl:text-7xl">
            Tu fiesta empieza en Tauro&apos;s
          </h1>
          <p className="mb-8 text-xl text-rose-100/85 md:text-2xl">
            Salón, quincho y pileta en Ranelagh para cumpleaños, egresados, baby shower y más.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <a
              href="https://wa.me/5491170295182"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-red-600 px-8 py-4 text-lg font-semibold hover:bg-red-700"
            >
              Consultar mi fecha
            </a>
            <a href="#galeria" className="rounded-full border border-white/60 px-8 py-4 text-lg font-semibold hover:bg-white hover:text-gray-900">
              Ver galería
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pb-8">
          <div className="relative h-72 overflow-hidden rounded-t-full sm:h-[28rem] lg:h-[30rem]">
            <Image src={pileta} alt="Salón con mesas decoradas" fill priority placeholder="blur" sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
          </div>
          <div className="relative h-72 translate-y-8 overflow-hidden rounded-t-full sm:h-[28rem] lg:h-[30rem]">
            <Image src={fiesta} alt="Cumpleaños con pista iluminada" fill priority placeholder="blur" sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}