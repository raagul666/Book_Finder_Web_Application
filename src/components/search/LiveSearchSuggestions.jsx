import { useState, useEffect } from 'react'
import { SearchIcon } from '../../assets/icons/svgIcons'
import { searchBooks } from '../../api/openLibraryApi'
import { getBookCoverURL } from '../../api/openLibraryApi'
import BookPlaceholder from '../utils/BookPlaceholder'

/**
 * Live Search Suggestions with Cover Thumbnails
 * Shows real-time search suggestions as user types
 */
const LiveSearchSuggestions = ({ query, onSelect }) => {
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (query.length < 2) {
      setSuggestions([])
      return
    }

    setLoading(true)
    const timer = setTimeout(async () => {
      try {
        const result = await searchBooks(query, 1, 8)
        setSuggestions(result.docs?.slice(0, 8) || [])
      } catch (error) {
        console.error('Search error:', error)
        setSuggestions([])
      } finally {
        setLoading(false)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [query])

  if (suggestions.length === 0 && !loading) return null

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl overflow-hidden z-50 glass">
      {loading ? (
        <div className="p-4 text-center text-gray-500">
          <div className="animate-spin inline-block">
            <SearchIcon size={20} />
          </div>
          <p className="text-sm mt-2">Searching...</p>
        </div>
      ) : (
        <div className="max-h-96 overflow-y-auto">
          {suggestions.map((book, idx) => {
            const coverUrl = book.cover_id ? getBookCoverURL(book.cover_id, 'S') : null
            return (
              <button
                key={idx}
                onClick={() => onSelect(book)}
                className="w-full px-4 py-3 hover:bg-amber-50 transition-colors flex gap-3 items-center border-b border-gray-100 last:border-b-0"
              >
                {/* Cover Thumbnail */}
                <div className="flex-shrink-0 w-10 h-14 rounded bg-gray-200 overflow-hidden">
                  {coverUrl ? (
                    <img src={coverUrl} alt={book.title} className="w-full h-full object-cover" />
                  ) : (
                    <BookPlaceholder title={book.title} size="sm" />
                  )}
                </div>

                {/* Book Info */}
                <div className="flex-1 text-left">
                  <p className="font-semibold text-gray-900 line-clamp-1 text-sm">
                    {book.title}
                  </p>
                  <p className="text-xs text-gray-600">
                    {book.author_name?.[0] || 'Unknown'} • {book.first_publish_year || 'N/A'}
                  </p>
                </div>

                {/* Rating */}
                {book.rating && (
                  <div className="text-xs font-bold text-amber-600">
                    ★ {book.rating.toFixed(1)}
                  </div>
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default LiveSearchSuggestions