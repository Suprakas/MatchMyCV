import { useEffect, useState } from 'react';

/**
 * useState that is also saved in localStorage, so the pasted resume
 * is still there next time. try/catch: storage can be full or blocked.
 */
export function useStoredState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Not saved; the app still works for this visit.
    }
  }, [key, value]);

  return [value, setValue];
}
