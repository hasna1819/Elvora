/**
 * Shop Page – browse all products with search, filter, and sort
 */
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductGrid from '../components/products/ProductGrid'
import ProductFilters from '../components/products/ProductFilters'
import { productsAPI } from '../services/api'
import { SlidersHorizontal } from 'lucide-react'

export default function Shop() {
  const [searchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    season: searchParams.get('season') || '',
    category: searchParams.get('category') || '',
    sort: searchParams.get('sort') || 'newest',
  })

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      try {
        const params = {}
        if (filters.search) params.search = filters.search
        if (filters.season) params.season = filters.season
        if (filters.category) params.category = filters.category
        if (filters.sort) params.sort = filters.sort

        const { data } = await productsAPI.getAll(params)
        setProducts(data.products)
      } catch {
        setProducts([])
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [filters])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-brand dark:text-white mb-2">
          Shop All
        </h1>
        <p className="text-neutral-500 text-sm">
          {products.length} products found
        </p>
      </div>

      <div className="flex gap-8">
        {/* Sidebar filters – desktop */}
        <aside className="hidden lg:block w-64 shrink-0">
          <ProductFilters filters={filters} setFilters={setFilters} />
        </aside>

        {/* Main content */}
        <div className="flex-1">
          {/* Mobile filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center gap-2 mb-4 px-4 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg text-sm"
          >
            <SlidersHorizontal size={16} /> Filters
          </button>

          {showFilters && (
            <div className="lg:hidden mb-6 p-4 border border-neutral-200 dark:border-neutral-700 rounded-xl">
              <ProductFilters filters={filters} setFilters={setFilters} />
            </div>
          )}

          <ProductGrid products={products} loading={loading} />
        </div>
      </div>
    </div>
  )
}
