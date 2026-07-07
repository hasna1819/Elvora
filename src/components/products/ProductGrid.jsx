/**
 * ProductGrid – displays a responsive grid of ProductCards
 */
import ProductCard from './ProductCard'
import Loader from '../common/Loader'

export default function ProductGrid({ products, loading }) {
  if (loading) return <Loader />

  if (!products?.length) {
    return (
      <div className="text-center py-16">
        <p className="text-neutral-400 text-lg">No products found</p>
        <p className="text-neutral-300 text-sm mt-2">Try adjusting your filters</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  )
}
