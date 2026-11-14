import { Routes, Route } from 'react-router'
import HomePage from './pages/Homepage'
import HistoryPage from './pages/HistoryPage'
import Footer from './components/Footer'

function App() {
  return (
    <>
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
