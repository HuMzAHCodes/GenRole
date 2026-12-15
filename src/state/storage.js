// Saves and loads the prototype's data in the browser (localStorage). There is no backend (D0.8).

const STORAGE_KEY = "genrole-plus-state-v1";

export function loadSavedState() {
  try {
    const savedText = window.localStorage.getItem(STORAGE_KEY);
    return savedText ? JSON.parse(savedText) : null;
  } catch {
    // Storage can be blocked or hold broken data; fall back to the demo data.
    return null;
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Saving is a convenience only; the app keeps working without it.
  }
}

export function clearSavedState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clear.
  }
}
