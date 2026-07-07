/**
 * Wishlist Page – saved favorite products
 */
import { Link } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()
  const { showToast } = useToast()

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <Heart size={48} className="mx-auto text-neutral-300 mb-4" />
        <h1 className="font-display text-3xl font-semibold mb-4">Your Wishlist is Empty</h1>
        <p className="text-neutral-500 mb-8">Save items you love for later.</p>
        <Link
          to="/shop"
          className="inline-block px-6 py-3 bg-brand text-white text-sm font-medium rounded-lg hover:bg-accent transition-colors"
        >
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display text-3xl font-semibold mb-8">
        Wishlist ({wishlist.length})
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlist.map((item) => (
          <div
            key={item._id}
            className="flex gap-4 p-4 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-100 dark:border-neutral-800"
          >
            <Link to={`/product/${item._id}`} className="shrink-0">
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg"
              />
            </Link>
            <div className="flex-1">
              <Link to={`/product/${item._id}`}>
                <h3 className="font-medium text-sm hover:text-accent transition-colors">
                  {item.name}
                </h3>
              </Link>
              <p className="text-xs text-neutral-400 mt-1">{item.category}</p>
              <p className="font-semibold mt-2">${item.price.toFixed(2)}</p>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => {
                    addToCart(item)
                    showToast('Added to cart')
                  }}
                  className="flex items-center gap-1 px-3 py-1.5 bg-brand text-white text-xs rounded-lg hover:bg-accent transition-colors"
                >
                  <ShoppingBag size={12} /> Add to Cart
                </button>
                <button
                  onClick={() => {
                    removeFromWishlist(item._id)
                    showToast('Removed from wishlist')
                  }}
                  className="p-1.5 text-neutral-400 hover:text-red-500 transition-colors"
                >
                  <Heart size={14} fill="currentColor" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
