/** A moment n days before now (for "the last fortnight" style queries). */
export function daysAgo(n: number): Date {
  return new Date(Date.now() - n * 86400000);
}
