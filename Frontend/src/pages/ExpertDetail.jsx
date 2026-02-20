import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Briefcase } from "lucide-react";
import { getExpertById } from "../api/api";
import BookingForm from "../components/BookingForm";

export default function ExpertDetail() {
  const { id } = useParams();
  const [expert, setExpert] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getExpertById(id)
      .then((res) => setExpert(res.data))
      .catch(() => setExpert(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="loading">Loading expert profile…</p>;
  if (!expert)
    return (
      <div className="empty-state">
        <p>Expert not found.</p>
      </div>
    );

  return (
    <motion.div
      className="expert-detail"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Link
        to="/experts"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          color: "var(--primary)",
          fontWeight: 600,
          marginBottom: 20,
        }}
      >
        <ArrowLeft size={18} /> Back to Experts
      </Link>

      {/* Profile Header */}
      <motion.div
        className="profile-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span
          className="category-badge"
          style={{
            display: "inline-block",
            background: "var(--accent)",
            color: "var(--primary)",
            fontSize: ".8rem",
            fontWeight: 600,
            padding: "4px 14px",
            borderRadius: 20,
            marginBottom: 10,
          }}
        >
          {expert.category}
        </span>
        <h1>{expert.name}</h1>

        <div className="profile-stats">
          <div className="stat">
            <div className="value">
              <Briefcase
                size={18}
                style={{ marginRight: 4, verticalAlign: "middle" }}
              />
              {expert.experience}
            </div>
            <div className="label">Years Experience</div>
          </div>
          <div className="stat">
            <div className="value">
              <Star
                size={18}
                style={{ marginRight: 4, verticalAlign: "middle" }}
              />
              {expert.Rating}
            </div>
            <div className="label">Rating</div>
          </div>
        </div>
      </motion.div>

      {/* Booking Form */}
      <BookingForm expertId={expert._id} expertName={expert.name} />
    </motion.div>
  );
}
