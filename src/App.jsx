import React from "react";
import Dashboard from "./components/Dashboard";
import DarkToggle from "./components/DarkToggle";
import "./index.css";

export default function App() {
  return (
    <div className="container">
      <header className="header" style={{ textAlign: "center" }}>
        <h1 className="title">Fitness & Wellness Dashboard</h1>
        <p className="subtitle">
          Who doesn't want to be fit, happy, and healthy?
        </p>
        <div style={{ marginTop: "1rem" }}>
          <DarkToggle />
        </div>
      </header>
      <main className="main">
        <Dashboard />
      </main>
      <footer className="footer" style={{ textAlign: "center" }}>
        <p>Life's too short to just waste it.</p>
      </footer>
    </div>
  );
}
