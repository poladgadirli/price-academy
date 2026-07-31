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

  return body
}

const uploadTeacherImage = async (image, token, fallbackMessage) => {
  const formData = new FormData()
  formData.append('file', image)

  const body = await request(
    `${API_BASE_URL}/api/teacher-images/upload`,
    {
      method: 'POST',
      headers: authorizationHeaders(token),
      body: formData,
    },
    fallbackMessage,
  )

  return body?.data?.imageUrl
}

export const getTeachersPage = async ({ page, size, token, signal }) => {
  const query = new URLSearchParams({ page: String(page), size: String(size) })
  const body = await request(
    `${API_BASE_URL}/api/teachers?${query}`,
    { headers: authorizationHeaders(token), signal },
    'Müəllimləri yükləmək mümkün olmadı.',
  )

  return body?.data
}

export const createTeacher = async (data, image, token) => {
  const fallbackMessage = 'Müəllimi əlavə etmək mümkün olmadı.'
  const imageUrl = await uploadTeacherImage(image, token, fallbackMessage)

  return request(
    `${API_BASE_URL}/api/teachers`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...authorizationHeaders(token),
      },
      body: JSON.stringify({ ...data, imageUrl }),
    },
    fallbackMessage,
  )
}

export const updateTeacher = async (id, data, image, token) => {
  const fallbackMessage = 'Müəllim məlumatlarını yeniləmək mümkün olmadı.'
  const payload = { ...data }

  if (image) {
    payload.imageUrl = await uploadTeacherImage(image, token, fallbackMessage)
  }

  return request(
    `${API_BASE_URL}/api/teachers/${id}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...authorizationHeaders(token),
      },
      body: JSON.stringify(payload),
    },
    fallbackMessage,
  )
}

export const deleteTeacher = async (id, token) =>
  request(
    `${API_BASE_URL}/api/teachers/${id}`,
    {
      method: 'DELETE',
      headers: authorizationHeaders(token),
    },
    'Müəllimi silmək mümkün olmadı.',
  )
