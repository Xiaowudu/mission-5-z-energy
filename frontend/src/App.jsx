import { BrowserRouter, Routes, Route } from "react-router-dom";
import StationFinderPage from "./pages/StationFinderPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Hunters' station finder page */}
        <Route path="/search" element={<StationFinderPage />} />

        {/* Placeholder for your guys pages */}
        <Route path="/map" element={<div>Map page coming soon</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
