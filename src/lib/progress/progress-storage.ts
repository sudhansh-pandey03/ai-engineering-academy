import { PROGRESS_STORAGE_KEY, type StoredProgress, type StorageStatus } from "@/types/progress";
import { emptyProgress, sanitizeProgress } from "./progress-utils";

/**
 * Browser persistence for progress. This is the ONLY module that touches
 * localStorage. It exposes a tiny external store for useSyncExternalStore.
 * If storage is unavailable (private mode, blocked), progress lives in memory
 * for the session and the UI explains this.
 */

type Listener = () => void;

let current: StoredProgress = emptyProgress;
let status: StorageStatus = "loading";
let initialised = false;
const listeners = new Set<Listener>();

function storageAvailable(): boolean {
  try {
    const probe = "__aiea_probe__";
    window.localStorage.setItem(probe, probe);
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

function readFromStorage(): StoredProgress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    return raw ? sanitizeProgress(JSON.parse(raw)) : emptyProgress;
  } catch {
    return emptyProgress;
  }
}

function emit() {
  for (const listener of listeners) listener();
}

function init() {
  if (initialised || typeof window === "undefined") return;
  initialised = true;
  if (storageAvailable()) {
    status = "available";
    current = readFromStorage();
    // Keep multiple open tabs in sync.
    window.addEventListener("storage", (event) => {
      if (event.key === PROGRESS_STORAGE_KEY) {
        current = readFromStorage();
        emit();
      }
    });
  } else {
    status = "unavailable";
  }
}

export function subscribe(listener: Listener): () => void {
  init();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): StoredProgress {
  init();
  return current;
}

export function getServerSnapshot(): StoredProgress {
  return emptyProgress;
}

export function getStatus(): StorageStatus {
  init();
  return status;
}

export function getServerStatus(): StorageStatus {
  return "loading";
}

/** Applies a pure update function and persists the result. */
export function updateProgress(update: (progress: StoredProgress) => StoredProgress): void {
  init();
  const next = update(current);
  if (next === current) return;
  current = next;
  if (status === "available") {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      status = "unavailable";
    }
  }
  emit();
}

export function resetProgress(): void {
  init();
  current = emptyProgress;
  if (status === "available") {
    try {
      window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }
  emit();
}
