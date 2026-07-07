/**
 * Orders Page – view order history
 */
import { useState, useEffect } from 'react'
import { ordersAPI } from '../services/api'
import Loader from '../components/common/Loader'

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
}

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await ordersAPI.getMyOrders()
        setOrders(data.orders)
      } catch {
        setOrders([])
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [])

  if (loading) return <Loader />

  if (orders.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold mb-4">No Orders Yet</h1>
        <p className="text-neutral-500">Your order history will appear here.</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display text-3xl font-semibold mb-8">My Orders</h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order._id}
            className="p-6 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-100 dark:border-neutral-800"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs text-neutral-400">
                  Order #{order._id.slice(-8).toUpperCase()}
                </p>
                <p className="text-sm text-neutral-500">
                  {new Date(order.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <span
                className={`px-3 py-1 text-xs font-medium rounded-full capitalize ${
                  statusColors[order.status] || 'bg-neutral-100 text-neutral-800'
                }`}
              >
                {order.status}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded" />
                  <span className="flex-1">{item.name} x{item.quantity}</span>
                  <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center border-t border-neutral-100 dark:border-neutral-800 pt-3">
              <span className="text-sm text-neutral-500">
                {order.shippingAddress?.city}, {order.shippingAddress?.zipCode}
              </span>
              <span className="font-semibold">${order.total.toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
