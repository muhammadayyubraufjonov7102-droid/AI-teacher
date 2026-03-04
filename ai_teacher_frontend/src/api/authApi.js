import api from './axios'

export const loginUser = (email, password) =>
    api.post('/auth/login', { email, password })

export const registerUser = (data) =>
    api.post('/auth/register', data)

export const getMe = () =>
    api.get('/users/me')
