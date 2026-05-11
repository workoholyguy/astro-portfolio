/**
 * Deterministic hash function for content selection
 * Creates a stable hash from a string that can be used to select content
 */

/**
 * Simple string hash function (djb2 algorithm)
 * Returns a positive integer hash for the given string
 */
export function hashString(str: string): number {
  let hash = 0;

  for (const character of str) {
    hash = (hash * 31 + character.charCodeAt(0)) % Number.MAX_SAFE_INTEGER;
  }

  return Math.abs(hash);
}

/**
 * Creates a deterministic hash from city and service slugs
 * Used to select unique content combinations for location pages
 */
export function createLocationHash(citySlug: string, serviceSlug: string): number {
  return hashString(`${citySlug}-${serviceSlug}`);
}

/**
 * Selects an item from an array based on a hash value
 * The selection is deterministic - same hash always selects same item
 */
export function selectByHash<T>(items: T[], hash: number): T {
  if (items.length === 0) {
    throw new Error('selectByHash requires at least one item');
  }

  const index = hash % items.length;
  const selectedItem = items[index];

  if (selectedItem === undefined) {
    throw new Error('selectByHash computed an invalid index');
  }

  return selectedItem;
}

/**
 * Selects multiple unique items from an array based on a hash value
 * Uses the hash as a seed to deterministically select N items
 */
export function selectMultipleByHash<T>(items: T[], hash: number, count: number): T[] {
  if (count <= 0 || items.length === 0) {
    return [];
  }

  if (count >= items.length) {
    return [...items];
  }

  const selected: T[] = [];
  const usedIndices = new Set<number>();
  let currentHash = hash;

  while (selected.length < count) {
    const index = currentHash % items.length;
    const selectedItem = items[index];

    if (!usedIndices.has(index) && selectedItem !== undefined) {
      usedIndices.add(index);
      selected.push(selectedItem);
    }

    currentHash = hashString(`${currentHash}-${index}`);
  }

  return selected;
}

/**
 * Shuffles an array deterministically based on a hash value
 * Same hash will always produce the same shuffle order
 */
export function shuffleByHash<T>(items: T[], hash: number): T[] {
  const result = [...items];
  let currentHash = hash;

  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = currentHash % (i + 1);
    const currentItem = result[i];
    const targetItem = result[j];

    if (currentItem !== undefined && targetItem !== undefined) {
      result[i] = targetItem;
      result[j] = currentItem;
    }

    currentHash = hashString(`${currentHash}-${i}`);
  }

  return result;
}
