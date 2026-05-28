export interface Producto {
  id: string
  name: string
  slug: string
  description: string
  price: number
  originalPrice?: number
  stock: number
  sku: string
  brand: string
  imageUrls: string[]
  specs: Record<string, string>
  isActive: boolean
  categoryId: string
  category: Categoria
  reviews?: Resena[]
  createdAt: Date
  updatedAt: Date
}

export interface Categoria {
  id: string
  name: string
  slug: string
  description?: string
  imageUrl?: string
  _count?: { products: number }
}

export interface Resena {
  id: string
  rating: number
  comment: string
  verified: boolean
  customerName: string
  createdAt: Date
}

export interface ItemCarrito {
  id: string
  name: string
  slug: string
  price: number
  imageUrl: string
  quantity: number
  stock: number
}

export interface EstadoCarrito {
  items: ItemCarrito[]
  total: number
  cantidad: number
}