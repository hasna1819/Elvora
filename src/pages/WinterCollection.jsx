/**
 * Winter Collection Page – shows all winter products
 */
import { useState, useEffect } from 'react'
import ProductGrid from '../components/products/ProductGrid'
import { productsAPI } from '../services/api'
import { WINTER_CATEGORIES } from '../constants/categories'

export default function WinterCollection() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('')

  useEffect(() => {
    const fetch = async () => {
      setLoading(true)
      try {
        const params = { season: 'winter' }
        if (category) params.category = category
        const { data } = await productsAPI.getAll(params)
        setProducts(data.products)
      } catch {
        setProducts([])
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [category])

  return (
    <div>
      {/* Hero */}
      <div className="relative h-[300px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=1600&q=80"
          alt="Winter"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-winter/30" />
        <div className="relative text-center text-white">
          <p className="text-sm uppercase tracking-[0.3em] mb-2">Collection</p>
          <h1 className="font-display text-4xl font-semibold">Winter Essentials</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setCategory('')}
            className={`px-4 py-1.5 text-xs rounded-full border transition-colors ${
              !category ? 'bg-winter text-white border-winter' : 'border-neutral-200 hover:border-winter'
            }`}
          >
            All
          </button>
          {WINTER_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 text-xs rounded-full border transition-colors ${
                category === cat ? 'bg-winter text-white border-winter' : 'border-neutral-200 hover:border-winter'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <ProductGrid products={products} loading={loading} />
      </div>
    </div>
  )
}
