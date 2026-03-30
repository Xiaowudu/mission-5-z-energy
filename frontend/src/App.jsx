import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Homepage from './pages/Homepage'
import Zina from './components/Zina'
import StationFinderPage from './pages/StationFinderPage'
import MapPage from './pages/MapPage'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Homepage />} />
        {/* Hunter's station finder page */}
        <Route path="/search" element={<StationFinderPage />} />
        <Route path="/map" element={<MapPage></MapPage>} />
        <Route path="/ai" element={<div>Zina</div>} />
      </Routes>
      <Zina/>
      <Footer/>
    </BrowserRouter>
  )
}

export default App