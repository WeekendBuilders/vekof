import { useCallback, useEffect, useState } from "react";

const KEY = "devmet.searches";
const MAX = 8;

function read(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

export function useRecentSearches() {
  const [searches, setSearches] = useState<string[]>([]);

  useEffect(() => {
    setSearches(read());
  }, []);

  const add = useCallback((term: string) => {
    const trimmed = term.trim();
    if (!trimmed || trimmed.length < 2) return;
    const current = read().filter((s) => s !== trimmed);
    const next = [trimmed, ...current].slice(0, MAX);
    localStorage.setItem(KEY, JSON.stringify(next));
    setSearches(next);
  }, []);

  const remove = useCallback((term: string) => {
    const next = read().filter((s) => s !== term);
    localStorage.setItem(KEY, JSON.stringify(next));
    setSearches(next);
  }, []);

  const clear = useCallback(() => {
    localStorage.setItem(KEY, JSON.stringify([]));
    setSearches([]);
  }, []);

  return { searches, add, remove, clear };
}
