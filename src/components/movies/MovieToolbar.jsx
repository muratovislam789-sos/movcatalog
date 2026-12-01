export default function MovieToolbar({ query, onQueryChange, genre, onGenreChange, sort, onSortChange, genres, onReset }) {
  return (
    <div className="toolbar" aria-label="Поиск и фильтры фильмов">
      <label className="search-wrap"><span className="sr-only">Поиск фильма</span><span aria-hidden="true">⌕</span><input className="search" value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Название или описание…" /></label>
      <label className="select-wrap"><span className="sr-only">Жанр</span><select className="filter" value={genre} onChange={(event) => onGenreChange(event.target.value)}><option value="all">Все жанры</option>{genres.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
      <label className="select-wrap"><span className="sr-only">Сортировка</span><select className="filter" value={sort} onChange={(event) => onSortChange(event.target.value)}><option value="default">По умолчанию</option><option value="rating-desc">Сначала рейтинг</option><option value="year-desc">Сначала новые</option><option value="title-asc">По названию</option></select></label>
      <button className="reset-button" type="button" onClick={onReset}>Сбросить</button>
    </div>
  );
}
