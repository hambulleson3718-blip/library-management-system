function BookSkeleton() {
  return (
    <div className="book-card skeleton-card">
      <div className="skeleton-cover"></div>

      <div className="skeleton-content">
        <div className="skeleton-line skeleton-title"></div>
        <div className="skeleton-line skeleton-author"></div>
        <div className="skeleton-line skeleton-genre"></div>
        <div className="skeleton-line skeleton-copies"></div>
        <div className="skeleton-button"></div>
      </div>
    </div>
  )
}

export default BookSkeleton 