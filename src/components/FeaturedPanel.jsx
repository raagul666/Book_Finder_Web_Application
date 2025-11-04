const FeaturedPanel = ({ book }) => {
  if (!book) return null

  return (
    <aside className="featured-panel">
      <div className="featured-book-cover">
        <img
          src={book.cover || '/placeholder-book.png'}
          alt={book.title}
          className="featured-book-image"
        />
        <h2 className="featured-book-title">{book.title}</h2>
        <p className="featured-book-author">by {book.author}</p>

        <div className="featured-rating">
          <span>⭐</span>
          <span>⭐</span>
          <span>⭐</span>
          <span>⭐</span>
          <span>⭐</span>
          <span style={{ marginLeft: '0.5rem' }}>4.8</span>
        </div>
      </div>

      <div className="featured-stats">
        <div className="featured-stat">
          <span className="featured-stat-value">320</span>
          <span className="featured-stat-label">Pages</span>
        </div>
        <div className="featured-stat">
          <span className="featured-stat-value">643</span>
          <span className="featured-stat-label">Ratings</span>
        </div>
        <div className="featured-stat">
          <span className="featured-stat-value">110</span>
          <span className="featured-stat-label">Reviews</span>
        </div>
      </div>

      <p className="featured-description">
        Company Of One offers a refreshingly original business strategy that's focused
        on a commitment to being better instead of bigger. Why? Because staying small
        providers one with the freedom to pursue more meaningful...
      </p>

      <button className="read-now-btn">
        <span>Read Now</span>
        <span>📖</span>
      </button>
    </aside>
  )
}

export default FeaturedPanel