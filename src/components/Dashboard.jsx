import React, { useEffect, useState } from "react";
import Widget from "./Widget";
import {
  getWorkouts,
  addWorkout,
  getNutrition,
  addNutrition,
  getSleep,
  addSleep,
  getMood,
  addMood,
} from "../api";

export default function Dashboard() {
  const [workouts, setWorkouts] = useState([]);
  const [nutritionLogs, setNutritionLogs] = useState([]);
  const [sleepLogs, setSleepLogs] = useState([]);
  const [moodLogs, setMoodLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [w, n, s, m] = await Promise.all([
          getWorkouts(),
          getNutrition(),
          getSleep(),
          getMood(),
        ]);
        setWorkouts(w);
        setNutritionLogs(n);
        setSleepLogs(s);
        setMoodLogs(m);
      } catch (error) {
        console.error("Error fetching data", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  function handleExportReport() {
    let report = "Fitness & Wellness Report\n\n";

    report += "Workouts:\n";
    workouts.forEach((w, i) => {
      report += `  ${i + 1}. ${JSON.stringify(w)}\n`;
    });

    report += "\nNutrition:\n";
    nutritionLogs.forEach((n, i) => {
      report += `  ${i + 1}. ${JSON.stringify(n)}\n`;
    });

    report += "\nSleep:\n";
    sleepLogs.forEach((s, i) => {
      report += `  ${i + 1}. ${JSON.stringify(s)}\n`;
    });

    report += "\nMood:\n";
    moodLogs.forEach((m, i) => {
      report += `  ${i + 1}. ${JSON.stringify(m)}\n`;
    });

    const blob = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "fitness_wellness_report.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  if (loading) return <div className="text-center">Loading...</div>;

  return (
    <>
      <div className="dashboard grid grid-cols-1 md:grid-cols-2 gap-6">
        <Widget title="Workouts" data={workouts} type="workout" onAdd={addWorkout} />
        <Widget title="Nutrition" data={nutritionLogs} type="nutrition" onAdd={addNutrition} />
        <Widget title="Sleep" data={sleepLogs} type="sleep" onAdd={addSleep} />
        <Widget title="Mood" data={moodLogs} type="mood" onAdd={addMood} />
      </div>
      {/* Export report icon button fixed bottom-right */}
      <button
        onClick={handleExportReport}
        aria-label="Export fitness report"
        title="Export fitness report"
        style={{
          position: "fixed",
          bottom: 20,
          right: 20,
          backgroundColor: "#2563eb",
          border: "none",
          borderRadius: "50%",
          width: 48,
          height: 48,
          cursor: "pointer",
          boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background-color 0.3s",
          zIndex: 1000,
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1d4ed8")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2563eb")}
      >
        {/* Download icon SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="white"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      </button>
    </>
  );
}
