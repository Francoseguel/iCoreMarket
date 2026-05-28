import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q') || ''

  if (q.length < 2) {
    return NextResponse.json({ productos: [] })
  }

  const productos = await prisma.product.findMany({
    where: {
      isActive: true,
      OR: [
        { name: { contains: q, mode: 'insensitive' } },
        { brand: { contains: q, mode: 'insensitive' } },
        { sku: { contains: q, mode: 'insensitive' } },
      ],
    },
    include: { category: { select: { name: true } } },
    take: 6,
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json({ productos })
}