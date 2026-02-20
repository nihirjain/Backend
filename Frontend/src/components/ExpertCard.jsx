import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Briefcase } from "lucide-react";

export default function ExpertCard({ expert, index = 0 }) {
  return (
    <motion.div
      className="expert-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -6 }}
    >
      <span className="category-badge">{expert.category}</span>
      <h3>{expert.name}</h3>
      <div className="meta">
        <span>
          <Briefcase size={15} /> {expert.experience} yrs
        </span>
        <span>
          <Star size={15} /> {expert.Rating}
        </span>
      </div>
      <Link to={`/experts/${expert._id}`} className="view-btn">
        Book Consultation
      </Link>
    </motion.div>
  );
}
