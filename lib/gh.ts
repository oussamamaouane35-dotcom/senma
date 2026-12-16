/**
 * The admin panel publishes by committing data/site.json to the GitHub repo; the Pages workflow then rebuilds the site.
 * The token is a fine-grained GitHub token the site owner creates and pastes in; it stays in this browser only.
 */
export const REPO = process.env.NEXT_PUBLIC_REPO || "oussamamaouane35-dotcom/senma";
export const CONFIG_PATH = "data/site.json";
const TK = "cp:gh";

export const getToken = () => { try { return localStorage.getItem(TK) || ""; } catch { return ""; } };
export const setToken = (t: string) => { try { t ? localStorage.setItem(TK, t) : localStorage.removeItem(TK); } catch {} };

async function api<T>(path: string, init: RequestInit = {}, token = getToken()): Promise<T> {
  const r = await fetch(`https://api.github.com${path}`, {
    ...init, cache: "no-store",
    headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(init.body ? { "Content-Type": "application/json" } : {}) },
  });
  if (!r.ok) {
    let m = ""; try { m = (await r.json()).message; } catch {}
    throw new Error(r.status === 401 ? "المفتاح غير صالح أو منتهي" : r.status === 403 || r.status === 404 ? `لا توجد صلاحية كافية (${m || r.status})` : r.status === 409 ? "تغيّر الملف على GitHub منذ تحميله. حدّث الصفحة وأعد المحاولة." : m || `HTTP ${r.status}`);
  }
  return r.status === 204 ? (undefined as T) : r.json();
}

const enc = (s: string) => { const b = new TextEncoder().encode(s); let x = ""; for (let i = 0; i < b.length; i += 0x8000) x += String.fromCharCode(...b.subarray(i, i + 0x8000)); return btoa(x); };
const dec = (b64: string) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), (c) => c.charCodeAt(0)));

export async function verify(token: string) {
  const r = await api<{ full_name: string; permissions?: { push?: boolean } }>(`/repos/${REPO}`, {}, token);
  if (!r.permissions?.push) throw new Error("المفتاح لا يملك صلاحية الكتابة على المستودع (Contents: Read and write)");
  return r.full_name;
}

export async function loadConfig() {
  const r = await api<{ sha: string; content: string }>(`/repos/${REPO}/contents/${CONFIG_PATH}?ref=main&t=${Date.now()}`);
  return { sha: r.sha, data: JSON.parse(dec(r.content)) };
}

export async function putFile(path: string, base64: string, message: string, sha?: string) {
  const r = await api<{ content: { sha: string; path: string } }>(`/repos/${REPO}/contents/${path}`, { method: "PUT", body: JSON.stringify({ message, content: base64, branch: "main", ...(sha ? { sha } : {}) }) });
  return r.content.sha;
}
export const saveConfig = (data: unknown, sha: string, message = "تحديث إعدادات الموقع من لوحة التحكم") =>
  putFile(CONFIG_PATH, enc(JSON.stringify(data, null, 2) + "\n"), message, sha);

export type Run = { id: number; status: string; conclusion: string | null; event: string; created_at: string; updated_at: string; html_url: string; display_title: string };
export const runs = async () => (await api<{ workflow_runs: Run[] }>(`/repos/${REPO}/actions/runs?per_page=8`)).workflow_runs;
/** rebuild now, including a fresh pull of the film / series / anime guide */
export const refreshGuide = () => api<void>(`/repos/${REPO}/actions/workflows/pages.yml/dispatches`, { method: "POST", body: JSON.stringify({ ref: "main" }) });
