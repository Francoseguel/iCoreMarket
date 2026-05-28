import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const producto = await prisma.product.findUnique({
    where: { slug: params.slug },
    select: { stock: true }
  })

  if (!producto) {
    return NextResponse.json({ stock: 0 }, { status: 404 })
  }

  return NextResponse.json({ stock: producto.stock })
}