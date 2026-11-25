import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Search, Heart, ShoppingCart, Menu, X } from 'lucide-react'
import { getFavoritesCount, getLocalCart } from '../services/shopService'

// Total units in the cart (two of the same product count as 2).
function getCartCount() {
  return getLocalCart().reduce((sum, item) => sum + (item.quantity || 1), 0)
}

const links = [
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About us' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [favoritesCount, setFavoritesCount] = useState(0)
  const [cartCount, setCartCount] = useState(0)

  const navigate = useNavigate()
  const location = useLocation()
  const [term, setTerm] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setFavoritesCount(getFavoritesCount())
    setCartCount(getCartCount())

    const handleUpdate = () => {
      setFavoritesCount(getFavoritesCount())
      setCartCount(getCartCount())
    }

    window.addEventListener('voltra_update', handleUpdate)
    return () => window.removeEventListener('voltra_update', handleUpdate)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  function handleSearch(e) {
    e.preventDefault()
    const value = term.trim()
    navigate(value ? `/shop?q=${encodeURIComponent(value)}` : '/shop')
    setOpen(false)
  }

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive ? 'text-blue-600' : 'text-gray-900 hover:text-blue-600'
    }`

  const searchForm = (className) => (
    <form
      onSubmit={handleSearch}
      className={`flex h-11 items-center gap-3 rounded-md bg-gray-100 px-4 ${className}`}
    >
      <Search size={18} className="shrink-0 text-gray-900" />
      <input
        type="text"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search for your next upgrade"
        className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-gray-500"
      />
    </form>
  )

  const icons = (
    <>
      <Link to="/favorites" className="relative text-gray-900 hover:text-blue-600 transition" aria-label="Favorites">
        <Heart size={24} />
        {favoritesCount > 0 && (
          <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-semibold text-white">
            {favoritesCount}
          </span>
        )}
      </Link>
      <Link
        to="/cart"
        className="relative text-gray-900 hover:text-blue-600 transition"
        aria-label={cartCount > 0 ? `Cart, ${cartCount} items` : 'Cart'}
      >
        <ShoppingCart size={24} />
        {cartCount > 0 && (
          <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-semibold text-white">
            {cartCount > 99 ? '99+' : cartCount}
          </span>
        )}
      </Link>
    </>
  )

  return (
    <>
      <header className="sticky top-0 z-50 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center gap-10 px-6 lg:h-24">
          <Link to="/" className="text-3xl font-bold tracking-tight text-slate-900">
            voltra
          </Link>

          <nav className="hidden items-center gap-10 lg:flex">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {searchForm('hidden min-w-0 max-w-md flex-1 lg:flex')}

          <div className="ml-auto flex items-center gap-6 lg:gap-10">
            {icons}
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-gray-200 px-6 py-6 lg:hidden">
            {searchForm('mb-6')}
            <nav className="flex flex-col gap-4">
              {links.map((link) => (
                <NavLink key={link.to} to={link.to} className={linkClass}>
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
