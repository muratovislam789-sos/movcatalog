import { useMemo, useState } from "react";
import { Link } from "react-router";
import { movies } from "../data/movies";
import MovieList from "../components/movies/MovieList";

export default function HomePage() {
  const [showAll, setShowAll] = useState(false);
  const featured = useMemo(() => [...movies].sort((a, b) => b.rating - a.rating).slice(0, showAll ? movies.length : 4), [showAll]);
  return (
    <>
      <section className="hero">
        <div className="hero-copy"><p className="eyebrow">ВАША СЛЕДУЮЩАЯ ИСТОРИЯ</p><h1>Кино, которое<br /><span>остаётся с вами.</span></h1><p>Подборка фильмов, к которым хочется возвращаться. Исследуйте коллекцию и найдите свой следующий любимый фильм.</p><Link className="primary-button" to="/movies">Открыть каталог <span aria-hidden="true">→</span></Link></div>
        <div className="hero-art" aria-label="Киноплёнка"><div className="film-orb"><span>✦</span><small>КАДР<br />ЗА КАДРОМ</small></div><span className="art-caption">MOVIE NIGHT / EST. 2024</span></div>
      </section>
      <section className="featured-section"><div className="section-heading"><div><p className="eyebrow">ВЫБОР РЕДАКЦИИ</p><h2>Фильмы с высоким рейтингом</h2></div><button type="button" className="text-button" onClick={() => setShowAll((value) => !value)}>{showAll ? "Свернуть ↑" : "Показать все →"}</button></div><MovieList movies={featured} /></section>
    </>
  );
}
