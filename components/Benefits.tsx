'use client'

import { motion } from 'framer-motion'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Benefit } from '@/types'
import AnimatedSection from '@/components/AnimatedSection'

export default function Benefits({ benefits }: { benefits: Benefit[] }) {
  if (!benefits || benefits.length === 0) {
    return null
  }

  return (
    <section id="benefits" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold">
            Por qué elegirme
          </span>
          <h2 className="mt-6 text-3xl md:text-4xl lg:text-5xl font-bold text-accent">
            Compromiso con tu recuperación
          </h2>
        </AnimatedSection>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => {
            if (!benefit || !benefit.id) return null
            const icon = getMetafieldValue(benefit.metadata?.icon)
            const title = getMetafieldValue(benefit.metadata?.title) || benefit.title
            const description = getMetafieldValue(benefit.metadata?.description)

            return (
              <motion.div
                key={benefit.id}
                className="glass-card rounded-2xl p-8 shadow-soft"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
              >
                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-2xl text-white">
                  {icon || '⭐'}
                </div>
                <h3 className="mt-6 text-xl font-bold text-accent">{title}</h3>
                {description && <p className="mt-3 text-gray-text leading-relaxed">{description}</p>}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}