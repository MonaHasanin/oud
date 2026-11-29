export type Data = Record<string, unknown>;
export const record = (x: unknown): Data => x !== null && typeof x === 'object' && !Array.isArray(x) ? x as Data : {};
export function text(x: unknown, locale = 'ar'): string {
  if (typeof x === 'string') return x.trim();
  const obj = record(x); return typeof obj[locale] === 'string' ? String(obj[locale]).trim() : typeof obj.value === 'string' ? obj.value.trim() : '';
}
export function list(x: unknown): Data[] {
  return Array.isArray(x) ? x.map(v=>Object.fromEntries(Object.entries(record(v)).map(([k,v])=>[k.startsWith('items.')?k.slice(6):k,v]))) : [];
}
export function ids(x:unknown): number[] {
  const v=record(x); if('source_value' in v)return ids(v.source_value);
  return (Array.isArray(x)?x:[x]).map(v=>Number(record(v).value??record(v).id??v)).filter(n=>Number.isSafeInteger(n)&&n>0);
}
export function url(x: unknown): string { const s = typeof x === 'string' ? x.trim() : text(record(x).url ?? record(x).value); return /^(https?:\/\/[^\s]+|\/(?!\/)[^\s]*|#[\w-]+)$/i.test(s) && !/[\\\u0000-\u001f]/.test(s) ? s : ''; }
export function color(x: unknown, fallback: string) { const s = text(x); return /^#[0-9a-f]{6}$/i.test(s) ? s : fallback; }
export function choice(x: unknown, fallback: string): string { const a = Array.isArray(x) ? x[0] : x; return text(a) || fallback; }
export function range(x: unknown, min: number, max: number, fallback: number) { if (x === '' || x == null) return fallback; const n = Number(x); return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback; }
export function themeStyle(s: unknown) { const d=record(s); return {
  '--oud-ink':color(d.oud_ink,'#211813'), '--oud-gold':color(d.oud_gold,'#BE9A60'), '--oud-paper':color(d.oud_paper,'#F5EFE5'), '--oud-forest':color(d.oud_forest,'#314036'), '--oud-surface':color(d.oud_surface,'#FFFCF8'), '--oud-width':`${range(d.oud_width,1040,1600,1440)}px`, '--oud-radius':`${range(d.oud_radius,0,24,2)}px`, '--oud-space':`${range(d.oud_space,24,112,40)}px`, '--oud-heading':`${range(d.oud_heading,28,56,36)}px`, '--oud-card-ratio':choice(d.oud_card_ratio,'4:5')==='1:1'?'1 / 1':'4 / 5',
}; }
