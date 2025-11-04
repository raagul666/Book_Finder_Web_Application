import { useContext, useCallback } from 'react'
import { FavoritesContext } from '../context/FavoritesContext'

/**
 * Custom hook for managing favorite books
 * Provides add, remove, and check favorite status
 */
export const useFavorites = () => {
  const context = useContext(FavoritesContext)

  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider')
  }

  const { favorites, addFavorite, removeFavorite } = context

  const isFavorite = useCallback(
    (bookId) => {
      return favorites.some((fav) => fav.key === bookId)
    },
    [favorites]
  )

  const toggleFavorite = useCallback(
    (book) => {
      if (isFavorite(book.key)) {
        removeFavorite(book.key)
      } else {
        addFavorite(book)
      }
    },
    [isFavorite, addFavorite, removeFavorite]
  )

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    toggleFavorite,
  }
}