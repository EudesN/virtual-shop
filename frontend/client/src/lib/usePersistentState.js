import { useEffect, useState } from 'react';

const PREFIX = 'cs:';

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
};

/** useState que sobrevive a recarregamentos (localStorage). */
export default function usePersistentState(key, initial) {
  const [value, setValue] = useState(() => read(key, typeof initial === 'function' ? initial() : initial));

  useEffect(() => {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      /* armazenamento indisponível: segue apenas em memória */
    }
  }, [key, value]);

  return [value, setValue];
}
