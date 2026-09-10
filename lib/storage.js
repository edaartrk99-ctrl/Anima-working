// localStorage tabanlı basit duygu günlüğü deposu (backend gerektirmez)

const KEY = "anima_entries_v1";

export function loadEntries() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveEntry(entry) {
  if (typeof window === "undefined") return;
  const entries = loadEntries();
  const withId = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, ...entry };
  entries.unshift(withId);
  window.localStorage.setItem(KEY, JSON.stringify(entries));
  return withId;
}

export function updateEntry(id, patch) {
  if (typeof window === "undefined") return;
  const entries = loadEntries().map((e) => (e.id === id ? { ...e, ...patch } : e));
  window.localStorage.setItem(KEY, JSON.stringify(entries));
}

export function deleteEntry(id) {
  if (typeof window === "undefined") return;
  const entries = loadEntries().filter((e) => e.id !== id);
  window.localStorage.setItem(KEY, JSON.stringify(entries));
}

export function entriesByDay(entries) {
  const map = {};
  for (const e of entries) {
    const day = e.date.slice(0, 10);
    if (!map[day]) map[day] = [];
    map[day].push(e);
  }
  return map;
}
