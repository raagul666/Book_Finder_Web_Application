import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { searchBooks, getBookCoverURL } from '../../api/openLibraryApi'
import BookPlaceholder from '../utils/BookPlaceholder'
import Loader from '../common/Loader'
import { Heart } from 'lucide-react'

const ThisMonth = () => {
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isFav, setIsFav] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await searchBooks('A Game of Thrones')
        setBook(res.docs[0])
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  if (loading) return <Loader />
  if (!book) return null

  const coverUrl = book.cover_i ? getBookCoverURL(book.cover_i, 'M') : null

  return (
    <section className="py-section bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold mb-4">
            ✨ Featured This Month
          </span>
          <h2 className="text-5xl font-bold mb-4">
            <span className="gradient-text-static">Featured Book</span>
          </h2>
        </div>

        {/* Featured Card */}
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-white via-white to-amber-50/20 rounded-2xl shadow-2xl overflow-hidden card animate-scale-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 md:p-12">
            {/* Cover */}
            <div className="md:col-span-1 flex items-center justify-center animate-float">
              {coverUrl ? (
                <img src={coverUrl} alt={book.title} className="rounded-xl shadow-xl max-w-xs" />
              ) : (
                <BookPlaceholder title={book.title} size="md" />
              )}
            </div>

            {/* Content */}
            <div className="md:col-span-2 flex flex-col justify-center space-y-6 stagger-children">
              <div>
                <p className="text-amber-600 font-semibold uppercase text-sm tracking-wider mb-2">Featured Selection</p>
                <h3 className="text-4xl font-bold text-gray-900 mb-3">{book.title}</h3>
                <p className="text-lg text-gray-700 font-medium">
                  by {book.author_name?.[0] || 'Unknown'}
                </p>
              </div>

              <p className="text-gray-600 text-lg leading-relaxed">
                An extraordinary tale that captivates readers with compelling narratives and unforgettable characters.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: '📘', label: 'Pages', value: '400+' },
                  { icon: '📅', label: 'Published', value: book.first_publish_year || '2020' },
                  { icon: '⭐', label: 'Rating', value: '4.8/5' },
                ].map((item, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg p-4 text-center">
                    <p className="text-2xl mb-1">{item.icon}</p>
                    <p className="text-xs text-gray-600">{item.label}</p>
                    <p className="text-lg font-bold text-amber-800">{item.value}</p>
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={() => navigate(`/book/${book.key.split('/').pop()}`)}
                  className="btn btn-primary flex-1 ripple-effect hover:shadow-lg"
                >
                  Read Now
                </button>
                <button
                  onClick={() => setIsFav(!isFav)}
                  className="btn btn-outline flex-1 ripple-effect hover:shadow-lg"
                >
                  <Heart size={18} fill={isFav ? 'currentColor' : 'none'} />
                  Add to Favorites
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ThisMonth