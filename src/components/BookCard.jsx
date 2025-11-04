import { useState } from 'react'

// ✨ IMPORT GLARE ANIMATION
import GlareHoverAnimation from '../components/animationComponents/GlareHoverAnimation'

const BookCard = ({ book }) => {
  const [isFavorite, setIsFavorite] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const toggleFavorite = (e) => {
    e.stopPropagation()
    setIsFavorite(!isFavorite)
  }

  return (
    /* ✨ WRAP WITH GLARE ANIMATION */
    <GlareHoverAnimation>
      <div className="book-card fade-in">
        <div className="book-cover-container">
          {book.cover ? (
            <>
              {!imageLoaded && (
                <div className="book-cover-placeholder">📘</div>
              )}
              <img
                src={book.cover}
                alt={book.title}
                className="book-cover-img"
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageLoaded(false)}
                style={{ display: imageLoaded ? 'block' : 'none' }}
              />
            </>
          ) : (
            <div className="book-cover-placeholder">📘</div>
          )}

          <button
            className={`favorite-button ${isFavorite ? 'active' : ''}`}
            onClick={toggleFavorite}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>

        <div className="book-info">
          <h3 className="book-title">{book.title}</h3>
          <p className="book-author">{book.author}</p>
          {book.rating && (
            <div className="book-rating">
              <span>⭐ {book.rating}</span>
            </div>
          )}
        </div>
      </div>
    </GlareHoverAnimation>
  )
}

export default BookCard