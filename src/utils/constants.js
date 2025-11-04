// Book genres for filtering
export const GENRES = [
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
  'Adventure',
  'Horror',
  'Drama',
]

// Sort options
export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Most Relevant' },
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'popular', label: 'Most Popular' },
]

// Rating options
export const RATING_OPTIONS = [
  { value: '4+', label: '4+ Stars' },
  { value: '3+', label: '3+ Stars' },
  { value: '2+', label: '2+ Stars' },
  { value: '1+', label: '1+ Stars' },
]

// Featured authors (for demo)
export const FEATURED_AUTHORS = [
  'J.K. Rowling',
  'George R.R. Martin',
  'Stephen King',
  'Agatha Christie',
  'Paulo Coelho',
  'Haruki Murakami',
]

// Newsletter
export const NEWSLETTER_PLACEHOLDER = 'Enter your email address'

// Pagination
export const ITEMS_PER_PAGE = 12

// Colors
export const COLORS = {
  primary: '#f59e0b',
  secondary: '#8b5cf6',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
  light: '#f3f4f6',
  dark: '#1f2937',
}

// Messages
export const MESSAGES = {
  NO_RESULTS: 'No books found. Try a different search.',
  ERROR: 'Something went wrong. Please try again.',
  LOADING: 'Loading...',
  SUCCESS: 'Success!',
  ADDED_TO_FAVORITES: 'Added to favorites!',
  REMOVED_FROM_FAVORITES: 'Removed from favorites.',
}