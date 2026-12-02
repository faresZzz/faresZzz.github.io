// Minimal CSV reader for the figure data (plain numbers and words, no quoted commas).
export function readCsv(text: string): Record<string, string>[] {
  const [head, ...rows] = text.trim().split(/\r?\n/);
  const keys = head.split(',');
  return rows.map((line) => {
    const cells = line.split(',');
    return Object.fromEntries(keys.map((k, i) => [k, cells[i]]));
  });
}

export const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

// "nice" log ticks between lo and hi
export function logTicks(lo: number, hi: number): number[] {
  const out: number[] = [];
  for (let e = Math.floor(Math.log10(lo)); e <= Math.ceil(Math.log10(hi)); e++) {
    for (const m of [1, 2, 5]) {
      const v = m * 10 ** e;
      if (v >= lo * 0.999 && v <= hi * 1.001) out.push(v);
    }
  }
  return out;
}

export const fmt = (v: number) =>
  Number.isInteger(+v.toPrecision(6)) ? String(+v.toPrecision(6)) : v >= 1 ? v.toFixed(v >= 10 ? 0 : 2) : String(+v.toPrecision(2));
