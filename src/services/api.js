import { API_BASE_URL } from '../utils/constants';
export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}
export async function request(path, {
  method = 'GET',
  body,
  token,
  headers = {},
  raw = false
} = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      ...(body instanceof FormData ? {} : body === undefined ? {} : {
        'Content-Type': 'application/json'
      }),
      ...(token ? {
        Authorization: `Bearer ${token}`
      } : {}),
      ...headers
    },
    ...(body === undefined ? {} : {
      body: body instanceof FormData ? body : JSON.stringify(body)
    })
  });
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const error = await response.json();
      message = error.message || error.error || message;
    } catch (_) {/* response did not contain JSON */}
    throw new ApiError(message, response.status);
  }
  if (response.status === 204) return null;
  if (raw) return response;
  const contentType = response.headers.get('content-type') || '';
  return contentType.includes('application/json') ? response.json() : response.text();
}
export const api = {
  get: (path, token) => request(path, {
    token
  }),
  post: (path, body, token) => request(path, {
    method: 'POST',
    body,
    token
  }),
  put: (path, body, token) => request(path, {
    method: 'PUT',
    body,
    token
  }),
  patch: (path, body, token) => request(path, {
    method: 'PATCH',
    body,
    token
  }),
  delete: (path, token) => request(path, {
    method: 'DELETE',
    token
  })
};
export { API_BASE_URL };

