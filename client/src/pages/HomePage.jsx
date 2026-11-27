import { useEffect, useState } from 'react'
import BookGrid from '../components/BookGrid'
import SearchBar from '../components/SearchBar'

const API_URL = import.meta.env.VITE_API_URL

function HomePage() {
  const [search, setSearch] = useState('')
  const [genreId, setGenreId] = useState('')
  const  [sortBy, setSortBy] =useState('title')
  const [genres, setGenres] = useState([])
  const [genreError, setGenreError] = useState('')

  // Fetch genres when the homepage loads
  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await fetch(`${API_URL}/genres`)

        if (!response.ok) {
          throw new Error('Failed to load genres')
        }

        const data = await response.json()

        setGenres(Array.isArray(data) ? data : data.data || [])
      } catch (error) {
        setGenreError(error.message)
      }
    }

    fetchGenres()
  }, [])

  return (
    <main className="home-page">
      <header className="catalog-header">
        <h1>Library Catalog</h1>
        <p>Discover, explore, and find your next great read.</p>
      </header>

      <section className="catalog-controls">
        <SearchBar onSearch={setSearch} />

        <div className="genre-filter">
          <label htmlFor="genre-filter">Filter by genre:</label>

          <select
            id="genre-filter"
            value={genreId}
            onChange={(event) => setGenreId(event.target.value)}
          >
            <option value="">All Genres</option>

            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>

          {genreError && <p className="error-message">{genreError}</p>}
        </div>
        <div className="sort-filter">
  <label htmlFor="sort-filter">Sort books by:</label>
  <select
    id="sort-filter"
    value={sortBy}
    onChange={(event) => setSortBy(event.target.value)}
  >
    <option value="title">Title (A–Z)</option>
    <option value="author">Author (A–Z)</option>
  </select>
</div>

      </section>

      <BookGrid genreId={genreId} search={search} sortBy={sortBy} />
    </main>
  )
}

export default HomePage