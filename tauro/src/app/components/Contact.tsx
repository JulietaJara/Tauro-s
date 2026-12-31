import { Mail, MessageCircle } from "lucide-react";

export default function Contact() {
  const email = "tauros.berazategui.eventos@gmail.com";
  const mensaje = encodeURIComponent("Hola, quiero consultar por una fecha");

  return (
    <section id="contacto" className="scroll-mt-16 bg-red-700 py-20 text-center text-white">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="mb-4 text-balance text-4xl font-bold md:text-5xl">¿Ya tenés la fecha?</h2>
        <p className="mb-10 text-lg text-rose-100">Escribinos y contanos qué querés festejar.</p>

        <a
          href={`https://wa.me/5491170295182?text=${mensaje}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-lg font-semibold text-red-700 hover:bg-rose-100"
        >
          <MessageCircle size={24} aria-hidden />
          Consultar por WhatsApp
        </a>

        <p className="mt-8">
          <a href={`mailto:${email}`} className="inline-flex items-center gap-2 break-all underline-offset-4 hover:underline">
            <Mail size={20} className="shrink-0" aria-hidden />
            {email}
          </a>
        </p>
      </div>
    </section>
  );
}