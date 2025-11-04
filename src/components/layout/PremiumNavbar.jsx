import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, Search, Heart, User } from 'lucide-react'

const PremiumNavbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchValue.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchValue)}`)
      setSearchValue('')
    }
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/50">
      <div className="container-custom py-4">
        <div className="flex items-center justify-between gap-6">
          {/* Logo with Animation */}
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-2xl animate-fade-in"
          >
            <div className="p-2 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg">
              📚
            </div>
            <span className="hidden sm:inline gradient-text">BookHub</span>
          </Link>

          {/* Desktop Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search books..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="input-field pl-10"
              />
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </form>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/favorites" className="flex items-center gap-2 hover:text-amber-600 transition-colors">
              <Heart size={20} />
              <span className="font-medium">Favorites</span>
            </Link>
            <Link to="/profile" className="flex items-center gap-2 hover:text-amber-600 transition-colors">
              <User size={20} />
              <span className="font-medium">Profile</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-all ripple-effect"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Search */}
        <form onSubmit={handleSearch} className="md:hidden mt-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search books..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="input-field pl-10"
            />
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </form>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden mt-4 space-y-2 animate-fade-in">
            <Link to="/favorites" className="block p-3 hover:bg-gray-100 rounded-lg">
              Favorites
            </Link>
            <Link to="/profile" className="block p-3 hover:bg-gray-100 rounded-lg">
              Profile
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

export default PremiumNavbar