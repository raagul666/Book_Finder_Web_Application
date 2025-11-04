import { useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import BookCard from '../components/BookCard'
import { searchBooks, searchBySubject } from '../api/openLibraryApi'

// ✨ ADD REACT BITS IMPORTS
import GradientTextAnimation from '../components/animationComponents/GradientTextAnimation'
import LiquidEtherBackground from '../components/animationComponents/LiquidEtherBackground'

const Home = () => {
  const [books, setBooks] = useState([])
  const [filteredBooks, setFilteredBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalBooks, setTotalBooks] = useState(0)

  const categories = [
    { id: 'all', label: 'All', icon: '📚' },
    { id: 'science', label: 'Science', icon: '🔬' },
    { id: 'fiction', label: 'Fiction', icon: '📖' },
    { id: 'history', label: 'History', icon: '🏛️' },
    { id: 'mystery', label: 'Mystery', icon: '🔍' },
    { id: 'romance', label: 'Romance', icon: '💕' },
  ]

  const booksPerPage = 24

  useEffect(() => {
    fetchBooks('all', 1)
  }, [])

  const fetchBooks = async (category, page) => {
    try {
      setLoading(true)
      let result

      if (category === 'all' || searchQuery) {
        result = await searchBooks(searchQuery || 'fiction', page, 24)
      } else {
        result = await searchBySubject(category, 24)
      }

      if (result.docs && result.docs.length > 0) {
        const bookList = result.docs.map((doc) => ({
          key: doc.key,
          title: doc.title || 'Unknown Title',
          author: doc.author_name?.[0] || 'Unknown Author',
          cover: doc.cover_i
            ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
            : null,
          rating: doc.ratings_average
            ? doc.ratings_average.toFixed(1)
            : (Math.random() * 2 + 3).toFixed(1),
          year: doc.first_publish_year || 'N/A',
        }))

        setBooks(bookList)
        setFilteredBooks(bookList)
        setTotalBooks(result.numFound || bookList.length)
        setCurrentPage(page)
      }
    } catch (error) {
      console.error('Error fetching books:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (query) => {
    setSearchQuery(query)
    setActiveCategory('all')
    setCurrentPage(1)

    if (!query.trim()) {
      fetchBooks('all', 1)
      return
    }

    try {
      setLoading(true)
      const result = await searchBooks(query, 1, 24)

      if (result.docs && result.docs.length > 0) {
        const bookList = result.docs.map((doc) => ({
          key: doc.key,
          title: doc.title || 'Unknown Title',
          author: doc.author_name?.[0] || 'Unknown Author',
          cover: doc.cover_i
            ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
            : null,
          rating: doc.ratings_average
            ? doc.ratings_average.toFixed(1)
            : (Math.random() * 2 + 3).toFixed(1),
          year: doc.first_publish_year || 'N/A',
        }))

        setBooks(bookList)
        setFilteredBooks(bookList)
        setTotalBooks(result.numFound || bookList.length)
      } else {
        setFilteredBooks([])
      }
    } finally {
      setLoading(false)
    }
  }

  const handleCategory = async (categoryId) => {
    setActiveCategory(categoryId)
    setSearchQuery('')
    setCurrentPage(1)

    if (categoryId === 'all') {
      fetchBooks('all', 1)
    } else {
      try {
        setLoading(true)
        const result = await searchBySubject(categoryId, 24)

        if (result.works && result.works.length > 0) {
          const bookList = result.works.map((work) => ({
            key: work.key,
            title: work.title || 'Unknown Title',
            author: work.authors?.[0]?.name || 'Unknown Author',
            cover: work.cover_id
              ? `https://covers.openlibrary.org/b/id/${work.cover_id}-M.jpg`
              : null,
            rating: (Math.random() * 2 + 3).toFixed(1),
            year: work.first_publish_year || 'N/A',
          }))

          setFilteredBooks(bookList)
          setTotalBooks(bookList.length)
        }
      } finally {
        setLoading(false)
      }
    }
  }

  const handleNextPage = () => {
    const nextPage = currentPage + 1
    fetchBooks(activeCategory, nextPage)
  }

  const handlePrevPage = () => {
    if (currentPage > 1) {
      const prevPage = currentPage - 1
      fetchBooks(activeCategory, prevPage)
    }
  }

  return (
    <div className="app-container">
      {/* ✨ ADD LIQUID BACKGROUND ANIMATION */}
      <LiquidEtherBackground />

      <Sidebar />

      <main className="main-content">
        <Header onSearch={handleSearch} />

        <div className="content">
          {/* ✨ ADD ANIMATED GRADIENT TEXT TITLE */}
          <GradientTextAnimation
            text="Discover Your Next Favorite Book"
            className="section-title-animated"
          />

          {/* Categories */}
          <div className="categories-container">
            <div className="categories-scroll">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`category-pill ${
                    activeCategory === cat.id ? 'active' : ''
                  }`}
                  onClick={() => handleCategory(cat.id)}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Books Section */}
          <section className="section">
            <div className="section-header">
              <h2 className="section-title">
                {searchQuery
                  ? `Results for "${searchQuery}"`
                  : activeCategory === 'all'
                  ? 'Discover Books'
                  : `${activeCategory.toUpperCase()} Books`}
              </h2>
              {totalBooks > 0 && (
                <p className="books-count">
                  Found {totalBooks} books
                </p>
              )}
            </div>

            {loading ? (
              <div className="loading">
                <p>Loading books...</p>
              </div>
            ) : filteredBooks.length > 0 ? (
              <>
                <div className="book-grid">
                  {filteredBooks.map((book) => (
                    <BookCard key={book.key} book={book} />
                  ))}
                </div>

                {/* Pagination */}
                <div className="pagination">
                  <button
                    className="pagination-btn"
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                  >
                    ← Previous
                  </button>

                  <span className="pagination-info">
                    Page {currentPage}
                  </span>

                  <button
                    className="pagination-btn"
                    onClick={handleNextPage}
                  >
                    Next →
                  </button>
                </div>
              </>
            ) : (
              <p className="no-books">
                No books found. Try a different search or category.
              </p>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}

export default Home