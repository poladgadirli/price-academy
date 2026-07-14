const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''

const parseResponse = async (response, fallbackMessage) => {
  const body = await response.json().catch(() => null)

  if (!response.ok || body?.success === false) {
    throw new Error(body?.message || fallbackMessage)
  }

  return body
}

const request = async (url, options, fallbackMessage) => {
  try {
    const response = await fetch(url, options)
    return await parseResponse(response, fallbackMessage)
  } catch (error) {
    if (error.name === 'AbortError') throw error
    if (error instanceof TypeError) {
      throw new Error('Serverlə əlaqə yaratmaq mümkün olmadı.', { cause: error })
    }
    throw error
  }
}

const authorizationHeaders = (token) =>
  token ? { Authorization: `Bearer ${token}` } : {}

export const getEntertainmentsPage = async ({ page, size, programId, token, signal }) => {
  const query = new URLSearchParams({ page: String(page), size: String(size) })
  if (programId) query.set('programId', programId)

  const body = await request(
    `${API_BASE_URL}/api/entertainments?${query}`,
    {
      headers: authorizationHeaders(token),
      signal,
    },
    'Əyləncə videolarını yükləmək mümkün olmadı.',
  )

  return body?.data
}

export const getMainPageEntertainments = async ({ page, size, signal }) => {
  const query = new URLSearchParams({ page: String(page), size: String(size) })
  const body = await request(
    `${API_BASE_URL}/api/entertainments/main-page?${query}`,
    { signal },
    'Əyləncə videolarını yükləmək mümkün olmadı.',
  )

  return body?.data
}

export const createEntertainment = async (data, token) =>
  request(
    `${API_BASE_URL}/api/entertainments`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...authorizationHeaders(token),
      },
      body: JSON.stringify(data),
    },
    'Əyləncə videosunu əlavə etmək mümkün olmadı.',
  )

export const updateEntertainment = async (id, data, token) =>
  request(
    `${API_BASE_URL}/api/entertainments/${id}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...authorizationHeaders(token),
      },
      body: JSON.stringify(data),
    },
    'Əyləncə videosunu redaktə etmək mümkün olmadı.',
  )

export const deleteEntertainment = async (id, token) =>
  request(
    `${API_BASE_URL}/api/entertainments/${id}`,
    {
      method: 'DELETE',
      headers: authorizationHeaders(token),
    },
    'Əyləncə videosunu silmək mümkün olmadı.',
  )
