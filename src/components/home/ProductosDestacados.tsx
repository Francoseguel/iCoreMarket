'use client'

import { useEffect, useState } from 'react'
import TarjetaProducto from '@/components/catalogo/TarjetaProducto'
import Cargando from '@/components/ui/Cargando'
import { Producto } from '@/types'

export default function ProductosDestacados() {
  const [productos, setProductos] = useState<Producto[]>([])
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    fetch('/api/productos?destacados=true')
      .then((r) => r.json())
      .then((d) => setProductos(d.productos || []))
      .finally(() => setCargando(false))
  }, [])

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Productos destacados</h2>
          <p className="text-gray-500 text-sm mt-1">Los más buscados esta semana</p>
        </div>
      </div>

      {cargando ? (
        <Cargando texto="Cargando productos..." />
      ) : productos.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p>No hay productos disponibles aún.</p>
          <p className="text-sm mt-1">Corre el seed para agregar productos de prueba.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {productos.map((producto) => (
            <TarjetaProducto key={producto.id} producto={producto} />
          ))}
        </div>
      )}
    </section>
  )
}