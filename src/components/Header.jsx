import { NavLink } from "react-router";

export default function Header() {
  const linkClass = ({ isActive }) => isActive ? "nav-link active" : "nav-link";
  return <header className="header"><NavLink to="/" className="brand"><span className="brand-icon">▶</span><span>КИНО<span className="brand-light">ТЕКА</span></span></NavLink><nav aria-label="Основная навигация"><NavLink to="/" end className={linkClass}>Главная</NavLink><NavLink to="/movies" className={linkClass}>Каталог</NavLink><NavLink to="/favorites" className={linkClass}>Избранное</NavLink><NavLink to="/about" className={linkClass}>О проекте</NavLink></nav><NavLink className="header-cta" to="/movies">Найти фильм <span>↗</span></NavLink></header>;
}
