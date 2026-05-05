"use client"

import { Scissors, Sparkles, Heart } from "lucide-react"

const services = [
  {
    icon: Scissors,
    title: "Corte & Coloração",
    description: "Transformações que realçam sua beleza natural com técnicas modernas.",
  },
  {
    icon: Sparkles,
    title: "Tratamentos Capilares",
    description: "Hidratação profunda, reconstrução e cuidados especiais para seus fios.",
  },
  {
    icon: Heart,
    title: "Manicure & Pedicure",
    description: "Unhas impecáveis com atenção aos mínimos detalhes.",
  },
]

export function About() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-primary mb-6">
            Sobre Nós
          </h2>
          <p className="text-foreground/70 text-lg leading-relaxed">
            No Studio Bella, acreditamos que cada pessoa merece se sentir única e especial. 
            Nossa equipe de profissionais experientes está pronta para oferecer o melhor 
            em cuidados de beleza, em um ambiente acolhedor e sofisticado.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative p-8 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-500 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif text-xl text-accent mb-3">
                {service.title}
              </h3>
              <p className="text-foreground/60 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
