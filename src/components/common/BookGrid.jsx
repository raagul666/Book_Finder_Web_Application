import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { searchBooks } from '../../api/openLibraryApi'
import BookCard from '../common/BookCard'
import Loader from '../common/Loader'

const BookGrid = ({ title, subtitle, query, count = 8 }) => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await searchBooks(query, 1, count)
        const mappedBooks = res.docs.map((doc) => ({
          key: doc.key,
          title: doc.title,
          author: doc.author_name?.[0] || 'Unknown',
          cover: doc.cover_i,
          year: doc.first_publish_year,
          rating: Math.random() * 2 + 3,
        }))
        setBooks(mappedBooks)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [query, count])

  if (loading) return <Loader />

  return (
    <section className="py-section bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="flex justify-between items-end mb-12 stagger-children">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-2">{title}</h2>
            <p className="text-gray-600">{subtitle}</p>
          </div>
          <button
            onClick={() => navigate('/search')}
            className="text-amber-600 font-bold hover:text-amber-700 transition-colors hidden md:block"
          >
            View All →
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 stagger-children">
          {books.map((book) => (
            <BookCard
              key={book.key}
              book={book}
              onDetailsClick={() => navigate(`/book/${book.key.split('/').pop()}`)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default BookGrid