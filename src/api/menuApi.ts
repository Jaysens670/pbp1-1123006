import type { Menu, MenuPayload } from "../types/menu";

const BASE_URL = "https://kuis1-pbp.hansyulian.space";

async function request<T>(
  path: string,
  options?: RequestInit & { params?: Record<string, string> }
): Promise<T> {
  const url = options?.params
    ? `${BASE_URL}${path}?${new URLSearchParams(options.params).toString()}`
    : `${BASE_URL}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  const contentType = res.headers.get("content-type");
  if (contentType?.includes("application/json")) return res.json() as Promise<T>;
  return undefined as T;
}

/** GET /api/list-menu - Ambil semua menu */
export async function fetchListMenu(): Promise<Menu[]> {
  return request<Menu[]>("/api/list-menu");
}

/** GET /api/menu/:id - Ambil menu by ID */
export async function fetchMenuById(id: number | string): Promise<Menu> {
  return request<Menu>(`/api/menu/${id}`);
}

/** POST /api/create-menu - Tambah menu baru */
export async function createMenu(payload: MenuPayload): Promise<Menu> {
  return request<Menu>("/api/create-menu", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/** PUT /api/update-menu/:id - Update menu */
export async function updateMenu(id: number | string, payload: MenuPayload): Promise<Menu> {
  return request<Menu>(`/api/update-menu/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

/** DELETE /api/delete-menu/:id - Hapus menu */
export async function deleteMenu(id: number | string): Promise<void> {
  return request<void>(`/api/delete-menu/${id}`, { method: "DELETE" });
}
