import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Homepage from "./pages/Homepage";
import MapPage from "./pages/MapPage";

// Import your AI pages
import ChatPage from "./pages/AI/ChatPage";
import BriefFormPage from "./pages/AI/BriefFormPage";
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
        <Route path="/map" element={<MapPage />} />
        <Route path="/ai" element={<ChatPage />} />

        {/* New AI Routes */}
        <Route path="/ai/chat" element={<ChatPage />} />
        <Route path="/ai/brief" element={<BriefFormPage />} />
      </Routes>
      <Zina />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
