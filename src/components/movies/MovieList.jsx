import MovieCard from "./MovieCard";

export default function MovieList({ movies, emptyMessage = "Фильмы не найдены. Измените условия поиска." }) {
  if (!movies.length) return <p className="empty-state">{emptyMessage}</p>;
  return <ul className="movie-list">{movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</ul>;
}
