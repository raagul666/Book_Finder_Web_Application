import { useState } from 'react'
import { SearchIcon } from '../../assets/icons/svgIcons'
import { debounce } from '../../utils/helpers'

/**
 * Search bar component
 * For search page with suggestions
 */
const SearchBar = ({ onSearch, loading }) => {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query)
      setShowSuggestions(false)
    }
  }

  const handleInputChange = (e) => {
    const value = e.target.value
    setQuery(value)

    if (value.length > 2) {
      setShowSuggestions(true)
      // Mock suggestions
      const mockSuggestions = [
        `${value} - Fiction`,
        `${value} - Mystery`,
        `${value} - Science Fiction`,
      ]
      setSuggestions(mockSuggestions)
    } else {
      setShowSuggestions(false)
    }
  }

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          placeholder="Search by title, author, or keyword..."
          value={query}
          onChange={handleInputChange}
          onFocus={() => query.length > 2 && setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          className="input-field pl-10 py-3 text-lg"
        />
        <SearchIcon size={20} className="absolute left-3 top-3.5 text-gray-400" />
        {loading && (
          <div className="absolute right-3 top-3.5 animate-spin">
            <SearchIcon size={20} className="text-amber-500" />
          </div>
        )}
      </form>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => {
                setQuery(suggestion.split(' - ')[0])
                onSearch(suggestion.split(' - ')[0])
                setShowSuggestions(false)
              }}
              className="w-full px-4 py-3 text-left hover:bg-gray-100 transition-all border-b last:border-b-0"
            >
              <SearchIcon size={16} className="inline mr-2 text-gray-400" />
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default SearchBar