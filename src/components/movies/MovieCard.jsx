import { Link } from "react-router";

export default function MovieCard({ movie }) {
  return (
    <li className="movie-card">
      <div className="movie-card-top"><span className="genre-tag">{movie.genre}</span><span className="rating">★ {movie.rating.toFixed(1)}</span></div>
      <h3 className="movie-title">{movie.title}</h3>
      <p className="movie-meta">{movie.year} <span>•</span> {movie.duration} мин.</p>
      <p className="movie-description">{movie.description}</p>
      <Link className="card-link" to={`/movies/${movie.id}`}>Подробнее <span aria-hidden="true">→</span></Link>
    </li>
  );
}
