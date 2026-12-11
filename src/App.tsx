import { useLayoutEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router'
import HomePage from './pages/Homepage'
import HistoryPage from './pages/HistoryPage'
import NotFoundPage from './pages/NotFoundPage'
import Footer from './components/Footer'
import NavBar from './components/NavBar'
import LanguageProvider from './translations/LanguageProvider'
import { LANGUAGES } from './translations/types'
import { PATHS, languageFromPath, pageFromPath } from './routes'
import useDocumentHead from './useDocumentHead'
import useReveal from './useReveal'

function App() {
  const { pathname, hash, key } = useLocation()
  // The URL is the only source of the language: /es/... is Spanish, the rest Italian.
  const language = languageFromPath(pathname)

  useReveal()
  useDocumentHead(language, pageFromPath(pathname))

  // Every navigation (key changes even when the URL stays the same): scroll to the
  // #section in the URL if there is one (scroll-margin-top keeps it below the NavBar),
  // otherwise to the top. Layout effect: runs before the browser paints, so the old
  // scroll position never shows on the new page.
  useLayoutEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash, key])

  return (
    <LanguageProvider language={language}>
      <NavBar />
      <main className="page-main">
        <Routes>
          {/* The same pages under each language's addresses (see routes.ts). */}
          {LANGUAGES.flatMap((code) => [
            <Route key={`${code}-home`} path={PATHS[code].home} element={<HomePage />} />,
            <Route key={`${code}-history`} path={PATHS[code].history} element={<HistoryPage />} />,
          ])}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </LanguageProvider>
  )
}

export default App
