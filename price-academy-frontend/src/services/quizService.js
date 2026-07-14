const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''

const authorizationHeaders = (token) =>
  token ? { Authorization: `Bearer ${token}` } : {}

const request = async (url, options, fallbackMessage) => {
  let response

  try {
    response = await fetch(url, options)
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error('Serverlə əlaqə yaratmaq mümkün olmadı.', { cause: error })
  }

  const body = await response.json().catch(() => null)

  if (!response.ok || body?.success === false) {
    throw new Error(body?.message || fallbackMessage)
  }

  return body
}

export const getQuizzesPage = async ({ page, size, programId, token, signal }) => {
  const query = new URLSearchParams({ page: String(page), size: String(size) })
  if (programId) query.set('programId', programId)

  const body = await request(
    `${API_BASE_URL}/api/quizzes?${query}`,
    { headers: authorizationHeaders(token), signal },
    'Quizləri yükləmək mümkün olmadı.',
  )

  return body?.data ?? body
}

export const createQuiz = async (data, token) =>
  request(
    `${API_BASE_URL}/api/quizzes`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...authorizationHeaders(token),
      },
      body: JSON.stringify(data),
    },
    'Quizi əlavə etmək mümkün olmadı.',
  )

export const updateQuiz = async (id, data, token) =>
  request(
    `${API_BASE_URL}/api/quizzes/${id}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...authorizationHeaders(token),
      },
      body: JSON.stringify(data),
    },
    'Quizi redaktə etmək mümkün olmadı.',
  )

export const deleteQuiz = async (id, token) =>
  request(
    `${API_BASE_URL}/api/quizzes/${id}`,
    {
      method: 'DELETE',
      headers: authorizationHeaders(token),
    },
    'Quizi silmək mümkün olmadı.',
  )
