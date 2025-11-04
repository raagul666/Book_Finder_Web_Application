/**
 * Format book data from API response
 * @param {Object} book - Raw book object from API
 * @returns {Object} - Formatted book object
 */
export const formatBook = (book) => {
  return {
    key: book.key,
    title: book.title || 'Unknown Title',
    author: book.author_name ? book.author_name[0] : 'Unknown Author',
    authors: book.author_name || [],
    cover: book.cover_id,
    year: book.first_publish_year || 'Unknown',
    edition: book.edition_count || 1,
    isbn: book.isbn ? book.isbn[0] : null,
    description: book.description || 'No description available',
    pages: book.number_of_pages_median || null,
    language: book.language ? book.language[0] : 'en',
    rating: Math.random() * 5, // Mock rating
  }
}

/**
 * Format author data from API response
 * @param {Object} author - Raw author object from API
 * @returns {Object} - Formatted author object
 */
export const formatAuthor = (author) => {
  return {
    key: author.key,
    name: author.name || 'Unknown',
    birthDate: author.birth_date || null,
    deathDate: author.death_date || null,
    bio: author.bio || 'No biography available',
    topWorks: author.top_work || 'N/A',
    workCount: author.work_count || 0,
  }
}

/**
 * Format search results
 * @param {Object} results - Raw API results
 * @returns {Array} - Formatted books array
 */
export const formatSearchResults = (results) => {
  if (!results || !results.docs) return []
  return results.docs.map(formatBook)
}

/**
 * Paginate array
 * @param {Array} array - Array to paginate
 * @param {number} currentPage - Current page
 * @param {number} itemsPerPage - Items per page
 * @returns {Array} - Paginated array
 */
export const paginateArray = (array, currentPage = 1, itemsPerPage = 12) => {
  const startIndex = (currentPage - 1) * itemsPerPage
  return array.slice(startIndex, startIndex + itemsPerPage)
}

/**
 * Calculate total pages
 * @param {number} totalItems - Total items
 * @param {number} itemsPerPage - Items per page
 * @returns {number} - Total pages
 */
export const calculateTotalPages = (totalItems, itemsPerPage = 12) => {
  return Math.ceil(totalItems / itemsPerPage)
}