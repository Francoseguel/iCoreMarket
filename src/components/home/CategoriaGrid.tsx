import Link from 'next/link'
import { Laptop, Cpu, Server, Zap } from 'lucide-react'

const categorias = [
  {
    nombre: 'Laptops',
    slug: 'laptops',
    descripcion: 'Empresariales y alto rendimiento',
    icon: Laptop,
    color: 'bg-blue-50 text-blue-600 group-hover:bg-blue-100',
    productos: '142 productos',
  },
  {
    nombre: 'Componentes',
    slug: 'componentes',
    descripcion: 'RAM, CPUs, GPUs, almacenamiento',
    icon: Cpu,
    color: 'bg-purple-50 text-purple-600 group-hover:bg-purple-100',
    productos: '318 productos',
  },
  {
    nombre: 'Servidores',
    slug: 'servidores',
    descripcion: 'Rack, torre y soluciones de red',
    icon: Server,
    color: 'bg-gray-50 text-gray-600 group-hover:bg-gray-100',
    productos: '67 productos',
  },
  {
    nombre: 'Gadgets',
    slug: 'gadgets',
    descripcion: 'Periféricos y accesorios pro',
    icon: Zap,
    color: 'bg-amber-50 text-amber-600 group-hover:bg-amber-100',
    productos: '204 productos',
  },
]

export default function CategoriaGrid() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Categorías</h2>
          <p className="text-gray-500 text-sm mt-1">Encuentra exactamente lo que necesitas</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {categorias.map((cat) => {
          const Icon = cat.icon
          return (
            <Link
              key={cat.slug}
              href={`/categoria/${cat.slug}`}
              className="group p-5 bg-white border border-gray-100 rounded-2xl hover:border-gray-200 hover:shadow-md transition-all duration-200"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${cat.color}`}>
                <Icon size={24} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{cat.nombre}</h3>
              <p className="text-sm text-gray-500 mb-3">{cat.descripcion}</p>
              <p className="text-xs text-blue-600 font-medium">{cat.productos}</p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}