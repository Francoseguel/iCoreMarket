import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const categoria = searchParams.get('categoria')
  const marca = searchParams.get('marca')
  const precioMin = searchParams.get('precioMin')
  const precioMax = searchParams.get('precioMax')
  const orden = searchParams.get('orden') || 'recientes'
  const soloStock = searchParams.get('soloStock') === 'true'
  const destacados = searchParams.get('destacados') === 'true'

  const where: any = { isActive: true }

  if (categoria) {
    where.category = { slug: categoria }
  }
  if (marca) {
    where.brand = { in: marca.split(',') }
  }
  if (precioMin || precioMax) {
    where.price = {}
    if (precioMin) where.price.gte = Number(precioMin)
    if (precioMax) where.price.lte = Number(precioMax)
  }
  if (soloStock) {
    where.stock = { gt: 0 }
  }

  const orderBy: any =
    orden === 'precio-asc' ? { price: 'asc' }
    : orden === 'precio-desc' ? { price: 'desc' }
    : { createdAt: 'desc' }

  const productos = await prisma.product.findMany({
    where,
    include: {
      category: { select: { name: true, slug: true } },
      reviews: { select: { rating: true } },
    },
    orderBy,
    take: destacados ? 8 : 48,
  })

  return NextResponse.json({ productos })
}