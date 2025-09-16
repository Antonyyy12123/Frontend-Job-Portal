// src/api.js
// Small fetch wrapper for the frontend.
// - Uses process.env.REACT_APP_API_URL if set, otherwise defaults to a relative path '/api/v1'.
// - Accepts full absolute URLs or relative paths like "/auth/login" or "/jobs".
// - Attaches Authorization header if token is found in localStorage.
// - Detects FormData and does not set Content-Type for it.
 
const DEFAULT_API_BASE = '/api/v1'; // works with "proxy" in package.json
const API_BASE = process.env.REACT_APP_API_URL || DEFAULT_API_BASE;
 
/**
* Try to read a token value from localStorage.
* Supports both plain token string or JSON object that contains { token: '...' }.
*/
function getTokenFromStorage() {
  try {
    const raw = localStorage.getItem('token');
    if (!raw) return null;
    // if it's a JSON string like {"token":"...","user":{...}}
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return parsed.token || parsed.accessToken || null;
      }
      // if parse returns a primitive, it's probably the token as string
      return parsed;
    } catch {
      // not JSON — return raw string
      return raw;
    }
  } catch (err) {
    return null;
  }
}
 
/**
* api(path, opts)
* - path: either full absolute URL ("http://...") or relative path like "/auth/login" or "jobs"
* - opts: { method, headers, body, ... } similar to fetch
*/
async function api(path, opts = {}) {
  // allow full URLs or relative paths like "/auth/login" or "jobs"
  const finalUrl =
    typeof path === 'string' && (path.startsWith('http://') || path.startsWith('https://'))
      ? path
      : `${API_BASE}${path.startsWith('/') ? path : `/${path}`}`;
 
  const method = (opts.method || 'GET').toUpperCase();
 
  // build headers; clone so we don't mutate caller's object
  const headers = Object.assign({}, opts.headers || {});
 
  const body = opts.body;
 
  const bodyIsFormData = typeof FormData !== 'undefined' && body instanceof FormData;
 
  // set content-type only for JSON objects (not for FormData or when Content-Type already provided)
  if (!bodyIsFormData && body !== undefined && body !== null && typeof body === 'object') {
    // if caller provided a content-type that includes "application/json", don't override
    if (!headers['Content-Type'] && !headers['content-type']) {
      headers['Content-Type'] = 'application/json';
    }
  }
 
  // attach token if present
  const token = getTokenFromStorage();
  if (token && !headers['Authorization'] && !headers['authorization']) {
    headers['Authorization'] = `Bearer ${token}`;
  }
 
  // assemble fetch options
  const fetchOptions = { method, headers };
 
  if (opts.body !== undefined && opts.body !== null) {
    if (bodyIsFormData) {
      // do not set content-type; browser will set the multipart boundary
      fetchOptions.body = body;
    } else if (
      (headers['Content-Type'] || headers['content-type'] || '').includes('application/json') &&
      typeof body === 'object'
    ) {
      fetchOptions.body = JSON.stringify(body);
    } else {
      fetchOptions.body = body;
    }
  }
 
  // include other fetch options (mode, credentials, etc.) if passed
  const otherOptions = Object.assign({}, opts);
  // remove things we've already set so we don't duplicate
  delete otherOptions.method;
  delete otherOptions.headers;
  delete otherOptions.body;
 
  const mergedOptions = Object.assign(fetchOptions, otherOptions);
 
  const res = await fetch(finalUrl, mergedOptions);
 
  // 204 No Content -> return null
  if (res.status === 204) return null;
 
  const contentType = res.headers.get('content-type') || '';
  const responseBody = contentType.includes('application/json') ? await res.json() : await res.text();
 
  if (!res.ok) {
    const err = new Error('API error');
    err.status = res.status;
    err.body = responseBody;
    throw err;
  }
 
  return responseBody;
}
 
export default api;