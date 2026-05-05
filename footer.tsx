"use client"

import { Phone, MapPin, Clock, MessageCircle } from "lucide-react"

export function Contact() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-center">
          {/* Phone */}
          <div className="flex items-center gap-4 justify-center lg:justify-start">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Telefone</p>
              <a 
                href="tel:+5511999999999" 
                className="text-foreground font-medium hover:text-primary transition-colors"
              >
                (11) 99999-9999
              </a>
            </div>
          </div>
          
          {/* Address */}
          <div className="flex items-center gap-4 justify-center lg:justify-start">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Endereço</p>
              <p className="text-foreground font-medium">
                Rua das Flores, 123 – São Paulo, SP
              </p>
            </div>
          </div>
          
          {/* Hours */}
          <div className="flex items-center gap-4 justify-center lg:justify-start">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Horário</p>
              <p className="text-foreground font-medium">
                Seg–Sex: 9h–19h | Sáb: 9h–17h
              </p>
            </div>
          </div>
          
          {/* WhatsApp Button */}
          <div className="flex justify-center lg:justify-end">
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3.5 bg-whatsapp text-white font-medium rounded-full hover:bg-whatsapp/90 transition-all duration-300 hover:scale-105 shadow-lg shadow-whatsapp/20"
            >
              <MessageCircle className="w-5 h-5" />
              Fale conosco no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
