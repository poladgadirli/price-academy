const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''

const authorizationHeaders = (token) =>
  token ? { Authorization: `Bearer ${token}` } : {}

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

export const getStudentSuccessPage = async ({ page = 0, size = 4, token, signal } = {}) => {
  const query = new URLSearchParams({
    page: String(page),
    size: String(size),
    sort: 'displayOrder,asc',
  })

  return request(
    `${API_BASE_URL}/api/student-success?${query}`,
    { headers: authorizationHeaders(token), signal },
    'Nəticələri yükləmək mümkün olmadı.',
  )
}

export const getStudentSuccessById = async (id, { token, signal } = {}) =>
  request(
    `${API_BASE_URL}/api/student-success/${id}`,
    { headers: authorizationHeaders(token), signal },
    'Nəticə məlumatlarını yükləmək mümkün olmadı.',
  )

const createMultipartBody = (data, studentImage, achievementImage) => {
  const formData = new FormData()

  formData.append(
    'request',
    new Blob([JSON.stringify(data)], { type: 'application/json' }),
  )

  if (studentImage) formData.append('studentImage', studentImage)
  if (achievementImage) formData.append('achievementImage', achievementImage)

  return formData
}

export const createStudentSuccess = async (data, studentImage, achievementImage, token) =>
  request(
    `${API_BASE_URL}/api/student-success`,
    {
      method: 'POST',
      headers: authorizationHeaders(token),
      body: createMultipartBody(data, studentImage, achievementImage),
    },
    'Nəticəni əlavə etmək mümkün olmadı.',
  )

export const updateStudentSuccess = async (id, data, studentImage, achievementImage, token) =>
  request(
    `${API_BASE_URL}/api/student-success/${id}`,
    {
      method: 'PUT',
      headers: authorizationHeaders(token),
      body: createMultipartBody(data, studentImage, achievementImage),
    },
    'Nəticə məlumatlarını yeniləmək mümkün olmadı.',
  )

export const deleteStudentSuccess = async (id, token) =>
  request(
    `${API_BASE_URL}/api/student-success/${id}`,
    {
      method: 'DELETE',
      headers: authorizationHeaders(token),
    },
    'Nəticəni silmək mümkün olmadı.',
  )
