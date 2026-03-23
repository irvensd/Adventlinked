/** Shared with Jobs page and sidebar — keep key in one place */

export const SAVED_JOBS_STORAGE_KEY = "adventlinked-saved-jobs";

export const SAVED_JOBS_CHANGED_EVENT = "adventlinked-saved-jobs-changed";

export function loadSavedJobIds(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(SAVED_JOBS_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw) as string[];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

export function notifySavedJobsChanged() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(SAVED_JOBS_CHANGED_EVENT));
}

export function subscribeSavedJobsChanged(handler: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(SAVED_JOBS_CHANGED_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(SAVED_JOBS_CHANGED_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
