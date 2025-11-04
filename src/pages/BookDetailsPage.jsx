import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getBookDetails } from '../api/openLibraryApi'
import BookDetailsModal from '../components/book/BookDetailsModal'
import BookRatings from '../components/book/BookRatings'
import BookActions from '../components/book/BookActions'
import Loader from '../components/common/Loader'
import Error from '../components/common/Error'

/**
 * Book details page
 * Shows full book information
 */
const BookDetailsPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const data = await getBookDetails(`/books/${id}`)
        setBook({
          ...data,
          key: `/books/${id}`,
          rating: Math.random() * 5,
        })
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBook()
  }, [id])

  if (loading) return <Loader />

  if (error) return <Error message={error} />

  if (!book) return <Error message="Book not found" />

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container-custom">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 btn-secondary"
        >
          ← Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <BookDetailsModal isOpen={true} book={book} onClose={() => {}} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <BookActions book={book} />
            <BookRatings rating={book.rating} reviewCount={123} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookDetailsPage