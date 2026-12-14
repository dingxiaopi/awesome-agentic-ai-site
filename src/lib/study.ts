// One record per localized page. The current tab still works with storage disabled.
export interface Reading {
  saved?: boolean;
  done?: boolean;
  at?: number;
  heading?: string;
  percent?: number;
  checks?: string[];
}

const memory = new Map<string, unknown>();
const prefix = 'awesome-ai:v1:';

export function read<T>(id: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(prefix + id);
    if (raw) return JSON.parse(raw) ?? fallback;
  } catch {}
  return (memory.get(id) as T) ?? fallback;
}

export function store(id: string, value: unknown) {
  memory.set(id, value);
  try {
    localStorage.setItem(prefix + id, JSON.stringify(value));
  } catch {
    document.querySelectorAll('[data-storage-error]').forEach((el) => el.removeAttribute('hidden'));
  }
}

export function reading(path: string) {
  return read<Reading>(path, {});
}

export function updateReading(path: string, patch: Reading) {
  store(path, { ...reading(path), ...patch });
}

export function resume(path: string, record: Reading) {
  return path + (record.heading ? '#' + encodeURIComponent(record.heading) : '');
}
