/**
 * How many businesses a pasted list or CSV holds, for the preview before upload: one per row
 * whose first column is not blank. The lead API does the real parsing on import.
 */
export function countSkipListRows(text: string): number {
  return text.split(/\r?\n/).filter((line) => line.split(',')[0].trim()).length;
}
