"use client"

import { useState, useEffect, useCallback } from "react"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    name: "Carolina Silva",
    review: "O melhor salão que já fui! A equipe é super atenciosa e o resultado do meu corte ficou incrível. Já virei cliente fiel!",
    rating: 5,
  },
  {
    name: "Fernanda Oliveira",
    review: "Fiz uma coloração e amei o resultado. As profissionais são muito cuidadosas e o ambiente é super aconchegante.",
    rating: 5,
  },
  {
    name: "Mariana Costa",
    review: "Manicure impecável! Atenção aos detalhes e produtos de qualidade. Minhas unhas nunca ficaram tão bonitas.",
    rating: 5,
  },
  {
    name: "Juliana Santos",
    review: "Fiz um tratamento capilar e meu cabelo parece outro. Brilho, maciez e muito mais saúde. Super recomendo!",
    rating: 5,
  },
  {
    name: "Patricia Almeida",
    review: "Ambiente sofisticado, atendimento excepcional e resultados que superam as expectativas. Studio Bella é nota 10!",
    rating: 5,
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return
    
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-primary mb-4">
            O que dizem nossos clientes
          </h2>
          <p className="text-foreground/60 text-lg">
            Depoimentos de quem já viveu a experiência Studio Bella
          </p>
        </div>
        
        <div 
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Carousel Container */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="max-w-2xl mx-auto p-8 sm:p-10 rounded-3xl bg-card/40 border border-border/30 backdrop-blur-md">
                    {/* Stars */}
                    <div className="flex items-center justify-center gap-1 mb-6">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star 
                          key={i} 
                          className="w-5 h-5 fill-primary text-primary" 
                        />
                      ))}
                    </div>
                    
                    {/* Review */}
                    <blockquote className="text-center text-lg sm:text-xl text-foreground/80 leading-relaxed mb-6 font-light">
                      &ldquo;{testimonial.review}&rdquo;
                    </blockquote>
                    
                    {/* Name */}
                    <p className="text-center font-serif text-primary text-lg">
                      {testimonial.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:translate-x-0 w-12 h-12 rounded-full bg-card/60 border border-border/50 backdrop-blur-sm flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary/50 transition-all duration-300"
            aria-label="Depoimento anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-0 w-12 h-12 rounded-full bg-card/60 border border-border/50 backdrop-blur-sm flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary/50 transition-all duration-300"
            aria-label="Próximo depoimento"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  )
}
