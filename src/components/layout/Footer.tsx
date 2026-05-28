import Link from 'next/link'
import { Cpu, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Cpu size={18} className="text-white" />
              </div>
              <span className="font-bold text-white text-lg">
                icore<span className="text-blue-400">market</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Equipos tecnológicos de nivel profesional con garantía real y soporte técnico post-venta.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-blue-400 shrink-0" />
                <span>soporte@icoremarket.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-blue-400 shrink-0" />
                <span>+57 300 000 0000</span>
              </div>
            </div>
          </div>

          {/* Categorías */}
          <div>
            <h3 className="font-semibold text-white mb-4">Categorías</h3>
            <ul className="space-y-2 text-sm">
              {['Laptops', 'Componentes', 'Servidores', 'Gadgets'].map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/categoria/${cat.toLowerCase()}`}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Soporte */}
          <div>
            <h3 className="font-semibold text-white mb-4">Soporte</h3>
            <ul className="space-y-2 text-sm">
              {[
                ['Política de devoluciones', '/devoluciones'],
                ['Garantías', '/garantias'],
                ['Soporte técnico', '/soporte'],
                ['Seguimiento de pedido', '/seguimiento'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-blue-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Confianza */}
          <div>
            <h3 className="font-semibold text-white mb-4">Tu compra protegida</h3>
            <ul className="space-y-3 text-sm">
              {[
                '✓ 30 días de devolución',
                '✓ Garantía oficial de fábrica',
                '✓ Pago 100% seguro',
                '✓ Soporte técnico post-venta',
                '✓ Envío asegurado',
              ].map((item) => (
                <li key={item} className="text-green-400">{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} icoremarket. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <Link href="/privacidad" className="hover:text-gray-300 transition-colors">Privacidad</Link>
            <Link href="/terminos" className="hover:text-gray-300 transition-colors">Términos</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}