/**
 * ProductCard – reusable card for displaying a product in grids
 * Shows image, name, price, season badge, and quick actions
 */
import { Link } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'
import { useWishlist } from '../../context/WishlistContext'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'

export default function ProductCard({ product }) {
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { addToCart } = useCart()
  const { showToast } = useToast()

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product)
    showToast(`${product.name} added to cart`)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    toggleWishlist(product)
    showToast(
      isInWishlist(product._id)
        ? 'Removed from wishlist'
        : 'Added to wishlist'
    )
  }

  return (
    <Link
      to={`/product/${product._id}`}
      className="group block bg-white dark:bg-neutral-900 rounded-xl overflow-hidden border border-neutral-100 dark:border-neutral-800 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
    >
      {/* Product Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-warm dark:bg-neutral-800">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Season badge */}
        <span
          className={`absolute top-3 left-3 px-2.5 py-1 text-xs font-medium uppercase tracking-wider rounded-full text-white ${
            product.season === 'summer' ? 'bg-summer' : 'bg-winter'
          }`}
        >
          {product.season}
        </span>
        {/* Quick action buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleWishlist}
            className={`p-2 rounded-full bg-white/90 shadow-sm hover:bg-white transition-colors ${
              isInWishlist(product._id) ? 'text-red-500' : 'text-brand'
            }`}
          >
            <Heart size={16} fill={isInWishlist(product._id) ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={handleAddToCart}
            className="p-2 rounded-full bg-white/90 shadow-sm hover:bg-white text-brand transition-colors"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
        {/* New arrival badge */}
        {product.isNewArrival && (
          <span className="absolute bottom-3 left-3 px-2.5 py-1 text-xs font-medium bg-brand text-white rounded-full">
            New
          </span>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <p className="text-xs text-neutral-400 uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <h3 className="font-medium text-sm mb-2 line-clamp-1 group-hover:text-accent transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <p className="font-semibold text-brand dark:text-white">
            ${product.price.toFixed(2)}
          </p>
          {product.rating > 0 && (
            <p className="text-xs text-neutral-400">
              ★ {product.rating.toFixed(1)}
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}
