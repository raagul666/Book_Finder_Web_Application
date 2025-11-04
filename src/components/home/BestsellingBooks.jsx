import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { searchBooks } from '../../api/openLibraryApi'
import BookCard from '../common/BookCard'
import Loader from '../common/Loader'

const BestsellingBooks = () => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchBestsellers = async () => {
      try {
        const queries = ['Harry Potter', 'The Great Gatsby', 'To Kill a Mockingbird', '1984']
        const results = await Promise.all(
          queries.map((query) => searchBooks(query, 1, 2))
        )
        const allBooks = results.flatMap((result) =>
          result.docs.map((book) => ({
            key: book.key,
            title: book.title,
            author: book.author_name?.[0] || 'Unknown',
            cover: book.cover_i,
            year: book.first_publish_year,
            rating: Math.random() * 1.5 + 3.5,
          }))
        )
        setBooks(allBooks.slice(0, 8))
      } catch (error) {
        console.error('Error:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBestsellers()
  }, [])

  if (loading) return <Loader />

  return (
    <div>
      {/* Section Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Bestselling Books
          </h2>
          <p className="text-gray-600 mt-2">Most loved books from around the world</p>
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

export default BestsellingBooks