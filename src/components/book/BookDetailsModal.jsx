import { HeartIcon, StarIcon } from '../../assets/icons/svgIcons'
import { getBookCoverURL } from '../../api/openLibraryApi'
import { useFavorites } from '../../hooks/useFavorites'

/**
 * Book details modal component
 * Shows expanded book information
 */
const BookDetailsModal = ({ book, isOpen, onClose }) => {
  const { isFavorite, toggleFavorite } = useFavorites()
  const isFav = isFavorite(book?.key)

  if (!isOpen || !book) return null

  const coverUrl = book.cover ? getBookCoverURL(book.cover, 'L') : null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto scale-in">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
          {/* Book Cover */}
          <div className="flex flex-col items-center">
            {coverUrl ? (
              <img
                src={coverUrl}
                alt={book.title}
                className="w-full max-w-xs rounded-lg shadow-lg mb-4"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x450?text=No+Cover'
                }}
              />
            ) : (
              <div className="w-full max-w-xs h-80 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400 mb-4">
                No Cover Available
              </div>
            )}
            <button
              onClick={() => toggleFavorite(book)}
              className="btn-secondary w-full flex items-center justify-center gap-2"
            >
              <HeartIcon size={20} filled={isFav} color={isFav ? '#ef4444' : '#666'} />
              {isFav ? 'Remove from Favorites' : 'Add to Favorites'}
            </button>
          </div>

          {/* Book Info */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{book.title}</h2>

            <p className="text-lg text-amber-600 font-semibold mb-4">by {book.author}</p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <StarIcon
                    key={i}
                    size={20}
                    color={i < Math.round(book.rating) ? '#f59e0b' : '#d1d5db'}
                    filled={i < Math.round(book.rating)}
                  />
                ))}
              </div>
              <span className="text-gray-600">
                {book.rating ? book.rating.toFixed(1) : 'N/A'} / 5.0
              </span>
            </div>

            {/* Meta Info */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Published Year:</span>
                <span className="font-semibold">{book.year || 'Unknown'}</span>
              </div>
              {book.pages && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Pages:</span>
                  <span className="font-semibold">{book.pages}</span>
                </div>
              )}
              {book.isbn && (
                <div className="flex justify-between">
                  <span className="text-gray-600">ISBN:</span>
                  <span className="font-semibold">{book.isbn}</span>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h4 className="font-bold text-gray-900 mb-2">Description</h4>
              <p className="text-gray-600 leading-relaxed text-sm">
                {book.description || 'No description available.'}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-8">
              <button className="btn-primary flex-1">Read Now</button>
              <button className="btn-outline flex-1" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookDetailsModal