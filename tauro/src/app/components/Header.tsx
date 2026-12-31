"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

// En el mismo orden en que aparecen las secciones en la página
const links = [
  ["#inicio", "Inicio"],
  ["#salon", "Salón"],
  ["#quincho", "Quincho y pileta"],
  ["#servicios", "Servicios"],
  ["#galeria", "Galería"],
  ["#ubicacion", "Ubicación"],
  ["#contacto", "Contacto"],
];

const whatsapp = "https://wa.me/5491170295182";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b bg-white text-gray-700 shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="text-2xl font-bold text-red-700">
          Tauro&apos;s
        </a>

        <div className="hidden items-center lg:flex">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="border-b-2 border-transparent px-2 py-1 text-sm font-medium text-gray-700 transition-colors hover:border-red-700 hover:text-red-700 xl:px-3"
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700 lg:block"
        >
          Reservar
        </a>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      {isOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t px-4 py-3 lg:hidden">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              className="block rounded-lg px-3 py-3 font-medium text-gray-700 hover:bg-rose-50 hover:text-red-700"
            >
              {label}
            </a>
          ))}
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block rounded-full bg-red-600 px-3 py-3 text-center font-semibold text-white hover:bg-red-700"
          >
            Reservar
          </a>
        </div>
      )}
    </nav>
  );
}