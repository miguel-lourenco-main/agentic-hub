// Deterministic pseudo-randomness for mock data. The app is statically
// exported, so build-time HTML must match client hydration — never use
// Math.random() or Date.now() when generating demo data.

// Deterministic multiply/rotate string hash, reduced to an unsigned 32-bit seed.
function hashString(input: string): number {
  let h = 1779033703 ^ input.length;
  for (let i = 0; i < input.length; i++) {
    h = Math.imul(h ^ input.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
}

// mulberry32: small fast PRNG; returns floats in [0, 1) from a 32-bit seed.
function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Returns a PRNG that yields the same sequence every time for the same key. */
export function seededRandom(key: string): () => number {
  return mulberry32(hashString(key));
}
