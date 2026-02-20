import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getExperts } from "../api/api";
import ExpertCard from "../components/ExpertCard";

const CATEGORIES = [
  "All",
  "Technology",
  "Business",
  "Design",
  "Marketing",
  "Health",
  "Finance",
  "Education",
];

export default function Experts() {
  const [experts, setExperts] = useState([]);
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const cat = category === "All" ? "" : category;
    getExperts(cat, page, 8)
      .then((res) => setExperts(res.data))
      .catch(() => setExperts([]))
      .finally(() => setLoading(false));
  }, [category, page]);

  const handleCategory = (cat) => {
    setCategory(cat);
    setPage(1);
  };

  return (
    <motion.div
      className="section container"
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
        Browse Experts
      </motion.h1>

      {/* Category Filters */}
      <motion.div
        className="category-filters"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={category === cat ? "active" : ""}
            onClick={() => handleCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Grid */}
      {loading ? (
        <p className="loading">Loading experts…</p>
      ) : experts.length > 0 ? (
        <div className="experts-grid">
          {experts.map((expert, i) => (
            <ExpertCard key={expert._id} expert={expert} index={i} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No experts found in this category.</p>
        </div>
      )}

      {/* Pagination */}
      <div className="pagination">
        <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
          Previous
        </button>
        <button className="active">{page}</button>
        <button
          disabled={experts.length < 8}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </motion.div>
  );
}
