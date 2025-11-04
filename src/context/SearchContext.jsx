import { createContext, useReducer, useCallback } from 'react'

export const SearchContext = createContext()

const initialState = {
  query: '',
  filters: {
    genre: '',
    year: '',
    rating: '',
  },
  sortBy: 'relevance',
}

const searchReducer = (state, action) => {
  switch (action.type) {
    case 'SET_QUERY':
      return { ...state, query: action.payload }

    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.payload.key]: action.payload.value },
      }

    case 'SET_SORT':
      return { ...state, sortBy: action.payload }

    case 'RESET_FILTERS':
      return initialState

    default:
      return state
  }
}

/**
 * Provider component for managing search state globally
 */
export const SearchProvider = ({ children }) => {
  const [state, dispatch] = useReducer(searchReducer, initialState)

  const setQuery = useCallback((query) => {
    dispatch({ type: 'SET_QUERY', payload: query })
  }, [])

  const setFilter = useCallback((key, value) => {
    dispatch({ type: 'SET_FILTER', payload: { key, value } })
  }, [])

  const setSort = useCallback((sortBy) => {
    dispatch({ type: 'SET_SORT', payload: sortBy })
  }, [])

  const resetFilters = useCallback(() => {
    dispatch({ type: 'RESET_FILTERS' })
  }, [])

  const value = {
    ...state,
    setQuery,
    setFilter,
    setSort,
    resetFilters,
  }

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  )
}

export const useSearch = () => {
  const context = useContext(SearchContext)
  if (!context) {
    throw new Error('useSearch must be used within SearchProvider')
  }
  return context
}