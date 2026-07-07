/**
 * CartContext – manages shopping cart state
 * Persists cart items in localStorage so they survive page refresh
 */
import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])

  // Load cart from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('elvora_cart')
    if (saved) setCart(JSON.parse(saved))
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('elvora_cart', JSON.stringify(cart))
  }, [cart])

  // Add product to cart (or increase quantity if already exists)
  const addToCart = (product, quantity = 1, size = 'M') => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item._id === product._id && item.size === size
      )
      if (existing) {
        return prev.map((item) =>
          item._id === product._id && item.size === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [...prev, { ...product, quantity, size }]
    })
  }

  // Remove item from cart
  const removeFromCart = (productId, size) => {
    setCart((prev) =>
      prev.filter((item) => !(item._id === productId && item.size === size))
    )
  }

  // Update quantity of a cart item
  const updateQuantity = (productId, size, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId, size)
      return
    }
    setCart((prev) =>
      prev.map((item) =>
        item._id === productId && item.size === size
          ? { ...item, quantity }
          : item
      )
    )
  }

  // Clear entire cart (after checkout)
  const clearCart = () => setCart([])

  // Calculate totals
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
