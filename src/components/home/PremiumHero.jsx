import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'

const PremiumHero = () => {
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
    <section className="relative py-section bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-block px-4 py-2 bg-white/40 backdrop-blur-md rounded-full text-sm font-semibold text-purple-800 animate-scale-in">
            📚 Discover Your Next Read
          </div>

          {/* Main Heading with Gradient Animation */}
          <h1 className="text-6xl md:text-7xl font-bold leading-tight">
            Keep the story{' '}
            <span className="gradient-text">going..</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-gray-700 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Discover millions of books from thousands of authors. Find your next favorite read and connect with fellow book lovers worldwide.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="relative flex items-center bg-white rounded-full shadow-2xl p-2 hover:shadow-3xl transition-shadow">
              <Search size={20} className="absolute left-6 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title, author, or genre..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="flex-1 px-6 pl-14 py-3 outline-none bg-transparent text-lg"
              />
              <button type="submit" className="btn btn-primary mr-1 ripple-effect">
                Search
              </button>
            </div>
          </form>

          {/* Stats */}
          <div className="flex justify-center gap-12 flex-wrap py-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            {[
              { number: '50M+', label: 'Books' },
              { number: '10M+', label: 'Readers' },
              { number: '100K+', label: 'Authors' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center animate-scale-in" style={{ animationDelay: `${0.4 + idx * 0.1}s` }}>
                <p className="text-4xl font-bold gradient-text">{stat.number}</p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Blob Animation CSS */}
      <style>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
      `}</style>
    </section>
  )
}

export default PremiumHero