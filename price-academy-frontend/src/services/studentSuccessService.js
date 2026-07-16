const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''

const request = async (url, options, fallbackMessage) => {
  let response

  try {
    response = await fetch(url, options)
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error(fallbackMessage, { cause: error })
  }

  const body = await response.json().catch(() => null)

  if (!response.ok || body?.success === false) {
    throw new Error(body?.message || fallbackMessage)
  }

  return body?.data ?? body
}

export const getStudentSuccessPage = async ({ page = 0, size = 4, signal } = {}) => {
  const query = new URLSearchParams({
    page: String(page),
    size: String(size),
    sort: 'displayOrder,asc',
  })

  return request(
    `${API_BASE_URL}/api/student-success?${query}`,
    { signal },
    'Nəticələri yükləmək mümkün olmadı.',
  )
}

export const getStudentSuccessById = async (id, { signal } = {}) =>
  request(
    `${API_BASE_URL}/api/student-success/${id}`,
    { signal },
    'Nəticə məlumatlarını yükləmək mümkün olmadı.',
  )
