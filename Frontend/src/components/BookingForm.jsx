import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { createBooking, checkBooking } from "../api/api";

const TIME_SLOTS = [
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "12:00 PM - 01:00 PM",
  "01:00 PM - 02:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
  "04:00 PM - 05:00 PM",
  "05:00 PM - 06:00 PM",
];

export default function BookingForm({ expertId, expertName }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    timeSlot: "",
    notes: "",
  });
  const [availability, setAvailability] = useState({}); // { slot: 'available' | 'booked' | 'loading' }
  const [loading, setLoading] = useState(false);
  const [checkingSlots, setCheckingSlots] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    // If date changes, reset timeSlot and fetch new availability
    if (name === "date") {
      setForm((prev) => ({ ...prev, date: value, timeSlot: "" }));
    }
  };

  useEffect(() => {
    if (!form.date || !expertId) {
      setAvailability({});
      return;
    }

    const fetchAvailability = async () => {
      setCheckingSlots(true);
      const statuses = {};

      // Initialize all as loading
      TIME_SLOTS.forEach((slot) => (statuses[slot] = "loading"));
      setAvailability({ ...statuses });

      try {
        // Fetch availability for all slots in parallel
        await Promise.all(
          TIME_SLOTS.map(async (slot) => {
            try {
              await checkBooking(expertId, form.date, slot);
              statuses[slot] = "available";
            } catch (err) {
              statuses[slot] = "booked";
            }
          }),
        );
        setAvailability({ ...statuses });
      } catch (err) {
        toast.error("Error checking slot availability");
      } finally {
        setCheckingSlots(false);
      }
    };

    fetchAvailability();
  }, [form.date, expertId]);

  const handleSlotSelect = (slot) => {
    if (availability[slot] === "booked" || availability[slot] === "loading")
      return;
    setForm((prev) => ({ ...prev, timeSlot: slot }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.date || !form.timeSlot) {
      toast.error("Please fill in all required fields and select a slot");
      return;
    }

    setLoading(true);
    try {
      await createBooking({ ...form, expert: expertId });
      toast.success(`Booking confirmed with ${expertName}!`);

      // Refresh availability for the current date
      const updatedAvailability = {
        ...availability,
        [form.timeSlot]: "booked",
      };
      setAvailability(updatedAvailability);

      setForm({ ...form, timeSlot: "", notes: "" }); // Clear slot and notes
    } catch (err) {
      toast.error(err.response?.data?.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  // Get tomorrow's date as the minimum selectable date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  return (
    <motion.form
      className="booking-form"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h2>Book a Consultation</h2>

      <div className="form-grid">
        <div className="form-group">
          <label>Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            required
          />
        </div>
        <div className="form-group">
          <label>Email *</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@email.com"
            required
          />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone number"
          />
        </div>
        <div className="form-group">
          <label>Date *</label>
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            min={minDate}
            required
          />
        </div>

        <div className="form-group full">
          <label>
            Select Time Slot *{" "}
            {checkingSlots && (
              <span className="loading-slots">(Checking availability...)</span>
            )}
          </label>
          {!form.date ? (
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--text-sec)",
                marginTop: 8,
              }}
            >
              Please select a date first
            </p>
          ) : (
            <div className="slot-grid">
              {TIME_SLOTS.map((slot) => {
                const status = availability[slot] || "loading";
                const isSelected = form.timeSlot === slot;

                let className = "slot-btn";
                if (isSelected) className += " selected";
                else if (status === "available") className += " available";
                else if (status === "booked") className += " booked";

                return (
                  <button
                    key={slot}
                    type="button"
                    className={className}
                    onClick={() => handleSlotSelect(slot)}
                    disabled={status === "booked" || status === "loading"}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="form-group full">
          <label>Notes</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Anything the expert should know..."
          />
        </div>
      </div>

      <button
        type="submit"
        className="submit-btn"
        disabled={loading || !form.timeSlot}
      >
        {loading ? "Booking…" : "Confirm Booking"}
      </button>
    </motion.form>
  );
}
