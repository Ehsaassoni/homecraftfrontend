const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

interface SuccessBody<T> {
  success: true;
  data: T;
}

export async function serverGet<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_URL}${path}`, { cache: "no-store" });
    if (!res.ok) return fallback;
    const body = (await res.json()) as SuccessBody<T>;
    return body.data;
  } catch {
    return fallback;
  }
}
