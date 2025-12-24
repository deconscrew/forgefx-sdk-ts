export interface ApiRequestOptions {
  baseUrl: string;
  apiKey: string;
  path: string;
  method?: string;
  body?: unknown;
}

export async function apiRequest<T>(
  opts: ApiRequestOptions
): Promise<T> {
  const url = `${opts.baseUrl}${opts.path}`;

  const res = await fetch(url, {
    method: opts.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': opts.apiKey
    },
    body: opts.body ? JSON.stringify(opts.body) : undefined
  });

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    throw new Error(`ForgeFX request failed (${res.status})`);
  }

  return data as T;
}
