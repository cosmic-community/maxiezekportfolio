'use client'

import { motion } from 'framer-motion'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Service } from '@/types'
import AnimatedSection from '@/components/AnimatedSection'

export default function Services({ services }: { services: Service[] }) {
  if (!services || services.length === 0) {
    return null
  }

  return (
    <section id="services" className="py-20 md:py-28 bg-light-gray rounded-[48px]">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white text-primary text-sm font-semibold shadow-soft">
            Servicios
          </span>
          <h2 className="mt-6 text-3xl md:text-4xl lg:text-5xl font-bold text-accent">
            Tratamientos especializados
          </h2>
        </AnimatedSection>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            if (!service || !service.id) return null
            const icon = getMetafieldValue(service.metadata?.icon)
            const title = getMetafieldValue(service.metadata?.title) || service.title
            const description = getMetafieldValue(service.metadata?.description)

            return (
              <motion.div
                key={service.id}
                className="group bg-white rounded-2xl p-6 shadow-soft border border-black/5 cursor-default"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  {icon || '🩺'}
                </div>
                <h3 className="mt-5 text-lg font-bold text-accent">{title}</h3>
                {description && <p className="mt-2 text-sm text-gray-text leading-relaxed">{description}</p>}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}