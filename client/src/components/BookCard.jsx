import { Link } from 'react-router-dom'

function BookCard({ book }) {
  return (
    <article className="book-card">
      <div className="book-card-cover">
        <span className="book-icon">📚</span>
      </div>

      <div className="book-card-content">
        <h3 className="book-title">{book.title}</h3>

        <p className="book-author">
          By {book.author}
        </p>

        <p className="book-genre">
          {book.genre?.name || 'Uncategorized'}
        </p>

        <p className="book-copies">
          Copies available in catalog: {book.totalCopies ?? 0}
        </p>

        <Link to={`/books/${book.id}`} className="view-details-button">
          View Details
        </Link>
      </div>
    </article>
  )
}

export default BookCard