import { useMemo, useState } from "react";
import { movies, genres } from "../data/movies";
import MovieList from "../components/movies/MovieList";
import MovieToolbar from "../components/movies/MovieToolbar";

export default function MoviesPage() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("all");
  const [sort, setSort] = useState("default");
  const visibleMovies = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("ru");
    const result = movies.filter((movie) => {
      const matchesQuery = `${movie.title} ${movie.description} ${movie.director}`.toLocaleLowerCase("ru").includes(normalizedQuery);
      return matchesQuery && (genre === "all" || movie.genre === genre);
    });
    if (sort === "rating-desc") result.sort((a, b) => b.rating - a.rating);
    if (sort === "year-desc") result.sort((a, b) => b.year - a.year);
    if (sort === "title-asc") result.sort((a, b) => a.title.localeCompare(b.title, "ru"));
    return result;
  }, [query, genre, sort]);
  const reset = () => { setQuery(""); setGenre("all"); setSort("default"); };
  return (
    <section>
      <div className="page-heading"><div><p className="eyebrow">КОЛЛЕКЦИЯ</p><h1>Каталог фильмов</h1><p className="lead">Выберите историю для следующего вечера.</p></div><div className="catalog-count"><strong>{movies.length}</strong><span>фильмов</span></div></div>
      <MovieToolbar query={query} onQueryChange={setQuery} genre={genre} onGenreChange={setGenre} sort={sort} onSortChange={setSort} genres={genres} onReset={reset} />
      <p className="result-count">Найдено фильмов: <strong>{visibleMovies.length}</strong></p>
      <MovieList movies={visibleMovies} />
    </section>
  );
}
