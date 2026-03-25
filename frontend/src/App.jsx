import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Homepage from "./pages/Homepage";

// Import your AI pages
import ChatPage from "./pages/AI/ChatPage";
import BriefFormPage from "./pages/AI/BriefFormPage";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/search" element={<div>Find your Z</div>} />
        <Route path="/map" element={<div>Map</div>} />
        <Route path="/ai" element={<div>Zina</div>} />

        {/* New AI Routes */}
        <Route path="/ai/chat" element={<ChatPage />} />
        <Route path="/ai/brief" element={<BriefFormPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
