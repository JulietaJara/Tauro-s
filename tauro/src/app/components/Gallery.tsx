"use client";

import Image from "next/image";
import { Card } from "./ui/card"; 
import { Badge } from "./ui/badge"; 
import { useState } from "react";
import salon2 from "./images/salon2.jpg";
import salon5 from "./images/salon5.jpg";
import dek8 from "./images/dek8.jpg";
import cancha2 from "./images/cancha2.jpg";
import pelotero4 from "./images/pelotero4.jpg";
import dek4 from "./images/dek4.jpg";
import salon6 from "./images/salon6.jpg";
import salon1 from "./images/salon1.jpg";
import pelotero2 from "./images/pelotero2.jpg";
import dek5 from "./images/dek5.jpg";
import salon4 from "./images/salon4.jpg";
import salon3 from "./images/salon3.jpg";
import tauro1 from "./images/tauro1.png";

const images = [
  { src: salon2, tag: "Salón" },
  { src: salon5, tag: "Salón" },
  { src: dek8, tag: "Inflable" },
  { src: cancha2, tag: "Canchita" },
  { src: pelotero4, tag: "Pelotero" },
  { src: dek4, tag: "Deck" },
  { src: salon6, tag: "Salón" },
  { src: salon1, tag: "Salón" },
  { src: pelotero2, tag: "Pelotero" },
  { src: dek5, tag: "Deck" },
  { src: salon4, tag: "Salón" },
  { src: salon3, tag: "Salón" },
  { src: tauro1, tag: "Cumpleaños infantil" },
];

export default function Gallery() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="galeria" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Galería de Eventos</h2>
          <p className="text-xl text-gray-600">Momentos únicos en nuestros espacios</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(showAll ? images : images.slice(0, 6)).map((img, i) => (
            <Card key={i} className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={img.src}
                  alt={`${img.tag} de Tauro's, foto ${i + 1}`}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                <div className="absolute bottom-4 left-4 text-white">
                  <Badge className="bg-red-600">{img.tag}</Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => setShowAll(!showAll)}
            className="border border-red-600 text-red-600 hover:bg-red-600 hover:text-white px-6 py-3 rounded-lg transition duration-300"
          >
            {showAll ? "Ver Menos" : "Ver Más Fotos"}
          </button>
        </div>
      </div>
    </section>
  );
}