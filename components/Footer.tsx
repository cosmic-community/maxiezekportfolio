import { getMetafieldValue } from '@/lib/cosmic'
import type { SiteSettings } from '@/types'

export default function Footer({ settings }: { settings: SiteSettings | null }) {
  const name = getMetafieldValue(settings?.metadata?.practitioner_name) || 'Maxi Ezek'
  const email = getMetafieldValue(settings?.metadata?.email)
  const whatsapp = getMetafieldValue(settings?.metadata?.whatsapp_number)
  const privacy = getMetafieldValue(settings?.metadata?.privacy_policy)
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-black/5 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 font-bold text-lg text-accent">
          <span className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white text-base">🩺</span>
          {name}
        </div>

        <div className="flex flex-col items-center gap-1 text-sm text-gray-text">
          {email && <span>{email}</span>}
          {whatsapp && <span>{whatsapp}</span>}
        </div>

        <div className="flex flex-col items-center md:items-end gap-1 text-sm text-gray-text">
          <span>© {year} {name}. Todos los derechos reservados.</span>
          {privacy && (
            <a href="#contact" className="hover:text-primary transition-colors">
              Política de privacidad
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}