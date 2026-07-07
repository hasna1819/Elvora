/**
 * Checkout Page – place an order from cart items
 */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { ordersAPI } from '../services/api'

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const [shipping, setShipping] = useState({
    fullName: user?.name || '',
    address: user?.address || '',
    city: '',
    zipCode: '',
    phone: user?.phone || '',
  })

  const shippingCost = cartTotal > 100 ? 0 : 9.99
  const total = cartTotal + shippingCost

  const handleChange = (e) => {
    setShipping((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const orderData = {
        items: cart.map((item) => ({
          product: item._id,
          name: item.name,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
          size: item.size,
        })),
        shippingAddress: shipping,
        paymentMethod: 'card',
        subtotal: cartTotal,
        shippingCost,
        total,
      }
      await ordersAPI.create(orderData)
      clearCart()
      showToast('Order placed successfully!')
      navigate('/orders')
    } catch (err) {
      showToast(err.response?.data?.message || 'Checkout failed', 'error')
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) {
    navigate('/cart')
    return null
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display text-3xl font-semibold mb-8">Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Shipping form */}
          <div className="space-y-4">
            <h2 className="font-medium text-lg mb-4">Shipping Details</h2>
            {['fullName', 'address', 'city', 'zipCode', 'phone'].map((field) => (
              <div key={field}>
                <label className="block text-xs font-medium uppercase tracking-wider text-neutral-500 mb-2 capitalize">
                  {field === 'zipCode' ? 'Zip Code' : field}
                </label>
                <input
                  type="text"
                  name={field}
                  required
                  value={shipping[field]}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-neutral-200 dark:border-neutral-700 rounded-lg text-sm bg-white dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-accent/30"
                />
              </div>
            ))}
          </div>

          {/* Order summary */}
          <div className="bg-white dark:bg-neutral-900 p-6 rounded-xl border border-neutral-100 dark:border-neutral-800 h-fit">
            <h2 className="font-medium text-lg mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {cart.map((item) => (
                <div key={`${item._id}-${item.size}`} className="flex justify-between text-sm">
                  <span className="text-neutral-500">
                    {item.name} x{item.quantity}
                  </span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-neutral-100 dark:border-neutral-800 pt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-500">Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Shipping</span>
                <span>{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between font-semibold text-base pt-2">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full py-3 bg-brand text-white text-sm font-medium rounded-lg hover:bg-accent transition-colors disabled:opacity-50"
            >
              {loading ? 'Placing Order...' : `Place Order — $${total.toFixed(2)}`}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
