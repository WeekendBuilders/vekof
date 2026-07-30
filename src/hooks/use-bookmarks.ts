import { useCallback, useEffect, useState } from "react";

const KEY = "devmet.bookmarks";

function read(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

export function useBookmarks() {
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => {
    setSlugs(read());
    const onStorage = () => setSlugs(read());
    window.addEventListener("storage", onStorage);
    window.addEventListener("devmet:bookmark", onStorage as EventListener);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("devmet:bookmark", onStorage as EventListener);
    };
  }, []);

  const toggle = useCallback((slug: string) => {
    const next = read().includes(slug)
      ? read().filter((s) => s !== slug)
      : [...read(), slug];
    localStorage.setItem(KEY, JSON.stringify(next));
    setSlugs(next);
    window.dispatchEvent(new Event("devmet:bookmark"));
  }, []);

  return { slugs, toggle, has: (slug: string) => slugs.includes(slug) };
}
