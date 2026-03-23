import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Homepage from './pages/Homepage'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/search" element={<div>Find your Z</div>} />
        <Route path="/map" element={<div>Map</div>} />
        <Route path="/ai" element={<div>Zina</div>} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App