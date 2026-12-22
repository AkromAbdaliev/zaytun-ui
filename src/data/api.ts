export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export async function api(path: string, options?: RequestInit) {
  const response = await fetch('/api' + path, options)
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    const detail = body?.detail
    const message = typeof detail === 'string' ? detail : detail?.[0]?.msg
    throw new ApiError(response.status, message || 'Could not complete the request. Please try again.')
  }
  return response
}
