/**
 * Home Page – landing page with hero, collections, featured products, etc.
 */
import { useState, useEffect } from 'react'
import HeroBanner from '../components/home/HeroBanner'
import CollectionBanner from '../components/home/CollectionBanner'
import SectionHeader from '../components/home/SectionHeader'
import CustomerReviews from '../components/home/CustomerReviews'
import Newsletter from '../components/home/Newsletter'
import ProductGrid from '../components/products/ProductGrid'
import { productsAPI } from '../services/api'

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [newArrivals, setNewArrivals] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const [featuredRes, newRes] = await Promise.all([
          productsAPI.getAll({ featured: true, limit: 4 }),
          productsAPI.getAll({ isNewArrival: true, limit: 4 }),
        ])
        setFeatured(featuredRes.data.products)
        setNewArrivals(newRes.data.products)
      } catch {
        // Backend may not be running yet – show empty state gracefully
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  return (
    <>
      <HeroBanner />

      {/* Collection Banners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CollectionBanner season="summer" />
          <CollectionBanner season="winter" />
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <SectionHeader
          title="Featured Products"
          subtitle="Curated Picks"
          linkTo="/shop"
        />
        <ProductGrid products={featured} loading={loading} />
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 bg-warm dark:bg-neutral-900 rounded-2xl">
        <SectionHeader
          title="New Arrivals"
          subtitle="Just Dropped"
          linkTo="/shop?sort=newest"
        />
        <ProductGrid products={newArrivals} loading={loading} />
      </section>

      <CustomerReviews />
      <Newsletter />
    </>
  )
}
