/**
 * HeroBanner – full-width hero section on the home page
 */
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function HeroBanner() {
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80"
          alt="ELVORA Collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="max-w-xl">
          <p className="text-accent-light text-sm uppercase tracking-[0.3em] mb-4 font-medium">
            New Season
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-6">
            Summer & Winter<br />Essentials
          </h1>
          <p className="text-neutral-200 text-lg mb-8 leading-relaxed">
            Discover curated collections designed for every season. Premium quality, timeless style.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-brand text-sm font-medium rounded-lg hover:bg-accent hover:text-white transition-all duration-300"
            >
              Shop Now <ArrowRight size={16} />
            </Link>
            <Link
              to="/summer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white text-sm font-medium rounded-lg hover:bg-white/10 transition-all duration-300"
            >
              Summer Collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
