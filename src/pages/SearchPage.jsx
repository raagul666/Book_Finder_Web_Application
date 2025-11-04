import { useSearchParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import SearchBar from '../components/search/SearchBar'
import FilterSidebar from '../components/search/FilterSidebar'
import SearchResults from '../components/search/SearchResults'
import { useBookSearch } from '../hooks/useBookSearch'

/**
 * Search page
 * Displays search results with filters
 */
const SearchPage = () => {
  const [searchParams] = useSearchParams()
  const { books, loading, error, performSearch } = useBookSearch()
  const [filters, setFilters] = useState({
    genre: '',
    year: '',
    rating: '',
    sort: 'relevance',
  })

  const query = searchParams.get('q') || ''

  useEffect(() => {
    if (query) {
      performSearch(query)
    }
  }, [query])

  const handleFilterChange = (key, value) => {
    if (key === 'reset') {
      setFilters({
        genre: '',
        year: '',
        rating: '',
        sort: 'relevance',
      })
    } else {
      setFilters((prev) => ({ ...prev, [key]: value }))
    }
  }

  return (
    <div className="py-8 bg-gray-50 min-h-screen">
      <div className="container-custom mb-12">
        {/* Search Bar */}
        <SearchBar
          onSearch={performSearch}
          loading={loading}
        />
      </div>

      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <FilterSidebar filters={filters} onFilterChange={handleFilterChange} />
          </div>

          {/* Search Results */}
          <div className="lg:col-span-3">
            <SearchResults
              books={books}
              loading={loading}
              error={error}
              totalResults={books.length}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchPage