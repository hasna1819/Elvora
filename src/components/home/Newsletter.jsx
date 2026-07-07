/**
 * Newsletter – email signup section on the home page
 */
import { useState } from 'react'
import { useToast } from '../../context/ToastContext'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const { showToast } = useToast()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) {
      showToast('Thanks for subscribing!')
      setEmail('')
    }
  }

  return (
    <section className="py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-brand dark:text-white mb-3">
          Stay in the Loop
        </h2>
        <p className="text-neutral-500 text-sm mb-8">
          Subscribe to get updates on new arrivals, exclusive offers, and seasonal collections.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            required
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 border border-neutral-200 dark:border-neutral-700 rounded-lg text-sm bg-white dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-brand text-white text-sm font-medium rounded-lg hover:bg-accent transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  )
}
