import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Experts from "./pages/Experts";
import ExpertDetail from "./pages/ExpertDetail";
import MyBookings from "./pages/MyBookings";

export default function App() {
  const location = useLocation();

  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/experts" element={<Experts />} />
          <Route path="/experts/:id" element={<ExpertDetail />} />
          <Route path="/my-bookings" element={<MyBookings />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  );
}
