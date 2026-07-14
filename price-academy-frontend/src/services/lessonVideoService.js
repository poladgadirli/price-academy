const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''

export const getMainPageLessonVideos = async ({ page = 0, size = 4, signal } = {}) => {
  const query = new URLSearchParams({
    page: String(page),
    size: String(size),
    showOnMainPage: 'true',
  })
  let response

  try {
    response = await fetch(`${API_BASE_URL}/api/lesson-explanations/main-page?${query}`, { signal })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error('Dərs izah videolarını yükləmək mümkün olmadı.', { cause: error })
  }

  const body = await response.json().catch(() => null)

  if (!response.ok || body?.success === false) {
    throw new Error(body?.message || 'Dərs izah videolarını yükləmək mümkün olmadı.')
  }

  return body?.data
}

export const getLessonVideosPage = async ({ page, size, programId, token, signal }) => {
  const query = new URLSearchParams({ page: String(page), size: String(size) })
  if (programId) query.set('programId', programId)
  const headers = token ? { Authorization: `Bearer ${token}` } : undefined
  let response

  try {
    response = await fetch(`${API_BASE_URL}/api/lesson-explanations?${query}`, { headers, signal })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error('Serverlə əlaqə yaratmaq mümkün olmadı.', { cause: error })
  }

  const body = await response.json().catch(() => null)

  if (!response.ok || body?.success === false) {
    throw new Error(body?.message || 'Dərs izah videolarını yükləmək mümkün olmadı.')
  }

  return body?.data
}

export const createLessonVideo = async (data, token) => {
  let response

  try {
    response = await fetch(`${API_BASE_URL}/api/lesson-explanations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    })
  } catch (error) {
    throw new Error('Serverlə əlaqə yaratmaq mümkün olmadı.', { cause: error })
  }

  const body = await response.json().catch(() => null)

  if (!response.ok || body?.success === false) {
    throw new Error(body?.message || 'Dərs izah videosunu əlavə etmək mümkün olmadı.')
  }

  return body
}

export const updateLessonVideo = async (id, data, token) => {
  let response

  try {
    response = await fetch(`${API_BASE_URL}/api/lesson-explanations/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    })
  } catch (error) {
    throw new Error('Dərs izah videosunu redaktə etmək mümkün olmadı.', { cause: error })
  }

  const body = await response.json().catch(() => null)

  if (!response.ok || body?.success === false) {
    throw new Error(body?.message || 'Dərs izah videosunu redaktə etmək mümkün olmadı.')
  }

  return body
}
