/** 回傳 0 到 count - 1 之間的隨機整數，每個數字機率相同 */
export function randomIndex(count: number) {
  const [value] = crypto.getRandomValues(new Uint32Array(1));
  return Math.floor((value / 2 ** 32) * count);
}

export function pickRandom<T>(items: readonly T[]): T {
  return items[randomIndex(items.length)];
}
