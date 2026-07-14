const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''

export const getPrograms = async ({ token, signal }) => {
  const query = new URLSearchParams({ page: '0', size: '1000', sort: 'name,asc' })
  const headers = token ? { Authorization: `Bearer ${token}` } : undefined
  let response

  try {
    response = await fetch(`${API_BASE_URL}/api/programs?${query}`, { headers, signal })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error('Xidmətləri yükləmək mümkün olmadı.', { cause: error })
  }

  const body = await response.json().catch(() => null)

  if (!response.ok || body?.success === false) {
    throw new Error(body?.message || 'Xidmətləri yükləmək mümkün olmadı.')
  }

  return body?.data?.content ?? []
}
