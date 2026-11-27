import { useEffect, useState } from 'react'
import BookCard from './BookCard'
import BookSkeleton from './BookSkeleton'

const API_URL = import.meta.env.VITE_API_URL

function BookGrid({ genreId, search, sortBy }) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchBooks() {
      try {
        setLoading(true)
        setError('')

        const params = new URLSearchParams()

        if (genreId) params.append('genreId', genreId)
        if (search) params.append('search', search)

        params.append('page', '1')
        params.append('limit', '100')

        const response = await fetch(
          `${API_URL}/books?${params.toString()}`
        )

        if (!response.ok) {
          throw new Error(`Failed to fetch books (${response.status})`)
        }

        const result = await response.json()

        const bookList = Array.isArray(result)
          ? result
          : Array.isArray(result.data)
            ? result.data
            : Array.isArray(result.books)
              ? result.books
              : []

        setBooks(bookList)
      } catch (err) {
        setError(err.message || 'Something went wrong while loading books.')
      } finally {
        setLoading(false)
      }
    }

    fetchBooks()
  }, [genreId, search])

  // Sort books alphabetically
  const sortedBooks = [...books].sort((a, b) => {
    const field = sortBy === 'author' ? 'author' : 'title'

    return (a[field] || '').localeCompare(
      b[field] || '',
      undefined,
      { sensitivity: 'base' }
    )
  })

  if (loading) {
  return (
    <section className="book-grid-section">
      <div className="book-grid-heading">
        <h2>Our Books</h2>
      </div>

      <div className="book-grid">
        {Array.from({ length: 8 }).map((_, index) => (
          <BookSkeleton key={index} />
        ))}
      </div>
    </section>
  )

  }

  if (error) {
    return (
      <section className="book-grid-section">
        <div className="error-message">
          <h2>Unable to load books</h2>
          <p>{error}</p>
          <p>Please check that the backend server is running.</p>
        </div>
      </section>
    )
  }

  if (sortedBooks.length === 0) {
    return (
      <section className="book-grid-section">
        <div className="empty-state">
          <h2>No books found</h2>
          <p>
            Try changing your search term or selecting a different genre.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="book-grid-section">
      <div className="book-grid-heading">
        <h2>Our Books</h2>
        <p>{sortedBooks.length} book(s) found</p>
      </div>

      <div className="book-grid">
        {sortedBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  )
}

export default BookGrid