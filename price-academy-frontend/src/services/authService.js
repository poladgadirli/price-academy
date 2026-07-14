const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''

const getErrorMessage = (responseBody, status) => {
  if (responseBody?.message) return responseBody.message

  if (status === 401) return 'Email və ya şifrə yanlışdır.'

  return 'Giriş zamanı xəta baş verdi. Zəhmət olmasa yenidən cəhd edin.'
}

export const loginAdmin = async (credentials) => {
  let response

  try {
    response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    })
  } catch {
    throw new Error('Serverlə əlaqə yaratmaq mümkün olmadı.')
  }

  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    throw new Error(getErrorMessage(responseBody, response.status))
  }

  const token = responseBody?.data?.accessToken

  if (!token) {
    throw new Error('Server etibarlı giriş tokeni qaytarmadı.')
  }

  return token
}
