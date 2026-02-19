import React, { createContext, useState, useEffect } from 'react'
import { getUserData, getToken, setUserData, setToken, clearUserData } from '../utils/storage'
import api from '../utils/api'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Check if user is already logged in
        const userData = getUserData()
        const token = getToken()

        if (userData && token) {
            setUser(userData)
            setIsAuthenticated(true)
        }
        setLoading(false)
    }, [])

    const register = async (formData) => {
        const response = await api.post('/register', formData)
        return response.data
    }

    const sendOTP = async (email) => {
        const response = await api.post('/send-otp', { email })
        return response.data
    }

    const verifyOTP = async (email, otp) => {
        const response = await api.post('/verify-otp', { email, otp })
        if (response.data.token) {
            setToken(response.data.token)
            setUserData(response.data.user)
            setUser(response.data.user)
            setIsAuthenticated(true)
        }
        return response.data
    }

    const login = async (email, password) => {
        const response = await api.post('/login', { email, password })
        if (response.data.token) {
            setToken(response.data.token)
            setUserData(response.data.user)
            setUser(response.data.user)
            setIsAuthenticated(true)
        }
        return response.data
    }

    const loginWithOTP = async (email) => {
        const response = await api.post('/send-otp', { email })
        return response.data
    }

    const logout = () => {
        clearUserData()
        setUser(null)
        setIsAuthenticated(false)
    }

    const value = {
        user,
        isAuthenticated,
        loading,
        register,
        sendOTP,
        verifyOTP,
        login,
        loginWithOTP,
        logout
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = React.useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider')
    }
    return context
}
