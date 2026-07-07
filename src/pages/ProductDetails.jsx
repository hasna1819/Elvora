/**
 * Product Details Page – single product view with reviews, add to cart
 */
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Heart, ShoppingBag, Star, Minus, Plus } from 'lucide-react'
import { productsAPI, reviewsAPI } from '../services/api'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'
import { useAuth } from '../context/AuthContext'
import Loader from '../components/common/Loader'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [size, setSize] = useState('M')
  const [reviewText, setReviewText] = useState('')
  const [reviewRating, setReviewRating] = useState(5)

  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { showToast } = useToast()
  const { user } = useAuth()

  const sizes = ['XS', 'S', 'M', 'L', 'XL']

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const [productRes, reviewsRes] = await Promise.all([
          productsAPI.getById(id),
          reviewsAPI.getByProduct(id),
        ])
        setProduct(productRes.data.product)
        setReviews(reviewsRes.data.reviews)
      } catch {
        showToast('Product not found', 'error')
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  const handleAddToCart = () => {
    addToCart(product, quantity, size)
    showToast(`${product.name} added to cart`)
  }

  const handleSubmitReview = async (e) => {
    e.preventDefault()
    if (!user) {
      showToast('Please login to leave a review', 'error')
      return
    }
    try {
      const { data } = await reviewsAPI.create({
        productId: id,
        rating: reviewRating,
        comment: reviewText,
      })
      setReviews((prev) => [data.review, ...prev])
      setReviewText('')
      showToast('Review submitted!')
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to submit review', 'error')
    }
  }

  if (loading) return <Loader size="lg" />
  if (!product) {
    return (
      <div className="text-center py-20">
        <p className="text-neutral-400 text-lg">Product not found</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="aspect-square rounded-2xl overflow-hidden bg-warm dark:bg-neutral-800">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Info */}
        <div>
          <p className="text-xs uppercase tracking-wider text-neutral-400 mb-2">
            {product.category} · {product.season}
          </p>
          <h1 className="font-display text-3xl font-semibold text-brand dark:text-white mb-4">
            {product.name}
          </h1>

          {product.rating > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < Math.round(product.rating) ? 'text-accent fill-accent' : 'text-neutral-200'}
                  />
                ))}
              </div>
              <span className="text-sm text-neutral-400">
                {product.rating.toFixed(1)} ({reviews.length} reviews)
              </span>
            </div>
          )}

          <p className="text-2xl font-semibold text-brand dark:text-white mb-6">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Size selector */}
          <div className="mb-6">
            <p className="text-xs uppercase tracking-wider text-neutral-500 mb-3">Size</p>
            <div className="flex gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`w-10 h-10 text-sm rounded-lg border transition-colors ${
                    size === s
                      ? 'bg-brand text-white border-brand'
                      : 'border-neutral-200 dark:border-neutral-700 hover:border-accent'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-8">
            <p className="text-xs uppercase tracking-wider text-neutral-500 mb-3">Quantity</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 flex items-center justify-center border border-neutral-200 dark:border-neutral-700 rounded-lg"
              >
                <Minus size={14} />
              </button>
              <span className="text-sm font-medium w-8 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 flex items-center justify-center border border-neutral-200 dark:border-neutral-700 rounded-lg"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-brand text-white text-sm font-medium rounded-lg hover:bg-accent transition-colors"
            >
              <ShoppingBag size={18} /> Add to Cart
            </button>
            <button
              onClick={() => {
                toggleWishlist(product)
                showToast(isInWishlist(product._id) ? 'Removed from wishlist' : 'Added to wishlist')
              }}
              className={`p-3 border rounded-lg transition-colors ${
                isInWishlist(product._id)
                  ? 'border-red-200 text-red-500 bg-red-50'
                  : 'border-neutral-200 dark:border-neutral-700 hover:border-accent'
              }`}
            >
              <Heart size={18} fill={isInWishlist(product._id) ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-16 border-t border-neutral-100 dark:border-neutral-800 pt-12">
        <h2 className="font-display text-2xl font-semibold mb-8">Customer Reviews</h2>

        {/* Review form */}
        {user && (
          <form onSubmit={handleSubmitReview} className="mb-8 p-6 bg-warm dark:bg-neutral-900 rounded-xl">
            <div className="flex gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setReviewRating(r)}
                >
                  <Star
                    size={20}
                    className={r <= reviewRating ? 'text-accent fill-accent' : 'text-neutral-300'}
                  />
                </button>
              ))}
            </div>
            <textarea
              required
              placeholder="Write your review..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              className="w-full px-4 py-3 border border-neutral-200 dark:border-neutral-700 rounded-lg text-sm bg-white dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-accent/30 mb-3"
              rows={3}
            />
            <button
              type="submit"
              className="px-6 py-2 bg-brand text-white text-sm rounded-lg hover:bg-accent transition-colors"
            >
              Submit Review
            </button>
          </form>
        )}

        {/* Review list */}
        {reviews.length === 0 ? (
          <p className="text-neutral-400 text-sm">No reviews yet. Be the first!</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review._id} className="p-4 border border-neutral-100 dark:border-neutral-800 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className={i < review.rating ? 'text-accent fill-accent' : 'text-neutral-200'}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium">{review.user?.name}</span>
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-300">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
