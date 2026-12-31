import type { Filing, Story } from '../types'
const BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
export class ApiError extends Error {
  constructor(message: string, public status: number) { super(message); this.name = 'ApiError' }
}
async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const timeout = new AbortController()
  const timer = setTimeout(() => timeout.abort(), 25000)
  const abort = () => timeout.abort()
  signal?.addEventListener('abort', abort)
  try {
    const response = await fetch(`${BASE}/api${path}`, { signal: timeout.signal })
    if (!response.ok) {
      const body = await response.json().catch(() => null)
      throw new ApiError(body?.detail?.message || `The request could not be completed (${response.status}).`, response.status)
    }
    return await response.json() as T
  } catch (error) {
    if (error instanceof ApiError) throw error
    throw new ApiError('The backend is taking a little longer. Check that it is running, then try again.', 0)
  } finally { clearTimeout(timer); signal?.removeEventListener('abort', abort) }
}
export const api = {
  story: (signal?: AbortSignal) => get<Story>('/company/story', signal),
  filing: (id: string, signal?: AbortSignal) => get<Filing>(`/filings/${encodeURIComponent(id)}`, signal),
  filings: (params: URLSearchParams, signal?: AbortSignal) => get<{ items: Filing[]; total: number; page: number; page_size: number }>(`/filings?${params}`, signal),
}
