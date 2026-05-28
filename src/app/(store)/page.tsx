import Hero from '@/components/home/Hero'
import CategoriaGrid from '@/components/home/CategoriaGrid'
import ProductosDestacados from '@/components/home/ProductosDestacados'
import BannerConfianza from '@/components/home/BannerConfianza'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoriaGrid />
      <BannerConfianza />
      <ProductosDestacados />
    </>
  )
}