/** "1,284". A missing count reads as 0. */
export function formatCount(n = 0): string {
  return n.toLocaleString('en-US');
}
