export default function MovieList({ movies, onDelete }) {
  if (movies.length === 0) {
    return (
      <div className="empty">
        <strong>Your watchlist is empty</strong>
        Add a movie above to get started 🎬
      </div>
    );
  }

  return (
    <ul className="list">
      {movies.map((movie) => (
        <li key={movie._id} className="movie">
          <div className="movie-info">
            <h3>{movie.title}</h3>
            <div className="movie-meta">
              {movie.genre && <span className="tag">{movie.genre}</span>}
              {movie.year && (
                <>
                  <span className="dot">•</span>
                  <span>{movie.year}</span>
                </>
              )}
            </div>
          </div>
          <button
            className="delete-btn"
            onClick={() => onDelete(movie._id)}
            aria-label={`Delete ${movie.title}`}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
