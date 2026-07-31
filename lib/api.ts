export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

async function request<T>(path: string, options?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
      cache: "no-store",
    });

    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function fetchProperties(params?: Record<string, string | number | boolean | undefined>) {
  const query = new URLSearchParams();
  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== "") query.append(key, String(value));
  });
  return request<any>(`/properties${query.toString() ? `?${query.toString()}` : ""}`);
}

export async function fetchProperty(slug: string) {
  return request<any>(`/properties/${slug}`);
}

export async function fetchAgencies() {
  return request<any>("/agencies");
}

export async function fetchStats() {
  return request<any>("/stats/overview");
}

export async function adminDeleteProperty(id: string, token?: string) {
  return request<any>(`/admin/properties/${id}`, {
    method: "DELETE",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
}
