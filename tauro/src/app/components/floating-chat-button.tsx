"use client"

import { useState } from "react"
import { Bot } from "lucide-react"
import Chatbot from "./chat-bot"

export default function FloatingChatButton() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleChat = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="fixed inset-0 sm:static sm:mb-4 sm:w-96 sm:h-[32rem] sm:max-h-[75vh] bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
          <Chatbot onClose={toggleChat} />
        </div>
      )}

      <button
        onClick={toggleChat}
        aria-label="Abrir chat"
        className="bg-[rgb(220,38,38)] hover:bg-[rgb(185,28,28)] text-white rounded-full p-4 shadow-lg transition-all duration-300 flex items-center justify-center"
      >
        <Bot size={24} />
      </button>
    </div>
  )
}