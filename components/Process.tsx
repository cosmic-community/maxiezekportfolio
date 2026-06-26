'use client'

import { motion } from 'framer-motion'
import { getMetafieldValue } from '@/lib/cosmic'
import type { ProcessStep } from '@/types'
import AnimatedSection from '@/components/AnimatedSection'

export default function Process({ steps }: { steps: ProcessStep[] }) {
  if (!steps || steps.length === 0) {
    return null
  }

  return (
    <section id="process" className="py-20 md:py-28 bg-light-gray rounded-[48px]">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white text-primary text-sm font-semibold shadow-soft">
            Proceso
          </span>
          <h2 className="mt-6 text-3xl md:text-4xl lg:text-5xl font-bold text-accent">
            Tu camino a la recuperación
          </h2>
        </AnimatedSection>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, i) => {
            if (!step || !step.id) return null
            const number = getMetafieldValue(step.metadata?.step_number) || String(i + 1)
            const title = getMetafieldValue(step.metadata?.title) || step.title
            const icon = getMetafieldValue(step.metadata?.icon)
            const description = getMetafieldValue(step.metadata?.description)

            return (
              <motion.div
                key={step.id}
                className="relative bg-white rounded-2xl p-6 shadow-soft border border-black/5"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-primary text-white font-bold flex items-center justify-center">
                    {number}
                  </span>
                  {icon && <span className="text-2xl">{icon}</span>}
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