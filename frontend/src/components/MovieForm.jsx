import { useState } from "react";

export default function MovieForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return; 

    setSubmitting(true);
    const ok = await onAdd({
      title: title.trim(),
      genre: genre.trim() || undefined,
      year: year ? Number(year) : undefined,
    });
    setSubmitting(false);

   
    if (ok) {
      setTitle("");
      setGenre("");
      setYear("");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Movie title *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Genre"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      />
      <input
        type="number"
        placeholder="Year"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        min="1888"
        max="2100"
      />
      <button type="submit" disabled={submitting || !title.trim()}>
        {submitting ? "Adding..." : "Add"}
      </button>
    </form>
  );
}
