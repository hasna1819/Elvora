/**
 * Navbar – main navigation bar with logo, links, search, cart, and user menu
 */
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShoppingBag, Heart, User, Menu, X, Sun, Moon, Search } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useTheme } from '../../context/ThemeContext'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { user, logout, isAdmin } = useAuth()
  const { cartCount } = useCart()
  const { wishlist } = useWishlist()
  const { darkMode, toggleDarkMode } = useTheme()
  const navigate = useNavigate()

  const navLinks = [
    { to: '/shop', label: 'Shop' },
    { to: '/summer', label: 'Summer' },
    { to: '/winter', label: 'Winter' },
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  const linkClass = ({ isActive }) =>
    `text-sm tracking-wide transition-colors hover:text-accent ${
      isActive ? 'text-accent font-medium' : 'text-neutral-600 dark:text-neutral-300'
    }`

  return (
    <header className="sticky top-0 z-50 bg-cream/80 dark:bg-neutral-950/80 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="font-display text-2xl font-semibold tracking-wider text-brand dark:text-white">
            ELVORA
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-neutral-600 dark:text-neutral-300 hover:text-accent transition-colors"
            >
              <Search size={20} />
            </button>

            <button
              onClick={toggleDarkMode}
              className="p-2 text-neutral-600 dark:text-neutral-300 hover:text-accent transition-colors"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link to="/wishlist" className="relative p-2 text-neutral-600 dark:text-neutral-300 hover:text-accent transition-colors">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-white text-[10px] rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link to="/cart" className="relative p-2 text-neutral-600 dark:text-neutral-300 hover:text-accent transition-colors">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-white text-[10px] rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative group">
                <button className="p-2 text-neutral-600 dark:text-neutral-300 hover:text-accent transition-colors">
                  <User size={20} />
                </button>
                <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <div className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-lg shadow-lg py-2 min-w-[160px]">
                    <p className="px-4 py-1 text-xs text-neutral-400">Hi, {user.name}</p>
                    <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-warm dark:hover:bg-neutral-800">Profile</Link>
                    <Link to="/orders" className="block px-4 py-2 text-sm hover:bg-warm dark:hover:bg-neutral-800">My Orders</Link>
                    {isAdmin && (
                      <Link to="/admin" className="block px-4 py-2 text-sm hover:bg-warm dark:hover:bg-neutral-800 text-accent">Admin Panel</Link>
                    )}
                    <button onClick={logout} className="block w-full text-left px-4 py-2 text-sm hover:bg-warm dark:hover:bg-neutral-800 text-red-500">
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link to="/login" className="hidden sm:block text-sm font-medium text-brand dark:text-white hover:text-accent transition-colors">
                Login
              </Link>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-neutral-600 dark:text-neutral-300"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Search bar (expandable) */}
        {searchOpen && (
          <form onSubmit={handleSearch} className="pb-4 animate-[fadeIn_0.2s_ease-out]">
            <input
              type="text"
              autoFocus
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 border border-neutral-200 dark:border-neutral-700 rounded-lg text-sm bg-white dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </form>
        )}
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-100 dark:border-neutral-800 bg-cream dark:bg-neutral-950 px-4 py-4 space-y-3 animate-[fadeIn_0.2s_ease-out]">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={linkClass}
            >
              {link.label}
            </NavLink>
          ))}
          {!user && (
            <Link to="/login" onClick={() => setMobileOpen(false)} className="block text-sm font-medium">
              Login / Register
            </Link>
          )}
        </div>
      )}
    </header>
  )
}
