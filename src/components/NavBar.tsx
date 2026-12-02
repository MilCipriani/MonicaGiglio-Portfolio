import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import logo from '../assets/logo.svg'
import hamburgerIcon from '../assets/icons/HamburgerMenuIcon.svg'
import closeIcon from '../assets/icons/XMenuIcon.svg'

export default function NavBar() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  const [visibleSection, setVisibleSection] = useState<string | null>(null)
  // Section links are only active on the Homepage, where the sections live.
  const activeSection = pathname === '/' ? visibleSection : null

  // Scroll-spy: the Homepage section crossing the middle line of the viewport is active.
  useEffect(() => {
    if (pathname !== '/') return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setVisibleSection(entry.target.id)
          else setVisibleSection((current) => (current === entry.target.id ? null : current))
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const id of ['services', 'contacts']) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [pathname])

  // Escape closes the menu and gives the focus back to the toggle button.
  useEffect(() => {
    if (!open) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <header className="navbar">
      <nav
        className={`site-container navbar-inner${open ? ' navbar-inner--open' : ''}`}
        aria-label="Main"
      >
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <img src={logo} alt="" className="navbar-logo" />
          <span className="navbar-brand-name">Monica Giglio</span>
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="navbar-toggle"
          aria-expanded={open}
          aria-controls="navbar-menu"
          aria-label={open ? 'Chiudi il menu' : 'Apri il menu'}
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          <img src={open ? closeIcon : hamburgerIcon} alt="" />
        </button>
        <div id="navbar-menu" className={`navbar-routes${open ? ' navbar-routes--open' : ''}`}>
          <Link
            to="/#services"
            className="navbar-link"
            aria-current={activeSection === 'services' ? 'location' : undefined}
            onClick={closeMenu}
          >
            Servizi
          </Link>
          {/* NavLink sets aria-current="page" on /history */}
          <NavLink to="/history" className="navbar-link" onClick={closeMenu}>Conoscimi</NavLink>
          <Link
            to="/#contacts"
            className="navbar-link"
            aria-current={activeSection === 'contacts' ? 'location' : undefined}
            onClick={closeMenu}
          >
            Contatti
          </Link>
          <a
            href="https://inlumine.es/"
            target="_blank"
            rel="noopener noreferrer"
            className="button-primary button-primary--blue"
            onClick={closeMenu}
          >
            In Lumine
          </a>
        </div>
      </nav>
    </header>
  );
}
