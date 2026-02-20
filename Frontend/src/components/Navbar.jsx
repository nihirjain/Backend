import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="container">
        <NavLink to="/" className="navbar-logo">
          <Sparkles size={22} /> ExpertHub
        </NavLink>

        <ul className="navbar-links">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "active" : "")}
              end
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/experts"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Experts
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/my-bookings"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              My Bookings
            </NavLink>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
}
