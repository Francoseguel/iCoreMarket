import { Shield, RefreshCw, Headphones, Award, CreditCard, Truck } from 'lucide-react'

const items = [
  {
    icon: Shield,
    titulo: 'Pago 100% seguro',
    descripcion: 'Tus datos protegidos con cifrado SSL',
  },
  {
    icon: RefreshCw,
    titulo: '30 días de devolución',
    descripcion: 'Sin preguntas, sin formularios complicados',
  },
  {
    icon: Headphones,
    titulo: 'Soporte técnico',
    descripcion: 'Ingenieros certificados post-venta',
  },
  {
    icon: Award,
    titulo: 'Garantía de fábrica',
    descripcion: 'Oficial del fabricante incluida',
  },
  {
    icon: CreditCard,
    titulo: 'Cuotas sin interés',
    descripcion: 'Hasta 12 cuotas con tu tarjeta',
  },
  {
    icon: Truck,
    titulo: 'Envío asegurado',
    descripcion: 'Seguimiento en tiempo real',
  },
]

export default function BannerConfianza() {
  return (
    <section className="bg-gray-50 border-y border-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {items.map(({ icon: Icon, titulo, descripcion }) => (
            <div key={titulo} className="flex flex-col items-center text-center gap-2">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Icon size={20} className="text-blue-600" />
              </div>
              <p className="text-sm font-semibold text-gray-900">{titulo}</p>
              <p className="text-xs text-gray-500 leading-snug">{descripcion}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}