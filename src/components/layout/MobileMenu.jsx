import { Link } from 'react-router-dom'
import { CloseIcon, HeartIcon, BookIcon } from '../../assets/icons/svgIcons'

/**
 * Mobile menu component
 * Dropdown menu for mobile navigation
 */
const MobileMenu = ({ onClose }) => {
  const menuItems = [
    { label: 'Home', path: '/' },
    { label: 'Search', path: '/search' },
    { label: 'Favorites', path: '/favorites' },
  ]

  return (
    <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={onClose}>
      <div
        className="absolute top-0 left-0 w-64 h-screen bg-white shadow-lg animate-slideIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="font-bold text-lg text-amber-600">Menu</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <CloseIcon size={20} />
          </button>
        </div>

        {/* Menu Items */}
        <div className="p-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={onClose}
              className="block px-4 py-3 text-gray-700 hover:bg-amber-50 rounded-lg transition-all font-medium"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 mx-4 my-4"></div>

        {/* Bottom Section */}
        <div className="p-4 space-y-2">
          <button className="w-full flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-all">
            <HeartIcon size={20} />
            <span>Saved Favorites</span>
          </button>
          <button className="w-full flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-all">
            <BookIcon size={20} />
            <span>My Library</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default MobileMenu