"use client";

import { useState } from "react";

const links = [
  ["#inicio", "Inicio"],
  ["#salon", "Salón"],
  ["#quincho", "Quincho"],
  ["#pileta", "Pileta"],
  ["#galeria", "Galería"],
  ["#servicios", "Servicios"],
  ["#ubicacion", "Ubicación"],
  ["#contacto", "Contacto"],
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <a href="#inicio" className="text-2xl font-bold text-red-700">Tauro&apos;s</a>
          </div>

          <div className="hidden lg:block">
            <div className="flex items-baseline space-x-1">
              {links.map(([href, label]) => (
                <a key={href} href={href} className="text-gray-700 hover:text-red-700 px-2 py-2 text-sm font-medium">
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Botón Reservar (desktop) */}
          <div className="hidden lg:block">
            <button
              onClick={() => window.open("https://wa.me/5491170295182", "_blank")}
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition duration-300"
            >
              Reservar Ahora
            </button>
          </div>

          {/* Botón hamburguesa (mobile) */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700"
              aria-label="Abrir menú"
              aria-expanded={isOpen}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Menú mobile */}
      {isOpen && (
        <div className="lg:hidden px-4 pt-4 pb-3 space-y-1 bg-white shadow-sm border-t">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              className="block text-gray-700 hover:text-red-700 px-3 py-2 text-base font-medium"
            >
              {label}
            </a>
          ))}
          <button
            onClick={() => window.open("https://wa.me/5491170295182", "_blank")}
            className="w-full text-left text-white bg-red-600 hover:bg-red-700 px-3 py-2 rounded-md font-medium mt-2"
          >
            Reservar Ahora
          </button>
        </div>
      )}
    </nav>
  );
}