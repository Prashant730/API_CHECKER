import axios from 'axios'

const API_BASE_URL = 'http://localhost:3001/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const checkApiStatus = async (
  url,
  method = 'GET',
  headers = {},
  body = null,
  apiKey = null
) => {
  // Add API key to headers if provided
  const requestHeaders = { ...headers }
  if (apiKey) {
    requestHeaders['Authorization'] = `Bearer ${apiKey}`
    requestHeaders['X-API-Key'] = apiKey
  }

  const response = await api.post('/check-status', {
    url,
    method,
    headers: requestHeaders,
    body,
  })
  return response.data
}

export const performLoadTest = async (
  url,
  totalRequests,
  concurrency,
  method = 'GET',
  apiKey = null
) => {
  const headers = {}
  if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`
    headers['X-API-Key'] = apiKey
  }

  const response = await api.post('/load-test', {
    url,
    totalRequests,
    concurrency,
    method,
    headers,
  })
  return response.data
}

export const detectPricing = async (url, apiKey = null) => {
  const headers = {}
  if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`
    headers['X-API-Key'] = apiKey
  }

  const response = await api.post('/detect-pricing', { url, headers })
  return response.data
}

export const performSecurityCheck = async (url, apiKey = null) => {
  const headers = {}
  if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`
    headers['X-API-Key'] = apiKey
  }

  const response = await api.post('/security-check', { url, headers })
  return response.data
}

export const batchTest = async (endpoints, apiKey = null) => {
  const headers = {}
  if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`
    headers['X-API-Key'] = apiKey
  }

  const response = await api.post('/batch-test', { endpoints, headers })
  return response.data
}

export const getHistory = async (limit = 50) => {
  const response = await api.get(`/history?limit=${limit}`)
  return response.data
}

export const exportPdf = async (data) => {
  const response = await api.post(
    '/export/pdf',
    { data },
    {
      responseType: 'blob',
    }
  )
  return response.data
}

export const exportCsv = async (data) => {
  const response = await api.post(
    '/export/csv',
    { data },
    {
      responseType: 'blob',
    }
  )
  return response.data
}

export default api
