const API_URL = 'http://localhost:5000/api'

export const searchBooks = async (query, page = 1, limit = 20) => {
  try {
    console.log('🔍 Searching books:', query)

    const url = `${API_URL}/search.json?title=${encodeURIComponent(query)}&page=${page}&limit=${limit}`

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const data = await response.json()
    console.log(`✅ Found ${data.docs?.length || 0} books`)
    return data
  } catch (error) {
    console.error('❌ Search error:', error.message)
    return { docs: [] }
  }
}

export const searchBySubject = async (subject, limit = 20) => {
  try {
    const url = `${API_URL}/subjects/${encodeURIComponent(subject)}.json?limit=${limit}`

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('❌ Subject search error:', error.message)
    return { works: [] }
  }
}

export const searchByAuthor = async (authorName, limit = 20) => {
  try {
    const url = `${API_URL}/search.json?author=${encodeURIComponent(authorName)}&limit=${limit}`

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('❌ Author search error:', error.message)
    return { docs: [] }
  }
}

export const getBookCoverURL = (coverId, size = 'M') => {
  if (!coverId) return null
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`
}