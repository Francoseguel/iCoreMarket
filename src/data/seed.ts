import { prisma } from '@/lib/prisma'

async function main() {
  // Categorías
  const laptops = await prisma.category.upsert({
    where: { slug: 'laptops' },
    update: {},
    create: {
      name: 'Laptops',
      slug: 'laptops',
      description: 'Laptops empresariales y de alto rendimiento',
      imageUrl: '/images/categorias/laptops.webp',
    },
  })

  const componentes = await prisma.category.upsert({
    where: { slug: 'componentes' },
    update: {},
    create: {
      name: 'Componentes',
      slug: 'componentes',
      description: 'Hardware y componentes para ensamble',
      imageUrl: '/images/categorias/componentes.webp',
    },
  })

  const servidores = await prisma.category.upsert({
    where: { slug: 'servidores' },
    update: {},
    create: {
      name: 'Servidores',
      slug: 'servidores',
      description: 'Servidores y equipos de red empresarial',
      imageUrl: '/images/categorias/servidores.webp',
    },
  })

  // Productos de prueba
  await prisma.product.upsert({
    where: { slug: 'dell-latitude-5540-core-i7-16gb-512gb' },
    update: {},
    create: {
      name: 'Dell Latitude 5540 Core i7',
      slug: 'dell-latitude-5540-core-i7-16gb-512gb',
      description: 'Laptop empresarial de alto rendimiento con procesador Intel Core i7 de 13a generación, ideal para profesionales exigentes.',
      price: 4500000,
      originalPrice: 5200000,
      stock: 8,
      sku: 'DL-5540-I7-16-512',
      brand: 'Dell',
      imageUrls: ['/images/productos/dell-latitude-5540.webp'],
      specs: {
        procesador: 'Intel Core i7-1365U',
        ram: '16GB DDR4',
        almacenamiento: '512GB SSD NVMe',
        pantalla: '15.6" FHD 1920x1080',
        so: 'Windows 11 Pro',
        bateria: '54Wh hasta 12 horas',
        peso: '1.78 kg',
      },
      isActive: true,
      categoryId: laptops.id,
    },
  })

  await prisma.product.upsert({
    where: { slug: 'lenovo-thinkpad-t14-ryzen-7-32gb-1tb' },
    update: {},
    create: {
      name: 'Lenovo ThinkPad T14 Ryzen 7',
      slug: 'lenovo-thinkpad-t14-ryzen-7-32gb-1tb',
      description: 'ThinkPad con AMD Ryzen 7, perfecto para desarrollo y análisis de datos con 32GB de RAM.',
      price: 5800000,
      originalPrice: 6500000,
      stock: 4,
      sku: 'LN-T14-R7-32-1T',
      brand: 'Lenovo',
      imageUrls: ['/images/productos/lenovo-thinkpad-t14.webp'],
      specs: {
        procesador: 'AMD Ryzen 7 PRO 7840U',
        ram: '32GB DDR5',
        almacenamiento: '1TB SSD NVMe',
        pantalla: '14" WUXGA IPS',
        so: 'Windows 11 Pro',
        bateria: '57Wh hasta 14 horas',
        peso: '1.37 kg',
      },
      isActive: true,
      categoryId: laptops.id,
    },
  })

  await prisma.product.upsert({
    where: { slug: 'hp-proliant-dl380-gen10-xeon-silver' },
    update: {},
    create: {
      name: 'HP ProLiant DL380 Gen10',
      slug: 'hp-proliant-dl380-gen10-xeon-silver',
      description: 'Servidor rack 2U con Intel Xeon Silver, ideal para cargas de trabajo empresariales críticas.',
      price: 28000000,
      originalPrice: 32000000,
      stock: 3,
      sku: 'HP-DL380-G10-XS',
      brand: 'HP',
      imageUrls: ['/images/productos/hp-proliant-dl380.webp'],
      specs: {
        procesador: 'Intel Xeon Silver 4214R',
        ram: '64GB DDR4 ECC',
        almacenamiento: '4x 1.2TB SAS 10K',
        formFactor: 'Rack 2U',
        puertos: '4x GbE + 2x 10GbE',
        fuente: 'Redundante 800W',
        raid: 'Smart Array P408i-a',
      },
      isActive: true,
      categoryId: servidores.id,
    },
  })

  console.log('✅ Seed completado — categorías y productos de prueba creados')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })