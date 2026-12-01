import MovieList from "../components/movies/MovieList";

export default function FavoritesPage() {
  return <section><p className="eyebrow">ВАША КОЛЛЕКЦИЯ</p><h1>Избранное</h1><p className="lead">Сохраняйте фильмы, которые хотите посмотреть позже.</p><MovieList movies={[]} emptyMessage="Пока здесь пусто. Добавление избранного появится в следующей части работы." /></section>;
}
