import { Link } from "react-router";
export default function NotFoundPage() {
  return <section className="not-found-movie"><p className="eyebrow">404 / СТРАНИЦА НЕ НАЙДЕНА</p><h1>Похоже, этот кадр потерялся.</h1><p>Вернитесь на главную и продолжите выбирать кино.</p><Link to="/" className="primary-button">На главную →</Link></section>;
}
