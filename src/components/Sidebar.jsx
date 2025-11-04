import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Sidebar = () => {
  const location = useLocation()
  const [activeMenu, setActiveMenu] = useState(location.pathname || '/')

  const menuItems = [
    { icon: '🏠', label: 'Discover', path: '/' },
    { icon: '📚', label: 'Category', path: '/category' },
    { icon: '📖', label: 'My Library', path: '/library' },
    { icon: '⬇️', label: 'Download', path: '/download' },
    { icon: '❤️', label: 'Favourite', path: '/favorites' },
    { icon: '💬', label: 'Support', path: '/support' },
  ]

  return (
    <aside className="sidebar">
      <Link to="/" className="sidebar-logo">
        <div className="sidebar-logo-icon">📚</div>
        <span className="sidebar-logo-text">BookBase</span>
      </Link>

      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.path} className="sidebar-menu-item">
            <Link
              to={item.path}
              className={`sidebar-menu-link ${
                location.pathname === item.path ? 'active' : ''
              }`}
              onClick={() => setActiveMenu(item.path)}
            >
              <span className="sidebar-menu-icon">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default Sidebar