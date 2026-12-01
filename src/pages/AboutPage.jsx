import { movies } from "../data/movies";

export default function AboutPage() {
  return <section className="about-page"><p className="eyebrow">О ПРОЕКТЕ</p><h1>Истории на большом экране</h1><p className="lead">Movie Catalog — небольшой путеводитель по фильмам для тех, кто любит хорошее кино.</p><div className="about-stats"><div><strong>{movies.length}</strong><span>фильмов в каталоге</span></div><div><strong>{new Set(movies.map((movie) => movie.genre)).size}</strong><span>жанров</span></div><div><strong>2026</strong><span>учебный проект</span></div></div></section>;
}
