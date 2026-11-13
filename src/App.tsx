import { Routes, Route } from 'react-router'
import HomePage from './pages/Homepage'
import HistoryPage from './pages/HistoryPage'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/history" element={<HistoryPage />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
