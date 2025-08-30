import React, { useState } from "react";

export default function Widget({ title, data, type, onAdd }) {
  const [formData, setFormData] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const fieldsByType = {
    workout: [
      { name: "type", label: "Type (Cardio, Strength, Flexibility, Balance)" },
      { name: "durationMinutes", label: "Duration in Minutes)" },
      { name: "caloriesBurned", label: "Calories Burned" },
    ],
    nutrition: [
      { name: "calories", label: "Calories" },
      { name: "proteinGrams", label: "Protein (grams)" },
      { name: "carbsGrams", label: "Carbs (grams)" },
      { name: "fatsGrams", label: "Fats (grams)" },
    ],
    sleep: [
      { name: "hoursSlept", label: "Hours Slept" },
      { name: "sleepQuality", label: "Sleep Quality (1-10)" },
    ],
    mood: [
      { name: "moodLevel", label: "Mood Level (1-10)" },
      { name: "notes", label: "Notes" },
    ],
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((fd) => ({ ...fd, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onAdd(formData);
      setFormData({});
      setShowForm(false);
      window.location.reload(); // Consider replacing with state updates in the future
    } catch (err) {
      alert("Error submitting data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="widget-card p-4 rounded-lg shadow-lg">
      <div className="header flex justify-between items-center mb-3">
        <h2 className="title text-lg font-semibold">{title}</h2>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            onClick={() => setShowForm((show) => !show)}
            style={{
              backgroundColor: "#2563eb",
              color: "white",
              padding: "0.3rem 0.75rem",
              borderRadius: "0.5rem",
              border: "none",
              cursor: "pointer",
              fontWeight: "600",
              transition: "background-color 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#1d4ed8")}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#2563eb")}
          >
            {showForm ? "Cancel" : "Add"}
          </button>
        </div>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
          {fieldsByType[type].map(({ name, label }) => (
            <div key={name} style={{ marginBottom: "0.75rem" }}>
              <label htmlFor={name} style={{ display: "block", fontWeight: "500", marginBottom: "0.25rem" }}>
                {label}
              </label>
              {name === "notes" ? (
                <textarea
                  id={name}
                  name={name}
                  value={formData[name] || ""}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "0.5rem",
                    borderRadius: "0.4rem",
                    border: "1px solid #444c59",
                    background: "#1c2736",
                    color: "#f2f6fc",
                    fontSize: "1rem",
                  }}
                />
              ) : (
                <input
                  id={name}
                  name={name}
                  type={
                    name.includes("Grams") ||
                    name === "durationMinutes" ||
                    name === "caloriesBurned" ||
                    name === "moodLevel" ||
                    name === "sleepQuality" ||
                    name === "hoursSlept"
                      ? "number"
                      : "text"
                  }
                  step="any"
                  value={formData[name] || ""}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "0.5rem",
                    borderRadius: "0.4rem",
                    border: "1px solid #444c59",
                    background: "#000000",
                    color: "#f2f6fc",
                    fontSize: "1rem",
                  }}
                />
              )}
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                backgroundColor: "#16a34a",
                color: "white",
                padding: "0.5rem 1rem",
                borderRadius: "0.5rem",
                border: "none",
                cursor: "pointer",
                fontWeight: "600",
                transition: "background-color 0.2s",
                minWidth: "100px",
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#15803d")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#16a34a")}
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      )}
      <ul style={{ maxHeight: "12rem", overflowY: "auto", fontSize: "0.875rem", color: "#ffffff" }}>
        {data.length === 0 && <li className="no-records"> No records found</li>}
        {data.map((item) => (
          <li
            key={item.logId || item.workoutId}
            style={{
              borderBottom: "1px solid #374151",
              paddingTop: "0.25rem",
              paddingBottom: "0.25rem",
            }}
          >
            {Object.entries(item)
              .filter(([key]) => !key.toLowerCase().includes("id"))
              .map(([key, value]) => (
                <div key={key}>
                  <strong>{key.replace(/([A-Z])/g, " $1").trim()}:</strong> {String(value)}
                </div>
              ))}
          </li>
        ))}
      </ul>
    </div>
  );
}
