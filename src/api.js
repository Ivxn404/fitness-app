const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function fetchJSON(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getUser() {
  return fetchJSON(`${API_BASE}/user`);
}

export async function getWorkouts() {
  return fetchJSON(`${API_BASE}/workouts`);
}

export async function addWorkout(workout) {
  return fetchJSON(`${API_BASE}/workouts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(workout),
  });
}

export async function getNutrition() {
  return fetchJSON(`${API_BASE}/nutrition`);
}

export async function addNutrition(nutritionLog) {
  return fetchJSON(`${API_BASE}/nutrition`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nutritionLog),
  });
}

export async function getSleep() {
  return fetchJSON(`${API_BASE}/sleep`);
}

export async function addSleep(sleepLog) {
  return fetchJSON(`${API_BASE}/sleep`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sleepLog),
  });
}

export async function getMood() {
  return fetchJSON(`${API_BASE}/mood`);
}

export async function addMood(moodLog) {
  return fetchJSON(`${API_BASE}/mood`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(moodLog),
  });
}

export async function getInsights() {
  return fetchJSON(`${API_BASE}/insights`);
}
