import { getMetafieldValue } from '@/lib/cosmic'
import type { SiteSettings, SocialLink } from '@/types'
import AnimatedSection from '@/components/AnimatedSection'

export default function Contact({ settings }: { settings: SiteSettings | null }) {
  const whatsapp = getMetafieldValue(settings?.metadata?.whatsapp_number)
  const email = getMetafieldValue(settings?.metadata?.email)
  const address = getMetafieldValue(settings?.metadata?.office_address)
  const mapsUrl = getMetafieldValue(settings?.metadata?.google_maps_embed_url)
  const officeHours = getMetafieldValue(settings?.metadata?.office_hours)
  const socialLinks: SocialLink[] = settings?.metadata?.social_links || []
  const waLink = whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g, '')}` : '#'

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-sm font-semibold">
            Contacto
          </span>
          <h2 className="mt-6 text-3xl md:text-4xl lg:text-5xl font-bold text-accent">
            Reservá tu consulta
          </h2>
        </AnimatedSection>

        <div className="mt-14 grid lg:grid-cols-2 gap-8">
          <AnimatedSection>
            <div className="glass-card rounded-2xl p-8 shadow-soft h-full flex flex-col gap-6">
              {whatsapp && (
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-primary text-white font-semibold rounded-xl shadow-card hover:bg-primary-dark transition-all hover:scale-[1.02]"
                >
                  <span className="text-xl">💬</span> Escribir por WhatsApp
                </a>
              )}

              {email && (
                <div>
                  <div className="text-sm font-semibold text-primary">Email</div>
                  <a href={`mailto:${email}`} className="text-gray-text hover:text-primary transition-colors">
                    {email}
                  </a>
                </div>
              )}

              {address && (
                <div>
                  <div className="text-sm font-semibold text-primary">Dirección</div>
                  <p className="text-gray-text">{address}</p>
                </div>
              )}

              {officeHours && (
                <div>
                  <div className="text-sm font-semibold text-primary">Horarios</div>
                  <p className="text-gray-text whitespace-pre-line">{officeHours}</p>
                </div>
              )}

              {socialLinks.length > 0 && (
                <div className="flex gap-3 flex-wrap">
                  {socialLinks.map((s, i) => {
                    const url = getMetafieldValue(s.url)
                    const platform = getMetafieldValue(s.platform)
                    if (!url) return null
                    return (
                      <a
                        key={i}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-white border border-black/10 text-sm font-medium text-accent hover:border-primary hover:text-primary transition-all"
                      >
                        {platform || 'Red social'}
                      </a>
                    )
                  })}
                </div>
              )}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="rounded-2xl overflow-hidden shadow-soft h-full min-h-[360px] bg-light-gray">
              {mapsUrl ? (
                <iframe
                  src={mapsUrl}
                  className="w-full h-full min-h-[360px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación del consultorio"
                />
              ) : (
                <div className="w-full h-full min-h-[360px] flex items-center justify-center text-gray-text">
                  Mapa no disponible
                </div>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}