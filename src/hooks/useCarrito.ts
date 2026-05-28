'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { ItemCarrito } from '@/types'

interface CarritoStore {
  items: ItemCarrito[]
  agregarItem: (item: ItemCarrito) => void
  quitarItem: (id: string) => void
  actualizarCantidad: (id: string, cantidad: number) => void
  vaciarCarrito: () => void
  total: () => number
  cantidad: () => number
}

export const useCarrito = create<CarritoStore>()(
  persist(
    (set, get) => ({
      items: [],

      agregarItem: (nuevoItem) => {
        const items = get().items
        const existe = items.find((i) => i.id === nuevoItem.id)
        if (existe) {
          set({
            items: items.map((i) =>
              i.id === nuevoItem.id
                ? { ...i, quantity: Math.min(i.quantity + 1, i.stock) }
                : i
            ),
          })
        } else {
          set({ items: [...items, { ...nuevoItem, quantity: 1 }] })
        }
      },

      quitarItem: (id) =>
        set({ items: get().items.filter((i) => i.id !== id) }),

      actualizarCantidad: (id, cantidad) => {
        if (cantidad < 1) return
        set({
          items: get().items.map((i) =>
            i.id === id ? { ...i, quantity: Math.min(cantidad, i.stock) } : i
          ),
        })
      },

      vaciarCarrito: () => set({ items: [] }),

      total: () =>
        get().items.reduce((acc, i) => acc + i.price * i.quantity, 0),

      cantidad: () =>
        get().items.reduce((acc, i) => acc + i.quantity, 0),
    }),
    { name: 'carrito-icoremarket' }
  )
)