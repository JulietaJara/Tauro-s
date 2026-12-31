"use client"

import { Bot, User, ArrowLeft, X } from "lucide-react"
import { cn } from "../lib/utils"
import { useEffect, useState, useRef } from "react"

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
  tema?: string 
}

interface ChatBotProps {
  onClose?: () => void
}

export default function ChatBot({ onClose }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [showOptions, setShowOptions] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const listaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "initial-message",
          role: "assistant",
          content: "¡Hola! Soy Caramelo 👋 ¿Qué querés festejar?",
        },
      ])
    }
  }, [messages])

  useEffect(() => {
    if (messages.length < 2) return
    const respuestas = listaRef.current?.querySelectorAll("[data-respuesta]")
    const ultima = respuestas?.[respuestas.length - 1]
    // La info se muestra desde el título, para no tener que subir a buscarlo
    if (ultima && !isTyping && messages[messages.length - 1].role === "assistant") {
      ultima.scrollIntoView({ behavior: "smooth", block: "start" })
    } else {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
    }
  }, [messages, isTyping])

  const options = [
    { id: "A", label: "Cumpleaños infantil", icono: "🎈" },
    { id: "B", label: "Fiestas Adultos", icono: "🥂" },
    { id: "C", label: "Egresados", icono: "🎓" },
    { id: "D", label: "Egresaditos", icono: "🖍️" },
    { id: "E", label: "Matinee", icono: "🪩" },
    { id: "F", label: "Baby Shower", icono: "🍼" },
    { id: "G", label: "Primer añito", icono: "🎂" },
    { id: "H", label: "Quincho y pileta", icono: "🏊" },
  ]

  const responses: Record<string, string> = {
    A: [
      "Cumpleaños infantil - Para 30 adultos y 30 niños",
      "",
      "Incluye:",
      "☕ Té/café y kit de mate",
      "⏳ 3 horas de duración",
      "👩‍🍳 Una camarera",
      "🎭 Una animadora",
      "👶 Persona a cargo del cuidado de los niños",
      "🍽 Encargado de cocina",
      "⚽ Pelotero",
      "🌈 Sala blanda",
      "🎱 Metegol",
      "🎈 Inflable",
      "🏟️ Canchita de fútbol",
      "🎮 Playstation 4 y 5",
      "🍭 Bolsita de golosinas y piñata",
      "💌 Tarjeta de invitación",
      "🍽️ Vajilla completa",
      "📶 Wifi",
      "⚡ Grupo electrógeno",
      "🚗 Estacionamiento privado",
      "🏥 Cobertura médica",
      "❄️ Ambiente climatizado",
      "🌿 Jardín y deck",
      "📽️ Proyector",
      "",
      "👨‍👩‍👧‍👦 La cantidad de adultos y niños se puede personalizar.",
    ].join("\n"),
    B: [
      "Fiestas Adultos - Para 60 personas",
      "",
      "Incluye:",
      "☕ Té/café y kit de mate",
      "⏳ 4 horas de duración",
      "👩‍🍳 Dos camareras",
      "🎭 Una animadora",
      "🍽 Encargado de cocina",
      "🎱 Metegol",
      "💌 Tarjeta de invitación",
      "🍽️ Vajilla completa",
      "📶 Wifi",
      "⚡ Grupo electrógeno",
      "🚗 Estacionamiento privado",
      "🏥 Cobertura médica",
      "❄️ Ambiente climatizado",
      "🌿 Jardín y deck",
      "📽️ Proyector",
      "",
      "👨‍👩‍👧‍👦 La cantidad de personas se puede personalizar.",
    ].join("\n"),
    C: [
      "Egresados - Niños mayores de 10 años",
      "",
      "Incluye:",
      "☕ Té/café y kit de mate",
      "⏳ 4 horas de duración",
      "👩‍🍳 Dos camareras",
      "🎭 Una animadora",
      "👶 Persona a cargo del cuidado de los niños",
      "🍽 Encargado de cocina",
      "🍔 Menu infantil",
      "🏟️ Canchita de fútbol",
      "🎮 Playstation 4 y 5",
      "🎱 Metegol",
      "💌 Tarjeta de invitación",
      "🍽️ Vajilla completa",
      "📶 Wifi",
      "⚡ Grupo electrógeno",
      "🚗 Estacionamiento privado",
      "🏥 Cobertura médica",
      "❄️ Ambiente climatizado",
      "🌿 Jardín y deck",
      "📽️ Proyector",
      "",
      "👨‍👩‍👧‍👦 La cantidad de personas se puede personalizar.",
    ].join("\n"),
    D: [
      "Egresaditos - Para 40 niños y 50 adultos",
      "",
      "Incluye:",
      "☕ Té/café y kit de mate",
      "⏳ 4 horas de duración",
      "👩‍🍳 Dos camareras",
      "🎭 Una animadora",
      "👶 Persona a cargo del cuidado de los niños",
      "🍽 Encargado de cocina",
      "🍕 Pizza party para adultos",
      "🍔 Menu infantil",
      "🎩 Show de magia",
      "🌈 Sala blanda",
      "🎈 Inflable",
      "🏟️ Canchita de fútbol",
      "🎮 Playstation 4 y 5",
      "💌 Tarjeta de invitación",
      "🍽️ Vajilla completa",
      "📶 Wifi",
      "⚡ Grupo electrógeno",
      "🚗 Estacionamiento privado",
      "🏥 Cobertura médica",
      "❄️ Ambiente climatizado",
      "🌿 Jardín y deck",
      "📽️ Proyector",
      "",
      "👨‍👩‍👧‍👦 La cantidad de personas se puede personalizar.",
    ].join("\n"),
    E: [
      "Matinee - Para 50 invitados (mayores 11 años)",
      "",
      "Incluye:",
      "☕ Té/café y kit de mate",
      "⏳ 4 horas de duración",
      "👩‍🍳 Una camarera",
      "🎭 Una animadora",
      "👶 Persona a cargo del cuidado de los niños",
      "🍽 Encargado de cocina",
      "🎱 Metegol",
      "🌈 Sala blanda",
      "🎈 Inflable",
      "🏟️ Canchita de fútbol",
      "🎮 Playstation 4 y 5",
      "🍹 Barra de tragos frutales",
      "🍭 Bolsita de golosinas y piñata",
      "💌 Tarjeta de invitación",
      "🍽️ Vajilla completa",
      "📶 Wifi",
      "⚡ Grupo electrógeno",
      "🚗 Estacionamiento privado",
      "🏥 Cobertura médica",
      "❄️ Ambiente climatizado",
      "🌿 Jardín y deck",
      "📽️ Proyector",
      "",
      "👨‍👩‍👧‍👦 La cantidad de personas se puede personalizar.",
    ].join("\n"),
    F: [
      "Baby Shower",
      "",
      "Incluye:",
      "☕ Té/café y kit de mate",
      "⏳ 4 horas de duración",
      "👩‍🍳 Dos camareras",
      "🎭 Una animadora",
      "👶 Persona a cargo del cuidado de los niños",
      "🍽 Encargado de cocina",
      "⚽ Pelotero",
      "🌈 Sala blanda",
      "🎱 Metegol",
      "💄 Maquillaje para la futura mamá",
      "💌 Tarjeta de invitación",
      "🍽️ Vajilla completa",
      "📶 Wifi",
      "⚡ Grupo electrógeno",
      "🚗 Estacionamiento privado",
      "🏥 Cobertura médica",
      "❄️ Ambiente climatizado",
      "🌿 Jardín y deck",
      "📽️ Proyector",
    ].join("\n"),
    G: [
      "Primer añito",
      "",
      "Incluye:",
      "☕ Té/café y kit de mate",
      "⏳ 4 horas de duración",
      "👩‍🍳 Dos camareras",
      "🎭 Una animadora",
      "👶 Persona a cargo del cuidado de los niños",
      "🍽 Encargado de cocina",
      "⚽ Pelotero",
      "🌈 Sala blanda",
      "🎱 Metegol",
      "🎈 Inflable",
      "🏟️ Canchita de fútbol",
      "🎮 Playstation 4 y 5",
      "🍭 Bolsita de golosinas y piñata",
      "💌 Tarjeta de invitación",
      "🍽️ Vajilla completa",
      "📶 Wifi",
      "⚡ Grupo electrógeno",
      "🚗 Estacionamiento privado",
      "🏥 Cobertura médica",
      "❄️ Ambiente climatizado",
      "🌿 Jardín y deck",
      "📽️ Proyector",
    ].join("\n"),
    H: [
      "Quincho y pileta - Para hasta 30 personas",
      "",
      "Incluye:",
      "🎱 Metegol",
      "⚽ Cancha",
      "🔥 Parrilla",
      "🏊 Pileta",
      "🍽️ Vajilla",
      "",
      "Opción con cuidadora: 8 horas",
      "Opción con personal completo: 6 horas, con parrillero, animadora, moza y cuidadora",
    ].join("\n"),
  }

  const handleOptionSelect = (option: string) => {
    const selectedOption = options.find((opt) => opt.id === option)

    const userMessage = {
      id: Date.now().toString(),
      role: "user" as const,
      content: selectedOption?.label || "",
    }

    setMessages((prevMessages) => [...prevMessages, userMessage])
    setIsTyping(true)
    setShowOptions(false)

    setTimeout(() => {
      const botMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant" as const,
        tema: selectedOption?.label,
        content: responses[option] || "No entiendo esa opción, por favor intenta de nuevo.",
      }

      setMessages((prevMessages) => [...prevMessages, botMessage])
      setIsTyping(false)

      setTimeout(() => {
        const followUpMessage = {
          id: (Date.now() + 2).toString(),
          role: "assistant" as const,
          content: "¿Te gustaría conocer otro tipo de evento?",
        }
        setMessages((prevMessages) => [...prevMessages, followUpMessage])
        setShowOptions(true)
      }, 800)
    }, 1200)
  }

  const handleReset = () => {
    setMessages([
      {
        id: "initial-message",
        role: "assistant",
        content: "¡Hola! Soy Caramelo 👋 ¿Qué querés festejar?",
      },
    ])
    setShowOptions(true)
    setIsTyping(false)
  }

  const TypingIndicator = () => (
    <div className="flex items-start gap-3 mb-4 max-w-[85%] sm:max-w-[75%]">
      <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
        <Bot className="w-4 h-4 text-white" />
      </div>
      <div className="flex items-center gap-2 p-4 bg-white rounded-2xl border border-gray-200 shadow-sm">
        <div className="flex gap-1">
          <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
          <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
          <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex flex-col w-full h-full bg-gray-50 overflow-hidden">
      <div className="bg-[#1d0f16] p-4 shadow-md flex-shrink-0">
        <div className="flex items-center gap-3 max-w-4xl mx-auto">
          
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0">
            <Bot className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex-1">
            <h1 className="text-white font-bold text-lg">Caramelo</h1>
            <p className="text-rose-200 text-sm">Tu asistente para eventos</p>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="flex w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full items-center justify-center flex-shrink-0 transition-colors"
              aria-label="Cerrar chat"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          )}
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto p-4 min-h-0 overscroll-contain"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        <div ref={listaRef} className="max-w-4xl mx-auto space-y-4 pb-24 sm:pb-2">
          {messages.map((message) => (
            <div
              key={message.id}
              data-respuesta={message.tema ? true : undefined}
              className={cn("flex items-start gap-3", message.role === "user" && "flex-row-reverse")}
            >
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                  message.role === "user" ? "bg-gray-300" : "bg-red-600",
                )}
              >
                {message.role === "user" ? (
                  <User className="w-4 h-4 text-gray-700" />
                ) : (
                  <Bot className="w-4 h-4 text-white" />
                )}
              </div>

              <div
                className={cn(
                  "rounded-2xl px-4 py-3 shadow-sm max-w-[85%] sm:max-w-[75%]",
                  message.role === "user" ? "bg-red-600 text-white" : "bg-white border border-gray-200 text-gray-800",
                )}
              >
                <div className="text-sm leading-relaxed whitespace-pre-line">{message.content}</div>
                {message.tema && (
                  <a
                    href={`https://wa.me/5491170295182?text=${encodeURIComponent(`Hola, quiero consultar por: ${message.tema}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 block rounded-full bg-green-700 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-green-800"
                  >
                    Consultar por WhatsApp
                  </a>
                )}
              </div>
            </div>
          ))}

          {isTyping && <TypingIndicator />}

          {showOptions && (
            <div className="grid grid-cols-2 gap-2">
              {options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleOptionSelect(option.id)}
                  className="flex flex-col items-center gap-1 rounded-2xl border border-rose-200 bg-white px-2 py-3 text-sm font-medium text-gray-900 shadow-sm transition-colors hover:border-red-500 hover:bg-red-50"
                >
                  <span className="text-2xl" aria-hidden>{option.icono}</span>
                  {option.label}
                </button>
              ))}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>
    </div>
  )
}