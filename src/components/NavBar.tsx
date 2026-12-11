import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import hamburgerIcon from '../assets/icons/HamburgerMenuIcon.svg'
import closeIcon from '../assets/icons/XMenuIcon.svg'
import useLanguage from '../translations/useLanguage'
import { LANGUAGES, type Language } from '../translations/types'
import { PATHS, pageFromPath } from '../routes'

// Each language named in itself, whatever the page's language: not part of the translations.
const LANGUAGE_NAMES: Record<Language, string> = { it: 'Italiano', es: 'Español' }

export default function NavBar() {
  const { language, t, path } = useLanguage()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  const page = pageFromPath(pathname)
  const isHome = page === 'home'
  const [visibleSection, setVisibleSection] = useState<string | null>(null)
  // Section links are only active on the Homepage, where the sections live.
  const activeSection = isHome ? visibleSection : null

  // Scroll-spy: the Homepage section crossing the middle line of the viewport is active.
  useEffect(() => {
    if (!isHome) return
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
  }, [isHome, pathname])

  // While the menu is open: Escape closes it and gives the focus back to the toggle button;
  // a tap or click outside the bar closes it and leaves the focus where the user pointed.
  useEffect(() => {
    if (!open) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    function handlePointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <header className="navbar">
      <nav
        ref={navRef}
        className={`site-container navbar-inner${open ? ' navbar-inner--open' : ''}`}
        aria-label={t('nav.label')}
      >
        <Link to={path('home')} className="navbar-brand" onClick={closeMenu}>
          <img src="/favicon.svg" alt="" className="navbar-logo" />
          <span className="navbar-brand-name">Monica Giglio</span>
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="navbar-toggle"
          aria-expanded={open}
          aria-controls="navbar-menu"
          aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          <img src={open ? closeIcon : hamburgerIcon} alt="" />
        </button>
        <div id="navbar-menu" className={`navbar-routes${open ? ' navbar-routes--open' : ''}`}>
          <Link
            to={`${path('home')}#services`}
            className="navbar-link"
            aria-current={activeSection === 'services' ? 'location' : undefined}
            onClick={closeMenu}
          >
            {t('nav.services')}
          </Link>
          {/* NavLink sets aria-current="page" on the History page */}
          <NavLink to={path('history')} className="navbar-link" onClick={closeMenu}>{t('nav.history')}</NavLink>
          <Link
            to={`${path('home')}#contacts`}
            className="navbar-link"
            aria-current={activeSection === 'contacts' ? 'location' : undefined}
            onClick={closeMenu}
          >
            {t('nav.contacts')}
          </Link>
          {/* Each language is a link to the same page in that language (the Homepage from the
              404 page). The label is the language's full name, always in that language, and it
              contains the visible "IT" / "ES" (so voice control can still say "click IT"); lang
              makes screen readers pronounce it in that language, hreflang tells crawlers the
              target's language, aria-current marks the one in use. */}
          <div className="navbar-lang" role="group" aria-label={t('nav.language')}>
            {LANGUAGES.map((code) => (
              <Link
                key={code}
                to={PATHS[code][page ?? 'home']}
                aria-label={LANGUAGE_NAMES[code]}
                lang={code}
                hrefLang={code}
                aria-current={language === code ? 'true' : undefined}
                onClick={closeMenu}
              >
                {code.toUpperCase()}
              </Link>
            ))}
          </div>
          <a
            href="https://inlumine.es/"
            target="_blank"
            rel="noopener noreferrer"
            className="button-primary button-primary--blue"
            onClick={closeMenu}
          >
            {t('nav.inLumine')}
          </a>
        </div>
      </nav>
    </header>
  );
}
