// User storage
export const setUserData = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData))
}

export const getUserData = () => {
    const userData = localStorage.getItem('user')
    return userData ? JSON.parse(userData) : null
}

export const clearUserData = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
}

// Token storage
export const setToken = (token) => {
    localStorage.setItem('token', token)
}

export const getToken = () => {
    return localStorage.getItem('token')
}

// Location storage
export const setUserLocation = (location) => {
    localStorage.setItem('userLocation', JSON.stringify(location))
}

export const getUserLocation = () => {
    const location = localStorage.getItem('userLocation')
    return location ? JSON.parse(location) : null
}

// Auth check
export const isAuthenticated = () => {
    return !!getToken() && !!getUserData()
}
