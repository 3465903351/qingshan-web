export async function api<T = unknown>(url: string, method = 'GET', body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: 'no-store',
    });
  } catch {
    throw new Error('無法連線到伺服器，請檢查網路後再試');
  }
  const data = await response.json().catch(() => null);
  if (response.status === 401 && !url.startsWith('/api/auth/')) window.location.assign('/login');
  if (!response.ok) throw new Error(data?.error ?? `操作失敗（${response.status}）`);
  return data as T;
}
