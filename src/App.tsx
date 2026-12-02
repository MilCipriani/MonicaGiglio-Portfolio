import { useLayoutEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router'
import HomePage from './pages/Homepage'
import HistoryPage from './pages/HistoryPage'
import Footer from './components/Footer'
import NavBar from './components/NavBar'
import useReveal from './useReveal'

function App() {
  const { pathname, hash, key } = useLocation()

  useReveal()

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
    <>
      <NavBar />
      <main className="page-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/history" element={<HistoryPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
