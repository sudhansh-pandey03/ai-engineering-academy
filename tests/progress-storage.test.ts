import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { orderedLessons } from "@/lib/lessons/lesson-utils";
import { PROGRESS_STORAGE_KEY } from "@/types/progress";

const slug = orderedLessons[0]!.slug;

function fakeWindow(options: { broken?: boolean } = {}) {
  const data = new Map<string, string>();
  return {
    data,
    window: {
      localStorage: {
        getItem: (k: string) => data.get(k) ?? null,
        setItem: (k: string, v: string) => {
          if (options.broken) throw new Error("blocked");
          data.set(k, v);
        },
        removeItem: (k: string) => {
          data.delete(k);
        },
      },
      addEventListener: () => {},
    },
  };
}

async function loadStorage() {
  vi.resetModules();
  return import("@/lib/progress/progress-storage");
}

describe("progress storage", () => {
  beforeEach(() => vi.unstubAllGlobals());
  afterEach(() => vi.unstubAllGlobals());

  it("persists updates to localStorage and notifies subscribers", async () => {
    const fake = fakeWindow();
    vi.stubGlobal("window", fake.window);
    const storage = await loadStorage();
    const listener = vi.fn();
    storage.subscribe(listener);
    expect(storage.getStatus()).toBe("available");

    storage.updateProgress((p) => ({ ...p, completedLessons: [slug] }));
    expect(storage.getSnapshot().completedLessons).toEqual([slug]);
    expect(JSON.parse(fake.data.get(PROGRESS_STORAGE_KEY)!).completedLessons).toEqual([slug]);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("restores and sanitises saved progress", async () => {
    const fake = fakeWindow();
    fake.data.set(PROGRESS_STORAGE_KEY, JSON.stringify({ completedLessons: [slug, "bogus"] }));
    vi.stubGlobal("window", fake.window);
    const storage = await loadStorage();
    expect(storage.getSnapshot().completedLessons).toEqual([slug]);
  });

  it("survives corrupted JSON", async () => {
    const fake = fakeWindow();
    fake.data.set(PROGRESS_STORAGE_KEY, "{not json");
    vi.stubGlobal("window", fake.window);
    const storage = await loadStorage();
    expect(storage.getSnapshot().completedLessons).toEqual([]);
  });

  it("reset clears storage", async () => {
    const fake = fakeWindow();
    vi.stubGlobal("window", fake.window);
    const storage = await loadStorage();
    storage.updateProgress((p) => ({ ...p, completedLessons: [slug] }));
    storage.resetProgress();
    expect(storage.getSnapshot().completedLessons).toEqual([]);
    expect(fake.data.has(PROGRESS_STORAGE_KEY)).toBe(false);
  });

  it("falls back to in-memory progress when storage is blocked", async () => {
    const fake = fakeWindow({ broken: true });
    vi.stubGlobal("window", fake.window);
    const storage = await loadStorage();
    expect(storage.getStatus()).toBe("unavailable");
    storage.updateProgress((p) => ({ ...p, completedLessons: [slug] }));
    expect(storage.getSnapshot().completedLessons).toEqual([slug]);
  });
});
