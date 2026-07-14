const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''

export const getMainPageLessonSamples = async ({ page = 0, size = 4, signal } = {}) => {
  const query = new URLSearchParams({
    page: String(page),
    size: String(size),
    showOnMainPage: 'true',
  })
  let response

  try {
    response = await fetch(`${API_BASE_URL}/api/lesson-samples/main-page?${query}`, { signal })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error('Dərs nümunələrini yükləmək mümkün olmadı.', { cause: error })
  }

  const body = await response.json().catch(() => null)

  if (!response.ok || body?.success === false) {
    throw new Error(body?.message || 'Dərs nümunələrini yükləmək mümkün olmadı.')
  }

  return body?.data
}

export const getLessonSamplesPage = async ({ page, size, programId, token, signal }) => {
  const query = new URLSearchParams({ page: String(page), size: String(size) })
  if (programId) query.set('programId', programId)
  const headers = token ? { Authorization: `Bearer ${token}` } : undefined
  let response

  try {
    response = await fetch(`${API_BASE_URL}/api/lesson-samples?${query}`, { headers, signal })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error('Serverlə əlaqə yaratmaq mümkün olmadı.', { cause: error })
  }

  const body = await response.json().catch(() => null)

  if (!response.ok || body?.success === false) {
    throw new Error(body?.message || 'Dərs nümunələrini yükləmək mümkün olmadı.')
  }

  return body?.data
}

export const createLessonSample = async (data, token) => {
  let response

  try {
    response = await fetch(`${API_BASE_URL}/api/lesson-samples`, {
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
    throw new Error(body?.message || 'Dərs nümunəsini əlavə etmək mümkün olmadı.')
  }

  return body
}

export const updateLessonSample = async (id, data, token) => {
  const requestUrl = `${API_BASE_URL}/api/lesson-samples/${id}`
  let response

  try {
    response = await fetch(requestUrl, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    })
  } catch (error) {
    console.error('Lesson sample update request failed', {
      requestUrl,
      requestBody: data,
      statusCode: null,
      responseBody: null,
      error,
    })
    throw new Error('Dərs nümunəsini redaktə etmək mümkün olmadı.', { cause: error })
  }

  const body = await response.json().catch(() => null)

  if (!response.ok || body?.success === false) {
    console.error('Lesson sample update request failed', {
      requestUrl,
      requestBody: data,
      statusCode: response.status,
      responseBody: body,
    })
    throw new Error(body?.message || 'Dərs nümunəsini redaktə etmək mümkün olmadı.')
  }

  return body
}
