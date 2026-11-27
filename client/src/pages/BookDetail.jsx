import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

function BookDetail() {
  const { id } = useParams()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchBook() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`${API_URL}/books/${id}`)

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Book not found.')
          }

          throw new Error('Failed to load book details.')
        }

        const data = await response.json()
        setBook(data.data || data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBook()
  }, [id])

  if (loading) {
    return (
      <main className="book-detail-page">
        <p className="loading-message">Loading book details...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="book-detail-page">
        <p className="error-message">{error}</p>
        <Link to="/">← Back to Catalog</Link>
      </main>
    )
  }

  if (!book) {
    return (
      <main className="book-detail-page">
        <p>Book information is unavailable.</p>
        <Link to="/">← Back to Catalog</Link>
      </main>
    )
  }

  return (
    <main className="book-detail-page">
      <Link to="/" className="back-link">
        ← Back to Catalog
      </Link>

      <article className="book-detail-card">
        <div className="book-detail-cover">
          <span>📚</span>
        </div>

        <div className="book-detail-information">
          <h1>{book.title}</h1>

          <p className="book-author">
            By {book.author}
          </p>

          <div className="book-information-list">
            <p>
              <strong>Genre:</strong>{' '}
              {book.genre?.name || book.genreName || 'Not specified'}
            </p>

            <p>
              <strong>ISBN:</strong>{' '}
              {book.isbn || 'Not available'}
            </p>

            <p>
              <strong>Total Copies:</strong>{' '}
              {book.totalCopies ?? 'Not specified'}
            </p>

            <p>
              <strong>Book ID:</strong> {book.id}
            </p>

            {book.createdAt && (
              <p>
                <strong>Date Added:</strong>{' '}
                {new Date(book.createdAt).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>
      </article>
    </main>
  )
}

export default BookDetail