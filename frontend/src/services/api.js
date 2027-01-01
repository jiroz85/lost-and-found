const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:3000/api").replace(
  /\/$/,
  "",
);

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

export async function apiRequest(path, { headers, ...options } = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(
      data?.error || data?.message || `Request failed (${response.status}).`,
      response.status,
      data,
    );
  }

  return data;
}
