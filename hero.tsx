"use client"

import { Instagram, Facebook } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="py-12 px-4 sm:px-6 border-t border-border/30">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="text-center sm:text-left">
            <h3 className="font-serif text-2xl text-primary">Studio Bella</h3>
            <p className="text-muted-foreground text-sm mt-1">
              Beleza que transforma
            </p>
          </div>
          
          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-card/50 border border-border/50 flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary/50 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-card/50 border border-border/50 flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary/50 transition-all duration-300"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>
          
          {/* Copyright */}
          <p className="text-muted-foreground text-sm text-center sm:text-right">
            © {currentYear} Studio Bella. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
