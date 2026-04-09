export const API_BASE =
  process.env.REACT_APP_API_BASE || "http://localhost:8000";

export const apiUrl = (path = "") => {
  if (!path) return API_BASE;
  return `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;
};
