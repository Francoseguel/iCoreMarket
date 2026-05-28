'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { ShoppingCart, Search, Menu, X, Cpu, ChevronDown } from 'lucide-react'
import { useCarrito } from '@/hooks/useCarrito'
import { cn } from '@/lib/utils'
import DrawerCarrito from '@/components/carrito/DrawerCarrito'

const categorias = [
  { nombre: 'Laptops', slug: 'laptops' },
  { nombre: 'Componentes', slug: 'componentes' },
  { nombre: 'Servidores', slug: 'servidores' },
  { nombre: 'Gadgets', slug: 'gadgets' },
]

export default function Header() {
  const [busqueda, setBusqueda] = useState('')
  const [resultados, setResultados] = useState<any[]>([])
  const [buscando, setBuscando] = useState(false)
  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [menuMovil, setMenuMovil] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const busquedaRef = useRef<HTMLDivElement>(null)
  const cantidad = useCarrito((s) => s.cantidad())

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handler = setTimeout(async () => {
      if (busqueda.length < 2) { setResultados([]); return }
      setBuscando(true)
      try {
        const res = await fetch(`/api/busqueda?q=${encodeURIComponent(busqueda)}`)
        const data = await res.json()
        setResultados(data.productos || [])
      } catch {
        setResultados([])
      } finally {
        setBuscando(false)
      }
    }, 300)
    return () => clearTimeout(handler)
  }, [busqueda])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (busquedaRef.current && !busquedaRef.current.contains(e.target as Node)) {
        setResultados([])
        setBusqueda('')
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <>
      {/* Barra de anuncio */}
      <div className="bg-gray-900 text-white text-xs py-2 text-center px-4">
        <span className="hidden sm:inline">🚚 Envío gratis en compras mayores a $500.000 · </span>
        <span>✓ Garantía oficial de fábrica · </span>
        <span>🛠 Soporte técnico post-venta</span>
      </div>

      {/* Header principal */}
      <header className={cn(
        'sticky top-0 z-50 bg-white border-b border-gray-200 transition-shadow duration-200',
        scrolled && 'shadow-md'
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4 h-16">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Cpu size={18} className="text-white" />
              </div>
              <span className="font-bold text-lg text-gray-900 hidden sm:block">
                icore<span className="text-blue-600">market</span>
              </span>
            </Link>

            {/* Barra de búsqueda */}
            <div ref={busquedaRef} className="flex-1 max-w-2xl relative">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  placeholder="Buscar laptops, servidores, componentes..."
                  className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all"
                />
                {buscando && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                )}
              </div>

              {/* Dropdown de resultados */}
              {resultados.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden animate-fade-in">
                  {resultados.map((p) => (
                    <Link
                      key={p.id}
                      href={`/producto/${p.slug}`}
                      onClick={() => { setResultados([]); setBusqueda('') }}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0"
                    >
                      <div className="w-10 h-10 bg-gray-100 rounded-md flex items-center justify-center shrink-0">
                        <Cpu size={16} className="text-gray-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{p.name}</p>
                        <p className="text-xs text-gray-500">{p.brand} · {p.category?.name}</p>
                      </div>
                      <p className="text-sm font-semibold text-blue-600 shrink-0">
                        ${Number(p.price).toLocaleString('es-CO')}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Acciones */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setCarritoAbierto(true)}
                className="relative flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Abrir carrito"
              >
                <ShoppingCart size={20} className="text-gray-700" />
                {cantidad > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {cantidad > 9 ? '9+' : cantidad}
                  </span>
                )}
                <span className="hidden md:block text-sm font-medium text-gray-700">Carrito</span>
              </button>

              <button
                onClick={() => setMenuMovil(!menuMovil)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Menú"
              >
                {menuMovil ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Navegación de categorías — desktop */}
          <nav className="hidden md:flex items-center gap-1 pb-2">
            {categorias.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categoria/${cat.slug}`}
                className="px-3 py-1.5 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
              >
                {cat.nombre}
              </Link>
            ))}
          </nav>
        </div>

        {/* Menú móvil */}
        {menuMovil && (
          <div className="md:hidden border-t border-gray-100 bg-white animate-fade-in">
            {categorias.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categoria/${cat.slug}`}
                onClick={() => setMenuMovil(false)}
                className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100"
              >
                {cat.nombre}
              </Link>
            ))}
          </div>
        )}
      </header>

      <DrawerCarrito abierto={carritoAbierto} onCerrar={() => setCarritoAbierto(false)} />
    </>
  )
}