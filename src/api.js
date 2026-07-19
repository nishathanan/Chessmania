const BASE_URL = 'https://chessprise-backend.onrender.com'

// Helper function for API calls
async function request(endpoint, options = {}) {
  const token = localStorage.getItem('token')
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, config)
  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong')
  }

  return data
}

// TOURNAMENTS
export const getTournaments = () => request('/api/tournaments')
export const getTournament = (id) => request(`/api/tournaments/${id}`)
export const getTournamentStandings = (id) => request(`/api/tournaments/${id}/standings`)
export const getTournamentResults = (id) => request(`/api/tournaments/${id}/results`)

// AUTH
export const signup = (data) => request('/api/signup', {
  method: 'POST',
  body: JSON.stringify(data),
})

export const login = (data) => request('/api/login', {
  method: 'POST',
  body: JSON.stringify(data),
})

export const getMe = () => request('/api/me')

// REGISTRATIONS
export const registerForTournament = (data) => request('/api/register', {
  method: 'POST',
  body: JSON.stringify(data),
})

export const getRegistrations = (tournamentId) => 
  request(`/api/registrations/${tournamentId}`)

export const cancelRegistration = (id) => request(`/api/register/${id}`, {
  method: 'DELETE',
})

// PAYMENTS
export const createOrder = (data) => request('/api/create-order', {
  method: 'POST',
  body: JSON.stringify(data),
})

export const verifyPayment = (data) => request('/api/verify-payment', {
  method: 'POST',
  body: JSON.stringify(data),
})