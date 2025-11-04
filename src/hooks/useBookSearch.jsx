import { useState, useCallback } from 'react'
import { searchBooks, getBooksByGenre } from '../api/openLibraryApi'

/**
 * Custom hook for book search functionality
 * Handles search query, loading state, error handling, and pagination
 */
export const useBookSearch = () => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalResults, setTotalResults] = useState(0)

  // Perform book search
  const performSearch = useCallback(async (query, page = 1) => {
    if (!query.trim()) {
      setBooks([])
      setError(null)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const result = await searchBooks(query, page)
      setBooks(result.docs || [])
      setTotalResults(result.numFound || 0)
      setCurrentPage(page)
    } catch (err) {
      setError(err.message || 'Failed to fetch books. Please try again.')
      setBooks([])
    } finally {
      setLoading(false)
    }
  }, [])

  // Search by genre
  const searchByGenre = useCallback(async (genre) => {
    setLoading(true)
    setError(null)

    try {
      const result = await getBooksByGenre(genre)
      setBooks(result.docs || [])
      setTotalResults(result.numFound || 0)
    } catch (err) {
      setError(err.message || 'Failed to fetch books by genre.')
      setBooks([])
    } finally {
      setLoading(false)
    }
  }, [])

  // Clear search
  const clearSearch = useCallback(() => {
    setBooks([])
    setError(null)
    setCurrentPage(1)
    setTotalResults(0)
  }, [])

  return {
    books,
    loading,
    error,
    currentPage,
    totalResults,
    performSearch,
    searchByGenre,
    clearSearch,
  }
}