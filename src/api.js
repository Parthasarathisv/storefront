const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

async function request(path, { method = "GET", body, token, headers = {} } = {}) {
  const finalHeaders = {
  "Content-Type": "application/json",
  "ngrok-skip-browser-warning": "true",
  ...headers,
};
  if (token) {
    finalHeaders["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: finalHeaders,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    // no JSON body (e.g. some error responses) - that's fine
  }

  if (!res.ok) {
    const detail = data && data.detail;
    const message = typeof detail === "string" ? detail : detail ? JSON.stringify(detail) : `Request failed (${res.status})`;
    throw new Error(message);
  }

  return data;
}

export const api = {
  register: (email, password, full_name) =>
    request("/auth/register", { method: "POST", body: { email, password, full_name } }),

  login: (email, password) =>
    request("/auth/login", { method: "POST", body: { email, password } }),

  me: (token) => request("/auth/me", { token }),

  products: () => request("/products"),

  createOrder: (lines, note, token) =>
    request("/orders", { method: "POST", body: { lines, note }, token }),
};
