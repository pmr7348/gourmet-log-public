export class ApiError extends Error {
  status: number;
  constructor(status: number) {
    super(`api ${status}`);
    this.status = status;
  }
}

export async function api<T>(url: string, init?: { method?: string; body?: unknown }): Promise<T> {
  const res = await fetch(url, {
    method: init?.method ?? "GET",
    headers: init?.body === undefined ? undefined : { "Content-Type": "application/json" },
    body: init?.body === undefined ? undefined : JSON.stringify(init.body),
  });
  if (!res.ok) throw new ApiError(res.status);
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}
