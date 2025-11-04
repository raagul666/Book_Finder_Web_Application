import { useState } from 'react'
import { Heart, Star } from 'lucide-react'
import { getBookCoverURL } from '../../api/openLibraryApi'
import BookPlaceholder from '../utils/BookPlaceholder'

const BookCard = ({ book, onDetailsClick }) => {
  const [isFav, setIsFav] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const coverUrl = book.cover ? getBookCoverURL(book.cover) : null

  return (
    <div
      className="card scale-hover cursor-pointer animate-scale-in group"
      onClick={onDetailsClick}
    >
      {/* Cover */}
      <div className="relative bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg overflow-hidden h-64 mb-4 flex items-center justify-center">
        {coverUrl ? (
          <>
            {!imageLoaded && <BookPlaceholder title={book.title} size="sm" />}
            <img
              src={coverUrl}
              alt={book.title}
              onLoad={() => setImageLoaded(true)}
              className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onError={() => setImageLoaded(false)}
            />
          </>
        ) : (
          <BookPlaceholder title={book.title} size="sm" />
        )}

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            setIsFav(!isFav)
          }}
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-md rounded-full shadow-lg hover:scale-110 transition-transform ripple-effect"
        >
          <Heart
            size={18}
            color={isFav ? '#ef4444' : '#9ca3af'}
            fill={isFav ? '#ef4444' : 'none'}
          />
        </button>

        {/* Badge */}
        {book.badge && (
          <div className="absolute bottom-3 left-3 px-3 py-1 bg-amber-500 text-white text-xs font-bold rounded-full uppercase">
            {book.badge}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900 line-clamp-2 group-hover:text-amber-600 transition-colors">
          {book.title}
        </h3>

        <p className="text-sm text-gray-600 line-clamp-1">by {book.author || 'Unknown'}</p>

        {book.rating && (
          <div className="flex items-center gap-1 text-sm text-amber-600 font-bold">
            <Star size={14} fill="currentColor" />
            <span>{book.rating.toFixed(1)}</span>
          </div>
        )}

        {book.year && <p className="text-xs text-gray-500">📅 {book.year}</p>}
      </div>
    </div>
  )
}

export default BookCard