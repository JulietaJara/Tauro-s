"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import salon1 from "./images/salon1.jpg";
import salon2 from "./images/salon2.jpg";
import salon3 from "./images/salon3.jpg";
import salon4 from "./images/salon4.jpg";
import salon5 from "./images/salon5.jpg";
import salon6 from "./images/salon6.jpg";
import pelotero1 from "./images/pelotero1.jpg";
import pelotero2 from "./images/pelotero2.jpg";
import pelotero4 from "./images/pelotero4.jpg";
import pelotero5 from "./images/pelotero5.jpg";
import pelotero6 from "./images/pelotero6.jpg";
import dek4 from "./images/dek4.jpg";
import dek5 from "./images/dek5.jpg";
import dek6 from "./images/dek6.jpg";
import dek7 from "./images/dek7.jpg";
import dek8 from "./images/dek8.jpg";
import mesitas1 from "./images/mesitas.jpeg";
import mesitas2 from "./images/mesitas2.jpeg";
import juego from "./images/juego.jpeg";
import pile1 from "./images/pileta1.jpg"
import pile2 from "./images/pileta2.jpg";
import pile3 from "./images/pileta3.jpg";
import cancha1 from "./images/cancha1.jpeg";
import cancha2 from "./images/cancha2.jpeg";
import quincho1 from "./images/quincho1.jpeg";
import cumple from "./images/cumple.jpeg";
import cumple2 from "./images/cumple2.jpeg";


type Categoria = "Quincho y pileta" | "Cumpleaños" | "Salón" | "Pelotero" | "Inflable" | "Deck y cancha";
type Foto = { src: StaticImageData; categoria: Categoria; texto: string };

const fotos: Foto[] = [
  { src: salon6, categoria: "Cumpleaños", texto: "Decoración de cumpleaños y pista iluminada" },
  { src: salon5, categoria: "Salón", texto: "Mesas con moños lilas" },
  { src: pelotero4, categoria: "Pelotero", texto: "Pileta de pelotas" },
  { src: pile1, categoria: "Quincho y pileta", texto: "Pileta"},
  { src: dek8, categoria: "Inflable", texto: "Inflable con toboganes" },
  { src: salon2, categoria: "Salón", texto: "Alfombra roja para la ceremonia" },
  { src: pelotero1, categoria: "Pelotero", texto: "Tobogán tubo y puente" },
  { src: pile2, categoria: "Quincho y pileta", texto: "Pileta"},
  { src: cumple, categoria: "Cumpleaños", texto: "Decoración de cumpleaños y pista iluminada" },
  { src: cancha2, categoria: "Deck y cancha", texto: "Canchita" },
  { src: salon4, categoria: "Salón", texto: "Mesa servida" },
  { src: pile3, categoria: "Quincho y pileta", texto: "Pileta"},
  { src: dek5, categoria: "Deck y cancha", texto: "Metegol en el deck" },
  { src: cancha1, categoria: "Deck y cancha", texto: "Canchita" },
  { src: pelotero6, categoria: "Pelotero", texto: "Juegos blandos" },
  { src: salon3, categoria: "Salón", texto: "Mesas vestidas de gala" },
  { src: mesitas2, categoria: "Pelotero", texto: "Juegos blandos" },
  { src: dek6, categoria: "Inflable", texto: "Castillo inflable" },
  { src: cumple2, categoria: "Cumpleaños", texto: "Decoración de cumpleaños y pista iluminada" },
  { src: pelotero2, categoria: "Pelotero", texto: "Torre de juegos" },
  { src: mesitas1, categoria: "Pelotero", texto: "Juegos blandos" },
  { src: salon1, categoria: "Salón", texto: "Salón armado para un evento" },
  { src: dek4, categoria: "Deck y cancha", texto: "Deck con vista al jardín" },
  { src: dek7, categoria: "Inflable", texto: "Inflable en el deck" },
  { src: juego, categoria: "Pelotero", texto: "Juegos blandos" },
  { src: pelotero5, categoria: "Pelotero", texto: "Escalera al pelotero" },
  { src: quincho1, categoria: "Quincho y pileta", texto: "Pileta"},

];

const filtros = ["Todas", "Cumpleaños", "Quincho y pileta", "Salón", "Pelotero", "Inflable", "Deck y cancha"] as const;
const CANTIDAD_INICIAL = 9;

