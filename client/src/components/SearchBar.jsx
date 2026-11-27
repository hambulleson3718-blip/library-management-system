import { useEffect, useState } from 'react'

function SearchBar({ onSearch }) {
  const [input, setInput] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(input.trim())
    }, 500)

    // Cleanup: cancel the previous timer when the user types again
    return () => {
      clearTimeout(timer)
    }
  }, [input, onSearch])

  return (
    <div className="search-bar">
      <label htmlFor="book-search">Search books</label>

      <input
        id="book-search"
        type="search"
        placeholder="Search by book title or author..."
        value={input}
        onChange={(event) => setInput(event.target.value)}
      />
    </div>
  )
}

export default SearchBar