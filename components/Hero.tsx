'use client'

import { motion } from 'framer-motion'
import { getMetafieldValue } from '@/lib/cosmic'
import type { SiteSettings, FloatingCard } from '@/types'

export default function Hero({ settings }: { settings: SiteSettings | null }) {
  const name = getMetafieldValue(settings?.metadata?.practitioner_name) || 'Maxi Ezek'
  const title = getMetafieldValue(settings?.metadata?.professional_title) || 'Kinesiólogo · Fisiatra'
  const headline = getMetafieldValue(settings?.metadata?.hero_headline) || 'Rehabilitación basada en evidencia para un retorno seguro.'
  const intro = getMetafieldValue(settings?.metadata?.hero_intro) || 'Atención personalizada en rehabilitación deportiva y musculoesquelética.'
  const primaryCta = getMetafieldValue(settings?.metadata?.primary_cta_label) || 'Reservar turno'
  const secondaryCta = getMetafieldValue(settings?.metadata?.secondary_cta_label) || 'Conocer servicios'
  const heroImage = settings?.metadata?.hero_image
  const whatsapp = getMetafieldValue(settings?.metadata?.whatsapp_number)
  const waLink = whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g, '')}` : '#contact'
  const floatingCards: FloatingCard[] = settings?.metadata?.floating_cards || []

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="absolute inset-0 bg-light-gray rounded-b-[48px]" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <span className="text-primary font-semibold text-sm tracking-wide">{title}</span>
          <h1 className="mt-3 text-4xl md:text-5xl lg:text-6xl font-extrabold text-accent leading-[1.1]">
            {headline}
          </h1>
          <p className="mt-6 text-lg text-gray-text max-w-lg leading-relaxed">{intro}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-primary text-white font-semibold rounded-xl shadow-card hover:bg-primary-dark transition-all hover:scale-105 active:scale-95"
            >
              {primaryCta}
            </a>
            <a
              href="#services"
              className="px-7 py-3.5 bg-white text-accent font-semibold rounded-xl border border-black/10 hover:border-primary hover:text-primary transition-all"
            >
              {secondaryCta}
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          {heroImage && (
            <img
              src={`${heroImage.imgix_url}?w=1200&h=1400&fit=crop&auto=format,compress`}
              alt={name}
              width={600}
              height={700}
              loading="eager"
              className="w-full h-[420px] md:h-[520px] object-cover rounded-2xl shadow-soft"
            />
          )}

          {floatingCards.slice(0, 2).map((card, i) => (
            <motion.div
              key={i}
              className={`absolute glass-card rounded-2xl shadow-soft px-5 py-4 ${
                i === 0 ? 'top-8 -left-4' : 'bottom-8 -right-4'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
            >
              {card.value && <div className="text-2xl font-extrabold text-primary">{getMetafieldValue(card.value)}</div>}
              <div className="text-sm font-medium text-accent">{getMetafieldValue(card.label)}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}