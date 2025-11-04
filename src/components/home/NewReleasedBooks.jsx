import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { searchBooks } from '../../api/openLibraryApi'
import BookCard from '../common/BookCard'
import Loader from '../common/Loader'

const NewReleasedBooks = () => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchNewReleases = async () => {
      try {
        const result = await searchBooks('science fiction', 1, 12)
        const allBooks = result.docs.map((book) => ({
          key: book.key,
          title: book.title,
          author: book.author_name?.[0] || 'Unknown',
          cover: book.cover_i,
          year: book.first_publish_year,
          rating: Math.random() * 2 + 3,
          badge: 'NEW',
        }))
        setBooks(allBooks.slice(0, 8))
      } catch (error) {
        console.error('Error:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchNewReleases()
  }, [])

  if (loading) return <Loader />

  return (
    <div>
      {/* Section Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            New Released Books
          </h2>
          <p className="text-gray-600 mt-2">Latest additions to our collection</p>
        </div>
        <button className="text-purple-600 font-semibold hover:text-purple-700">
          View All →
        </button>
      </div>

      {/* Books Grid - 4 Columns */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {books.map((book) => (
          <BookCard
            key={book.key}
            book={book}
            onDetailsClick={() => navigate(`/book/${book.key.split('/').pop()}`)}
          />
        ))}
      </div>
    </div>
  )
}

export default NewReleasedBooks