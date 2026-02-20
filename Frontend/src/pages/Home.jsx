import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Users, Star, CalendarCheck } from "lucide-react";
import { getExpertsSorted } from "../api/api";
import ExpertCard from "../components/ExpertCard";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.12, ease: "easeOut" },
  }),
};

const stats = [
  { icon: <Users size={22} />, value: "200+", label: "Experts" },
  { icon: <Star size={22} />, value: "4.9", label: "Avg Rating" },
  { icon: <CalendarCheck size={22} />, value: "5K+", label: "Bookings" },
];

export default function Home() {
  const [topExperts, setTopExperts] = useState([]);

  useEffect(() => {
    getExpertsSorted(1, 4)
      .then((res) => setTopExperts(res.data))
      .catch(() => {});
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Hero */}
      <section className="hero">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          Find &amp; Book <span>Expert</span> Consultations
        </motion.h1>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
        >
          Connect with top-rated professionals across technology, business,
          design, and more — in just a few clicks.
        </motion.p>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
        >
          <Link to="/experts" className="hero-btn">
            Browse Experts <ArrowRight size={18} />
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 40,
            marginTop: 48,
          }}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
        >
          {stats.map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ color: "var(--primary)", marginBottom: 4 }}>
                {s.icon}
              </div>
              <div style={{ fontSize: "1.5rem", fontWeight: 800 }}>
                {s.value}
              </div>
              <div style={{ fontSize: ".82rem", color: "var(--text-sec)" }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Top-rated Experts */}
      <section className="section container">
        <motion.h2
          className="section-title"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Top-Rated Experts
        </motion.h2>

        {topExperts.length > 0 ? (
          <div className="experts-grid">
            {topExperts.map((expert, i) => (
              <ExpertCard key={expert._id} expert={expert} index={i} />
            ))}
          </div>
        ) : (
          <p className="empty-state">No experts found. Add some via the API!</p>
        )}

        <motion.div
          style={{ textAlign: "center", marginTop: 36 }}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Link
            to="/experts"
            className="hero-btn"
            style={{ display: "inline-flex" }}
          >
            View All Experts <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </motion.div>
  );
}
