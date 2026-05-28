'use client'

import Link from 'next/link'
import { ShoppingCart, Star } from 'lucide-react'
import { Producto } from '@/types'
import { formatPrecio, calcularDescuento } from '@/lib/utils'
import { useCarrito } from '@/hooks/useCarrito'
import Badge from '@/components/ui/Badge'
import { useState } from 'react'

interface Props {
  producto: Producto
}

export default function TarjetaProducto({ producto }: Props) {
  const agregarItem = useCarrito((s) => s.agregarItem)
  const [agregado, setAgregado] = useState(false)

  const descuento = producto.originalPrice
    ? calcularDescuento(Number(producto.price), Number(producto.originalPrice))
    : null

  const rating = producto.reviews?.length
    ? producto.reviews.reduce((acc, r) => acc + r.rating, 0) / producto.reviews.length
    : null

  const stockBajo = producto.stock > 0 && producto.stock <= 5

  function handleAgregar(e: React.MouseEvent) {
    e.preventDefault()
    agregarItem({
      id: producto.id,
      name: producto.name,
      slug: producto.slug,
      price: Number(producto.price),
      imageUrl: producto.imageUrls[0] || '',
      quantity: 1,
      stock: producto.stock,
    })
    setAgregado(true)
    setTimeout(() => setAgregado(false), 1500)
  }

  return (
    <Link
      href={`/producto/${producto.slug}`}
      className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-gray-200 hover:shadow-lg transition-all duration-200 flex flex-col"
    >
      {/* Imagen */}
      <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <ShoppingCart size={40} className="text-gray-200" />
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {descuento && (
            <Badge variante="danger">−{descuento}%</Badge>
          )}
          {producto.stock === 0 && (
            <Badge variante="neutral">Agotado</Badge>
          )}
          {stockBajo && (
            <Badge variante="warning">Últimas {producto.stock} unidades</Badge>
          )}
        </div>
      </div>

      {/* Contenido */}
      <div className="p-4 flex flex-col flex-1">
        {/* Marca */}
        <p className="text-xs font-medium text-blue-600 mb-1">{producto.brand}</p>

        {/* Nombre */}
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-2 flex-1">
          {producto.name}
        </h3>

        {/* Spec destacada */}
        {producto.specs && (
          <p className="text-xs text-gray-400 mb-3 truncate">
            {Object.values(producto.specs as Record<string, string>).slice(0, 3).join(' · ')}
          </p>
        )}

        {/* Rating */}
        {rating && (
          <div className="flex items-center gap-1 mb-3">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-xs text-gray-500">
              {rating.toFixed(1)} ({producto.reviews?.length})
            </span>
          </div>
        )}

        {/* Precio */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-bold text-gray-900">
            {formatPrecio(Number(producto.price))}
          </span>
          {producto.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrecio(Number(producto.originalPrice))}
            </span>
          )}
        </div>

        {/* Botón agregar al carrito */}
        <button
          onClick={handleAgregar}
          disabled={producto.stock === 0}
          className={`
            w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200
            flex items-center justify-center gap-2
            ${producto.stock === 0
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : agregado
                ? 'bg-green-500 text-white'
                : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]'
            }
          `}
        >
          <ShoppingCart size={15} />
          {producto.stock === 0 ? 'Agotado' : agregado ? '¡Agregado!' : 'Añadir al carrito'}
        </button>
      </div>
    </Link>
  )
}