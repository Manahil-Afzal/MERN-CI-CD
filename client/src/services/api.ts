export function getApiBaseUrl() {
  // Example: http://localhost:5000/api
  const v = (import.meta as any).env?.VITE_API_BASE_URL as string | undefined
  return (v && v.replace(/\/$/, '')) || 'http://localhost:5000/api'
}

