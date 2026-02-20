import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Calendar, Clock, User, Mail } from "lucide-react";
import toast from "react-hot-toast";
import { getBookingsByEmail } from "../api/api";

export default function MyBookings() {
  const [email, setEmail] = useState("");
  const [bookings, setBookings] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Enter your email");
      return;
    }
    setLoading(true);
    try {
      const res = await getBookingsByEmail(email);
      setBookings(res.data);
      setSearched(true);
      if (res.data.length === 0)
        toast("No bookings found for this email", { icon: "ℹ️" });
    } catch {
      toast.error("Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  const statusClass = (s) => (s || "Pending").toLowerCase();

  return (
    <motion.div
      className="bookings-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.h1
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        My Bookings
      </motion.h1>

      <motion.form
        className="email-search"
        onSubmit={handleSearch}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <input
          type="email"
          placeholder="Enter your email to find bookings"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          <Search
            size={18}
            style={{ verticalAlign: "middle", marginRight: 6 }}
          />
          {loading ? "Searching…" : "Search"}
        </button>
      </motion.form>

      <AnimatePresence>
        {searched && bookings.length === 0 && (
          <motion.div
            className="empty-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <p>
              No bookings found for <strong>{email}</strong>
            </p>
          </motion.div>
        )}

        {bookings.map((b, i) => (
          <motion.div
            key={b._id}
            className="booking-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              <div>
                <h3 style={{ marginBottom: 4 }}>{b.name}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--primary)', fontWeight: 600 }}>
                  Expert: {b.expert?.name || 'Unknown'}
                </p>
              </div>
              <span className={`status-badge ${statusClass(b.status)}`}>
                {b.status}
              </span>
            </div>
            <div className="booking-info" style={{ marginTop: 10 }}>
              <span>
                <Mail size={15} /> {b.email}
              </span>
              <span>
                <Calendar size={15} /> {b.date}
              </span>
              <span>
                <Clock size={15} /> {b.timeSlot}
              </span>
              {b.phone && (
                <span>
                  <User size={15} /> {b.phone}
                </span>
              )}
            </div>
            {b.notes && (
              <p
                style={{
                  marginTop: 10,
                  fontSize: ".88rem",
                  color: "var(--text-sec)",
                }}
              >
                📝 {b.notes}
              </p>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
