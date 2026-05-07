import { useEffect, useState } from "react";
import MovieForm from "./components/MovieForm.jsx";
import MovieList from "./components/MovieList.jsx";
import "./App.css";


const API_BASE = import.meta.env.VITE_API_URL || "";
const API_URL = `${API_BASE}/api/movies`;

export default function App() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    fetchMovies();
  }, []);

  async function fetchMovies() {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to load movies");
      const data = await res.json();
      setMovies(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

 
  async function handleAdd(movieData) {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(movieData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add movie");

      
      setMovies((prev) => [data, ...prev]);
      setError("");
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }


  async function handleDelete(id) {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to delete movie");
      }
      setMovies((prev) => prev.filter((m) => m._id !== id));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="app">
      <header className="header">
        <h1>
          MOVIE <span>WATCH</span>LIST
        </h1>
        <p>Films to watch, films you've conquered.</p>
      </header>

      <MovieForm onAdd={handleAdd} />

      {error && <div className="error">⚠ {error}</div>}

      {loading ? (
        <div className="empty">Loading...</div>
      ) : (
        <>
          <MovieList movies={movies} onDelete={handleDelete} />
          {movies.length > 0 && (
            <p className="counter">
              {movies.length} {movies.length === 1 ? "film" : "films"} on your list
            </p>
          )}
        </>
      )}
    </main>
  );
}
