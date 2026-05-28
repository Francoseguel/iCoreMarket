'use client'

import { X, ShoppingCart, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { useCarrito } from '@/hooks/useCarrito'
import { formatPrecio } from '@/lib/utils'
import Boton from '@/components/ui/Boton'

interface Props {
  abierto: boolean
  onCerrar: () => void
}

export default function DrawerCarrito({ abierto, onCerrar }: Props) {
  const { items, quitarItem, actualizarCantidad, total } = useCarrito()

  if (!abierto) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
        onClick={onCerrar}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 flex flex-col animate-slide-right shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingCart size={20} className="text-gray-700" />
            <h2 className="font-semibold text-gray-900">
              Tu carrito ({items.length})
            </h2>
          </div>
          <button
            onClick={onCerrar}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-4 px-5 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <ShoppingCart size={48} className="text-gray-200" />
              <div>
                <p className="font-medium text-gray-700">Tu carrito está vacío</p>
                <p className="text-sm text-gray-400 mt-1">Agrega productos para continuar</p>
              </div>
              <Boton onClick={onCerrar} variante="outline">
                Seguir comprando
              </Boton>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-16 h-16 bg-gray-200 rounded-lg shrink-0 flex items-center justify-center">
                  <ShoppingCart size={20} className="text-gray-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 line-clamp-2">{item.name}</p>
                  <p className="text-sm font-bold text-blue-600 mt-1">{formatPrecio(item.price)}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => actualizarCantidad(item.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-md border border-gray-300 flex items-center justify-center hover:bg-gray-100 text-gray-600 font-medium"
                    >
                      −
                    </button>
                    <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => actualizarCantidad(item.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-md border border-gray-300 flex items-center justify-center hover:bg-gray-100 text-gray-600 font-medium"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => quitarItem(item.id)}
                  className="p-1.5 hover:bg-red-50 hover:text-red-500 text-gray-400 rounded-lg transition-colors self-start"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer con total y CTA */}
        {items.length > 0 && (
          <div className="border-t border-gray-100 p-5 space-y-3 bg-white">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-bold text-lg text-gray-900">{formatPrecio(total())}</span>
            </div>
            <p className="text-xs text-gray-400">Envío e impuestos calculados en el checkout</p>
            <Link href="/checkout" onClick={onCerrar}>
              <Boton className="w-full" tamano="lg">
                Finalizar compra →
              </Boton>
            </Link>
            <Boton variante="outline" className="w-full" onClick={onCerrar}>
              Seguir comprando
            </Boton>
          </div>
        )}
      </div>
    </>
  )
}