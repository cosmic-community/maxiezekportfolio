import { getMetafieldValue } from '@/lib/cosmic'
import type { AboutSection, CounterStat } from '@/types'
import AnimatedSection from '@/components/AnimatedSection'
import AnimatedCounter from '@/components/AnimatedCounter'

export default function About({ about }: { about: AboutSection | null }) {
  const headline = getMetafieldValue(about?.metadata?.headline) || 'Cuidado centrado en el paciente y la evidencia científica.'
  const philosophy = getMetafieldValue(about?.metadata?.philosophy)
  const portrait = about?.metadata?.portrait
  const stats: CounterStat[] = about?.metadata?.counter_stats || []

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold">
            Sobre mí
          </span>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <h2 className="mt-6 text-3xl md:text-4xl lg:text-5xl font-bold text-accent leading-tight max-w-4xl">
            {headline}
          </h2>
        </AnimatedSection>

        <div className="mt-12 grid lg:grid-cols-2 gap-12 items-center">
          {portrait && (
            <AnimatedSection delay={0.15}>
              <img
                src={`${portrait.imgix_url}?w=1000&h=1100&fit=crop&auto=format,compress`}
                alt="Retrato profesional"
                width={500}
                height={550}
                loading="lazy"
                className="w-full h-[400px] md:h-[480px] object-cover rounded-2xl shadow-soft"
              />
            </AnimatedSection>
          )}

          <AnimatedSection delay={0.2}>
            {philosophy && (
              <p className="text-lg text-gray-text leading-relaxed whitespace-pre-line">{philosophy}</p>
            )}

            {stats.length > 0 && (
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-6">
                {stats.map((stat, i) => (
                  <div key={i} className="glass-card rounded-2xl p-5 shadow-soft">
                    <div className="text-3xl font-extrabold text-primary">
                      <AnimatedCounter value={getMetafieldValue(stat.value)} suffix={getMetafieldValue(stat.suffix)} />
                    </div>
                    <div className="mt-1 text-sm font-medium text-gray-text">{getMetafieldValue(stat.label)}</div>
                  </div>
                ))}
              </div>
            )}
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}