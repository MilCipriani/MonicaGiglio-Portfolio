import { Link } from 'react-router'
import logo from '../assets/logo.svg'

export default function NavBar() {
  return (
    <header className="navbar">
      <nav className="site-container navbar-inner" aria-label="Main">
        <Link to="/" className="navbar-brand">
          <img src={logo} alt="" className="navbar-logo" />
          <span className="navbar-brand-name">Monica Giglio</span>
        </Link>
        <div className="navbar-routes">
          <Link to="/#services" className="navbar-link">Servizi</Link>
          <Link to="/history" className="navbar-link">Storia</Link>
          <Link to="/#contacts" className="navbar-link">Contatti</Link>
          <a
            href="https://inlumine.es/"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-button"
          >
            In Lumine
          </a>
        </div>
      </nav>
    </header>
  );
}
