import { useFavorites } from '../hooks/useFavorites'
import BookGrid from '../components/common/BookGrid'

/**
 * Favorites page
 * Displays user's saved favorite books
 */
const FavoritesPage = () => {
  const { favorites, clearFavorites } = useFavorites()

  if (favorites.length === 0) {
    return (
      <div className="py-12 bg-gray-50 min-h-screen">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">My Favorite Books</h1>
          <p className="text-lg text-gray-600 mb-8">
            You haven't added any books to your favorites yet.
          </p>
          <a href="/" className="btn-primary">
            Start Discovering Books
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-gray-900">
            My Favorite Books ({favorites.length})
          </h1>
          <button
            onClick={clearFavorites}
            className="btn-outline text-red-600 border-red-600"
          >
            Clear All
          </button>
        </div>

        <BookGrid books={favorites} loading={false} error={null} />
      </div>
    </div>
  )
}

export default FavoritesPage