export default function Gallery() {
  const [filtro, setFiltro] = useState<(typeof filtros)[number]>("Todas");
  const [verTodas, setVerTodas] = useState(false);
  const [abierta, setAbierta] = useState<number | null>(null);
  const dialogo = useRef<HTMLDialogElement>(null);
  const inicioToque = useRef(0);

  const filtradas = filtro === "Todas" ? fotos : fotos.filter((f) => f.categoria === filtro);
  const visibles = verTodas ? filtradas : filtradas.slice(0, CANTIDAD_INICIAL);
  const actual = abierta === null ? null : filtradas[abierta];

  const mover = (paso: number) =>
    setAbierta((i) => (i === null ? i : (i + paso + filtradas.length) % filtradas.length));

  useEffect(() => {
    if (abierta === null) return;
    if (!dialogo.current?.open) dialogo.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierta]);

  const flecha =
    "absolute top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/15 text-3xl text-white hover:bg-white/30";

  return (
    <section id="galeria" className="scroll-mt-16 bg-[#1d0f16] py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-3 text-4xl font-bold md:text-5xl">Así se festeja en Tauro&apos;s</h2>
        <p className="mb-8 text-lg text-rose-100/80">Tocá cualquier foto para verla en grande.</p>

        <div className="mb-8 flex flex-wrap gap-2">
          {filtros.map((f) => (
            <button
              key={f}
              onClick={() => {
                setFiltro(f);
                setVerTodas(false);
              }}
              aria-pressed={filtro === f}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                filtro === f ? "bg-red-600 text-white" : "bg-white/10 text-rose-50 hover:bg-white/20"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="columns-2 gap-3 md:columns-3 md:gap-4">
          {visibles.map((foto, i) => (
            <button
              key={foto.src.src}
              onClick={() => setAbierta(i)}
              className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-red-500 md:mb-4"
              // Limita el alto de las fotos muy verticales
              style={{ aspectRatio: Math.max(foto.src.width / foto.src.height, 0.68) }}
            >
              <Image
                src={foto.src}
                alt={foto.texto}
                fill
                placeholder="blur"
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-3 pt-12 text-left text-sm font-semibold md:text-base">
                {foto.texto}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {filtradas.length > CANTIDAD_INICIAL && (
            <button
              onClick={() => setVerTodas(!verTodas)}
              className="rounded-lg border border-white/60 px-6 py-3 font-semibold hover:bg-white hover:text-gray-900"
            >
              {verTodas ? "Ver menos" : `Ver las ${filtradas.length} fotos`}
            </button>
          )}
          <a
            href={`https://wa.me/5491170295182?text=${encodeURIComponent("Hola, vi las fotos y quiero consultar por una fecha")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-red-600 px-6 py-3 font-semibold hover:bg-red-700"
          >
            Consultar mi fecha por WhatsApp
          </a>
        </div>
      </div>

      <dialog
        ref={dialogo}
        onClose={() => setAbierta(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") mover(1);
          if (e.key === "ArrowLeft") mover(-1);
        }}
        aria-label="Foto ampliada"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-white"
      >
        {actual && abierta !== null && (
          <div
            className="relative h-full w-full"
            onTouchStart={(e) => (inicioToque.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const distancia = e.changedTouches[0].clientX - inicioToque.current;
              if (Math.abs(distancia) > 50) mover(distancia < 0 ? 1 : -1);
            }}
          >
            <div className="absolute inset-x-2 bottom-16 top-16">
              <Image key={actual.src.src} src={actual.src} alt={actual.texto} fill sizes="100vw" className="object-contain" />
            </div>
            <button
              onClick={() => dialogo.current?.close()}
              aria-label="Cerrar"
              className="absolute right-3 top-3 h-11 w-11 rounded-full bg-white/15 text-2xl hover:bg-white/30"
            >
              ×
            </button>
            <button onClick={() => mover(-1)} aria-label="Foto anterior" className={`${flecha} left-3`}>
              ‹
            </button>
            <button onClick={() => mover(1)} aria-label="Foto siguiente" className={`${flecha} right-3`}>
              ›
            </button>
            <p className="absolute inset-x-0 bottom-5 px-4 text-center">
              {actual.texto} ({abierta + 1} de {filtradas.length})
            </p>
          </div>
        )}
      </dialog>
    </section>
  );
}