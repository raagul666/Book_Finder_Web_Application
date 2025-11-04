import { HeartIcon, ShareIcon } from '../../assets/icons/svgIcons'
import { useFavorites } from '../../hooks/useFavorites'

/**
 * Book actions component
 * Shows action buttons for a book
 */
const BookActions = ({ book }) => {
  const { isFavorite, toggleFavorite } = useFavorites()
  const isFav = isFavorite(book?.key)

  const handleShare = () => {
    // Share functionality
    if (navigator.share) {
      navigator.share({
        title: book.title,
        text: `Check out "${book.title}" by ${book.author}!`,
      })
    } else {
      alert('Share feature not supported on this browser')
    }
  }

  return (
    <div className="flex gap-3">
      <button
        onClick={() => toggleFavorite(book)}
        className={`flex-1 py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
          isFav
            ? 'bg-red-100 text-red-600 hover:bg-red-200'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        <HeartIcon size={20} filled={isFav} />
        {isFav ? 'Saved' : 'Save'}
      </button>

      <button
        onClick={handleShare}
        className="flex-1 py-2 rounded-lg font-semibold transition-all bg-blue-100 text-blue-600 hover:bg-blue-200 flex items-center justify-center gap-2"
      >
        Share
      </button>
    </div>
  )
}

export default BookActions