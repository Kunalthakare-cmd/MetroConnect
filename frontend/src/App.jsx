import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './hooks/useAuth'
import Splash from './pages/Splash'
import Register from './pages/Register'
import OTPVerification from './pages/OTPVerification'
import Login from './pages/Login'
import Home from './pages/Home'
import Profile from './pages/Profile'
import MyRides from './pages/MyRides'
import Impact from './pages/Impact'

const PrivateRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth()

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin">
                    <div className="w-12 h-12 border-4 border-metro-purple border-t-metro-orange rounded-full"></div>
                </div>
            </div>
        )
    }

    return isAuthenticated ? children : <Navigate to="/login" />
}

const AppContent = () => {
    return (
        <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/register" element={<Register />} />
            <Route path="/otp-verify" element={<OTPVerification />} />
            <Route path="/login" element={<Login />} />

            <Route
                path="/home"
                element={
                    <PrivateRoute>
                        <Home />
                    </PrivateRoute>
                }
            />
            <Route
                path="/rides"
                element={
                    <PrivateRoute>
                        <MyRides />
                    </PrivateRoute>
                }
            />
            <Route
                path="/impact"
                element={
                    <PrivateRoute>
                        <Impact />
                    </PrivateRoute>
                }
            />
            <Route
                path="/profile"
                element={
                    <PrivateRoute>
                        <Profile />
                    </PrivateRoute>
                }
            />
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    )
}

function App() {
    return (
        <Router>
            <AuthProvider>
                <div className="mobile-container bg-gradient-to-br from-gray-50 to-white">
                    <AppContent />
                </div>
            </AuthProvider>
        </Router>
    )
}

export default App
