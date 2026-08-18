import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import SearchBuses from "./pages/SearchBuses";
import BusDetails from "./pages/BusDetails";
import Booking from "./pages/Bookings";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/search" element={<SearchBuses />} />
          <Route path="/bus/:id" element={<BusDetails />} />
          <Route path="/booking/:id" element={<Booking />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;