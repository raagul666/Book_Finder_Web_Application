import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import BookCard from '../components/BookCard'
import { searchBySubject } from '../api/openLibraryApi'

// ✨ IMPORT ANIMATIONS
import GradientTextAnimation from '../components/animationComponents/GradientTextAnimation'
import MagicBento from '../components/animationComponents/MagicBento'

const Category = () => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('fiction')

  const categories = [
    'fiction',
    'science',
    'history',
    'mystery',
    'romance',
    'fantasy',
    'biography',
    'self-help',
  ]

  useEffect(() => {
    fetchCategoryBooks(selectedCategory)
  }, [selectedCategory])

  const fetchCategoryBooks = async (category) => {
    try {
      setLoading(true)
      const result = await searchBySubject(category, 24)

      if (result.works && result.works.length > 0) {
        const bookList = result.works.map((work) => ({
          key: work.key,
          title: work.title || 'Unknown Title',
          author: work.authors?.[0]?.name || 'Unknown Author',
          cover: work.cover_id
            ? `https://covers.openlibrary.org/b/id/${work.cover_id}-M.jpg`
            : null,
          rating: (Math.random() * 2 + 3).toFixed(1),
        }))
        setBooks(bookList)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Header />

        <div className="content">
          {/* ✨ ANIMATED TITLE */}
          <GradientTextAnimation
            text="Browse by Category"
            className="section-title-animated"
          />

          {/* ✨ MAGIC BENTO GRID FOR CATEGORIES */}
          <MagicBento>
            <div className="category-grid">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`category-card ${
                    selectedCategory === cat ? 'active' : ''
                  }`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  <span className="category-icon">📚</span>
                  <span className="category-name">{cat.toUpperCase()}</span>
                </button>
              ))}
            </div>
          </MagicBento>

          <section className="section">
            <h3 className="section-title">
              {selectedCategory.toUpperCase()} Books
            </h3>

            {loading ? (
              <p className="loading">Loading books...</p>
            ) : books.length > 0 ? (
              <div className="book-grid">
                {books.map((book) => (
                  <BookCard key={book.key} book={book} />
                ))}
              </div>
            ) : (
              <p className="no-books">No books found in this category.</p>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}

export default Category