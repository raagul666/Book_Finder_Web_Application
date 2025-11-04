import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const PremiumFooter = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 py-12">
      <div className="container-custom">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 stagger-children">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4 font-bold text-xl">
              📚 <span className="text-white">BookHub</span>
            </Link>
            <p className="text-sm text-gray-400 mb-6">
              Discover your next favorite book and connect with readers worldwide.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-10 h-10 bg-gray-800 hover:bg-amber-600 rounded-full flex items-center justify-center transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Quick Links', links: ['Home', 'Search', 'Favorites'] },
            { title: 'Resources', links: ['About', 'Contact', 'Blog', 'FAQ'] },
            { title: 'Legal', links: ['Privacy Policy', 'Terms', 'Cookie Policy'] },
          ].map((col, idx) => (
            <div key={idx}>
              <h4 className="font-bold text-white mb-4">{col.title}</h4>
              <ul className="space-y-2 text-sm">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-amber-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-sm text-gray-500">
            © 2024 BookHub. All rights reserved. Made with ❤️ for book lovers.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default PremiumFooter