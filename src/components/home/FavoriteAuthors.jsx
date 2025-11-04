import { useEffect, useState } from 'react'
import { searchBooks } from '../../api/openLibraryApi'
import AuthorPlaceholder from '../utils/AuthorPlaceholder'

const FavoriteAuthors = () => {
  const [authors, setAuthors] = useState([])

  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        const authorNames = [
          'George R. R. Martin',
          'J. K. Rowling',
          'Stephen King',
          'J. R. R. Tolkien',
          'Paulo Coelho',
          'Agatha Christie',
          'Ernest Hemingway',
          'Mark Twain',
        ]

        const authorData = authorNames.map((name) => ({
          id: name.replace(/\s+/g, '-'),
          name: name,
          works: Math.floor(Math.random() * 50) + 10,
        }))

        setAuthors(authorData)
      } catch (error) {
        console.error('Error:', error)
      }
    }

    fetchAuthors()
  }, [])

  return (
    <div>
      {/* Section Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Favorite Authors
          </h2>
          <p className="text-gray-600 mt-2">Most popular authors</p>
        </div>
        <button className="text-purple-600 font-semibold hover:text-purple-700">
          View All →
        </button>
      </div>

      {/* Authors Grid - Horizontal Scroll on Mobile, Grid on Desktop */}
      <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
        {authors.map((author) => (
          <div key={author.id} className="text-center hover:transform hover:scale-110 transition-transform cursor-pointer">
            {/* Avatar */}
            <div className="mb-3 flex justify-center">
              <AuthorPlaceholder name={author.name} size="md" />
            </div>

            {/* Author Name */}
            <p className="text-sm font-semibold text-gray-900 line-clamp-2">
              {author.name}
            </p>

            {/* Works Count */}
            <p className="text-xs text-gray-600">
              {author.works} works
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FavoriteAuthors