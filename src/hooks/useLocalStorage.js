import { useCallback, useEffect, useState } from 'react';
import * as storage from '../services/storage';

// For small UI preferences. Same tab: React state. Other tabs: storage event.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => storage.get(key, initialValue));

  useEffect(
    () =>
      storage.subscribe((changedKey) => {
        if (changedKey === null || changedKey === key) setValue(storage.get(key, initialValue));
      }),
    [key] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const update = useCallback(
    (next) => {
      const resolved = typeof next === 'function' ? next(storage.get(key, initialValue)) : next;
      storage.set(key, resolved);
      setValue(resolved);
    },
    [key] // eslint-disable-line react-hooks/exhaustive-deps
  );

  return [value, update];
}
