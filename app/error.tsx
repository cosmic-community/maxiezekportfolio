'use client'

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6 text-center">
      <h2 className="text-2xl font-bold text-accent mb-4">Algo salió mal</h2>
      <p className="text-gray-text mb-6">No se pudo cargar el contenido. Por favor, intenta nuevamente.</p>
      <button
        onClick={reset}
        className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-colors"
      >
        Reintentar
      </button>
    </div>
  )
}