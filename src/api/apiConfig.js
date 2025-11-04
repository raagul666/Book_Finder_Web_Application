// Open Library API Configuration
export const API_BASE_URL = 'https://openlibrary.org'

export const API_ENDPOINTS = {
  SEARCH_BOOKS: '/search.json',
  SEARCH_AUTHORS: '/search/authors.json',
  GET_BOOK: '/books/',
  GET_AUTHOR: '/authors/',
  GET_AUTHOR_WORKS: '/authors/{id}/works.json',
  COVERS_URL: 'https://covers.openlibrary.org',
  TRENDING: '/trending/now.json',
}

export const API_DEFAULTS = {
  LIMIT: 12,
  RESULTS_PER_PAGE: 12,
  TIMEOUT: 10000,
}

export const BOOK_GENRES = [
  'Fiction',
  'Science Fiction',
  'Fantasy',
  'Mystery',
  'Romance',
  'Thriller',
  'Young Adult',
  'Non-Fiction',
  'Biography',
  'History',
  'Self-Help',
  'Poetry',
]

export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
]