'use client'

import { useEffect, useState } from 'react'
import { getMetafieldValue } from '@/lib/cosmic'
import type { SiteSettings } from '@/types'

const navLinks = [
  { href: '#hero', label: 'Inicio' },
  { href: '#about', label: 'Sobre mí' },
  { href: '#services', label: 'Servicios' },
  { href: '#process', label: 'Proceso' },
  { href: '#contact', label: 'Contacto' },
]

export default function Navbar({ settings }: { settings: SiteSettings | null }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const name = getMetafieldValue(settings?.metadata?.practitioner_name) || 'Maxi Ezek'
  const ctaLabel = getMetafieldValue(settings?.metadata?.primary_cta_label) || 'Reservar turno'
  const whatsapp = getMetafieldValue(settings?.metadata?.whatsapp_number)
  const waLink = whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g, '')}` : '#contact'

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'nav-blur shadow-soft py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 font-bold text-lg text-accent">
          <span className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white text-base">🩺</span>
          {name}
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-text hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-dark transition-all hover:scale-105 active:scale-95"
          >
            {ctaLabel}
          </a>
        </div>

        <button
          className="md:hidden w-10 h-10 flex items-center justify-center text-accent"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden nav-blur border-t border-black/5 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-gray-text hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl text-center"
          >
            {ctaLabel}
          </a>
        </div>
      )}
    </header>
  )
}