"use client"

import { MessageCircle, Phone } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Radial glow background */}
      <div className="absolute inset-0 radial-glow" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <h1 
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-primary tracking-tight opacity-0 animate-fade-in-up"
        >
          Studio Bella
        </h1>
        
        <p 
          className="mt-6 sm:mt-8 text-lg sm:text-xl md:text-2xl text-foreground/80 font-light max-w-2xl mx-auto text-pretty opacity-0 animate-fade-in-up animation-delay-200"
        >
          Beleza que transforma. Cuidado que inspira.
        </p>
        
        <div 
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-up animation-delay-400"
        >
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3.5 bg-whatsapp text-white font-medium rounded-full hover:bg-whatsapp/90 transition-all duration-300 hover:scale-105 shadow-lg shadow-whatsapp/20"
          >
            <MessageCircle className="w-5 h-5" />
            Agendar pelo WhatsApp
          </a>
          
          <a
            href="tel:+5511999999999"
            className="inline-flex items-center gap-3 px-6 py-3.5 bg-transparent border border-primary/50 text-primary font-medium rounded-full hover:bg-primary/10 transition-all duration-300 hover:scale-105"
          >
            <Phone className="w-5 h-5" />
            Ligar agora
          </a>
        </div>
      </div>
      
      {/* Bottom fade gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
