/**
 * Footer – site footer with links, newsletter, and branding
 */
import { Link } from 'react-router-dom'
import { Share2, Globe, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-brand text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-wider mb-4">ELVORA</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Curated summer and winter essentials for the modern lifestyle. Quality you can feel.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-neutral-400 hover:text-accent transition-colors" aria-label="Share"><Share2 size={18} /></a>
              <a href="#" className="text-neutral-400 hover:text-accent transition-colors" aria-label="Website"><Globe size={18} /></a>
              <a href="#" className="text-neutral-400 hover:text-accent transition-colors" aria-label="Email"><Mail size={18} /></a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li><Link to="/shop" className="hover:text-accent transition-colors">All Products</Link></li>
              <li><Link to="/summer" className="hover:text-accent transition-colors">Summer Collection</Link></li>
              <li><Link to="/winter" className="hover:text-accent transition-colors">Winter Collection</Link></li>
              <li><Link to="/shop?sort=newest" className="hover:text-accent transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          {/* Account Links */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-4">Account</h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li><Link to="/login" className="hover:text-accent transition-colors">Login</Link></li>
              <li><Link to="/register" className="hover:text-accent transition-colors">Register</Link></li>
              <li><Link to="/orders" className="hover:text-accent transition-colors">My Orders</Link></li>
              <li><Link to="/wishlist" className="hover:text-accent transition-colors">Wishlist</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>hello@elvora.com</li>
              <li>+1 (555) 123-4567</li>
              <li>Mon – Fri, 9am – 6pm</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-10 pt-6 text-center text-xs text-neutral-500">
          &copy; {new Date().getFullYear()} ELVORA. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
