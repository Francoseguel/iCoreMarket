import Link from 'next/link'
import { Shield, Truck, Wrench, ArrowRight, Zap } from 'lucide-react'
import Boton from '@/components/ui/Boton'

const garantias = [
  { icon: Shield, texto: '30 días de devolución' },
  { icon: Truck, texto: 'Envío asegurado' },
  { icon: Wrench, texto: 'Soporte post-venta' },
  { icon: Zap, texto: 'Garantía de fábrica' },
]

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-blue-950 text-white overflow-hidden">
      {/* Patrón decorativo */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 rounded-full px-4 py-1.5 text-sm text-blue-300 mb-6">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            Equipos con stock disponible hoy
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Equipos tecnológicos
            <span className="block text-blue-400">de nivel profesional</span>
          </h1>

          {/* Subheadline — reducción de riesgo */}
          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8 max-w-2xl">
            Tu inversión respaldada: 30 días de devolución, garantía oficial de fábrica
            y técnicos certificados disponibles después de tu compra.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mb-12">
            <Link href="/categoria/laptops">
              <Boton tamano="lg" className="bg-blue-600 hover:bg-blue-500 text-white border-0">
                Ver laptops <ArrowRight size={18} />
              </Boton>
            </Link>
            <Link href="/categoria/servidores">
              <Boton tamano="lg" variante="outline" className="border-white/30 text-white hover:bg-white/10">
                Ver servidores
              </Boton>
            </Link>
          </div>

          {/* Garantías */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {garantias.map(({ icon: Icon, texto }) => (
              <div key={texto} className="flex items-center gap-2 text-sm text-gray-300">
                <Icon size={16} className="text-blue-400 shrink-0" />
                <span>{texto}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}