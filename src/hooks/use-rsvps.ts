import { useCallback, useEffect, useState } from "react";

const KEY = "devmet.rsvps";

function read(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

export function useRsvps() {
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => {
    setSlugs(read());
    const onStorage = () => setSlugs(read());
    window.addEventListener("storage", onStorage);
    window.addEventListener("devmet:rsvp", onStorage as EventListener);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("devmet:rsvp", onStorage as EventListener);
    };
  }, []);

  const toggle = useCallback((slug: string) => {
    const next = read().includes(slug) ? read().filter((s) => s !== slug) : [...read(), slug];
    localStorage.setItem(KEY, JSON.stringify(next));
    setSlugs(next);
    window.dispatchEvent(new Event("devmet:rsvp"));
  }, []);

  return { slugs, toggle, has: (slug: string) => slugs.includes(slug) };
}
