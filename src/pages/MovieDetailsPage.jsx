import { Link, useParams } from "react-router";
import { getMovieById } from "../data/movies";

export default function MovieDetailsPage() {
  const { movieId } = useParams();
  const movie = getMovieById(movieId);
  if (!movie) return <section className="not-found-movie"><p className="eyebrow">КАДР НЕ НАЙДЕН</p><h1>Такого фильма нет</h1><p>Возможно, ссылка устарела или фильм ещё не попал в каталог.</p><Link className="primary-button" to="/movies">← Вернуться в каталог</Link></section>;
  return (
    <article className="detail-page">
      <Link className="back-link" to="/movies">← Все фильмы</Link>
      <div className="detail-hero"><div className="detail-poster"><span className="poster-mark">✦</span><span className="poster-genre">{movie.genre}</span><span className="poster-year">{movie.year}</span></div><div className="detail-copy"><p className="eyebrow">ИСТОРИЯ № {String(movie.id).padStart(2, "0")}</p><h1>{movie.title}</h1><p className="detail-lead">{movie.description}</p><div className="detail-rating"><span>★</span><strong>{movie.rating.toFixed(1)}</strong><small>оценка зрителей</small></div></div></div>
      <div className="detail-facts"><div><span>ГОД</span><strong>{movie.year}</strong></div><div><span>ЖАНР</span><strong>{movie.genre}</strong></div><div><span>РЕЖИССЁР</span><strong>{movie.director}</strong></div><div><span>ДЛИТЕЛЬНОСТЬ</span><strong>{movie.duration} мин.</strong></div></div>
    </article>
  );
}
