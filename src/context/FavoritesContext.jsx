import { createContext, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

export const FavoritesContext = createContext()

/**
 * Provider component for managing favorite books globally
 * Stores favorites in localStorage
 */
export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useLocalStorage('bookFavorites', [])

  // Add book to favorites
  const addFavorite = useCallback(
    (book) => {
      setFavorites((prevFavorites) => {
        // Check if book already exists
        const exists = prevFavorites.some((fav) => fav.key === book.key)
        if (exists) return prevFavorites

        return [...prevFavorites, book]
      })
    },
    [setFavorites]
  )

  // Remove book from favorites
  const removeFavorite = useCallback(
    (bookId) => {
      setFavorites((prevFavorites) =>
        prevFavorites.filter((fav) => fav.key !== bookId)
      )
    },
    [setFavorites]
  )

  // Clear all favorites
  const clearFavorites = useCallback(() => {
    setFavorites([])
  }, [setFavorites])

  const value = {
    favorites,
    addFavorite,
    removeFavorite,
    clearFavorites,
  }

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}