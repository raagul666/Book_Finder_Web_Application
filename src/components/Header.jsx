import { useState } from 'react'

const Header = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('')

  const handleInputChange = (e) => {
    const value = e.target.value
    setSearchQuery(value)
    if (value.trim()) {
      onSearch(value)
    } else {
      onSearch('')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      onSearch(searchQuery)
    }
  }

  return (
    <header className="header">
      <div className="search-container">
        <form onSubmit={handleSubmit} className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search your favourite books"
            value={searchQuery}
            onChange={handleInputChange}
          />
        </form>
      </div>
    </header>
  )
}

export default Header