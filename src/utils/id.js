// Example: generateId('ord') -> "ord_lq3x9k2b7f"
export const generateId = (prefix) =>
  `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

// Next readable ID in a sequence, e.g. ('ord', ['ord_1001', 'ord_1006'], { start: 1001 }) -> "ord_1007"
export function nextSequentialId(prefix, existingIds, { start = 1, pad = 0 } = {}) {
  const max = existingIds
    .map((id) => Number(String(id).split('_')[1]))
    .filter(Number.isFinite)
    .reduce((m, n) => Math.max(m, n), start - 1);
  return `${prefix}_${String(max + 1).padStart(pad, '0')}`;
}
