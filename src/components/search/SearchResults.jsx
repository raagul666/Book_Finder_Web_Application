import { useState } from 'react'
import BookCard from '../common/BookCard'
import Loader from '../common/Loader'
import Error from '../common/Error'
import Pagination from '../common/Pagination'
import TextShuffleAnimation from '../animationComponents/TextShuffleAnimation'


const SearchResults = ({ books, loading, error, totalResults, query }) => {
  const [currentPage, setCurrentPage] = useState(1)
  const booksPerPage = 12
  const totalPages = Math.ceil(books.length / booksPerPage)

  if (loading) {
    return <Loader message="Searching for books..." />
  }

  if (error) {
    return <Error message={error} />
  }

  if (books.length === 0) {
    return <Error message="No books found matching your search." />
  }

  // Paginate books
  const startIndex = (currentPage - 1) * booksPerPage
  const paginatedBooks = books.slice(startIndex, startIndex + booksPerPage)

  return (
    <>
      {/* Results Header with Shuffle Animation */}
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-900">
          <TextShuffleAnimation text={`Found ${totalResults} results`} delay={100} />
        </h3>
        <p className="text-gray-600 mt-2">
          Searching for: <span className="font-semibold text-amber-600">{query}</span>
        </p>
      </div>

      {/* Book Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {paginatedBooks.map((book) => (
          <BookCard
            key={book.key}
            book={book}
            onDetailsClick={() => {
              console.log('Book details:', book.key)
            }}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </>
  )
}

export default SearchResults