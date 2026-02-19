import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Mail, Lock, ArrowLeft, Eye, EyeOff } from 'lucide-react'

export default function Login() {
    const navigate = useNavigate()
    const { login, sendOTP } = useAuth()

    const [loginMethod, setLoginMethod] = useState('password') // 'password' or 'otp'
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handlePasswordLogin = async (e) => {
        e.preventDefault()

        if (!email || !password) {
            setError('Email and password are required')
            return
        }

        setLoading(true)
        setError('')
        try {
            await login(email, password)
            navigate('/home')
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed')
        } finally {
            setLoading(false)
        }
    }

    const handleOTPLogin = async (e) => {
        e.preventDefault()

        if (!email) {
            setError('Email is required')
            return
        }

        setLoading(true)
        setError('')
        try {
            await sendOTP(email)
            navigate('/otp-verify', { state: { email } })
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send OTP')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-metro-purple/5 to-metro-orange/5 flex flex-col animate-slide-up">
            {/* Header */}
            <div className="bg-white p-6 border-b border-gray-200">
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-metro-purple mb-4 hover:opacity-80 transition"
                >
                    <ArrowLeft size={20} />
                </button>
                <h1 className="text-2xl font-bold text-metro-dark font-poppins">लॉगिन करा</h1>
                <p className="text-gray-600 text-sm mt-1">Sign in to your account</p>
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col items-center justify-center p-6 overflow-y-auto">
                {/* Logo */}
                <div className="mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-metro-purple to-metro-orange rounded-2xl flex items-center justify-center shadow-soft-lg">
                        <span className="text-3xl">🚇</span>
                    </div>
                </div>

                {/* Method Tabs */}
                <div className="w-full max-w-sm bg-white rounded-xl p-2 flex gap-2 mb-6 shadow-soft">
                    <button
                        onClick={() => setLoginMethod('password')}
                        className={`flex-1 py-3 rounded-lg font-semibold transition-all ${loginMethod === 'password'
                                ? 'bg-gradient-to-r from-metro-purple to-metro-orange text-white'
                                : 'text-gray-600 hover:text-metro-purple'
                            }`}
                    >
                        Password
                    </button>
                    <button
                        onClick={() => setLoginMethod('otp')}
                        className={`flex-1 py-3 rounded-lg font-semibold transition-all ${loginMethod === 'otp'
                                ? 'bg-gradient-to-r from-metro-purple to-metro-orange text-white'
                                : 'text-gray-600 hover:text-metro-purple'
                            }`}
                    >
                        OTP
                    </button>
                </div>

                {/* Forms */}
                <div className="w-full max-w-sm">
                    {/* Password Login */}
                    {loginMethod === 'password' && (
                        <form onSubmit={handlePasswordLogin} className="space-y-6 animate-slide-up">
                            {/* Email */}
                            <div>
                                <label className="block text-sm font-semibold text-metro-dark mb-2">
                                    <Mail size={16} className="inline mr-2" />
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value)
                                        error && setError('')
                                    }}
                                    placeholder="your@email.com"
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-metro-purple hover:border-metro-purple focus:outline-none transition"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-sm font-semibold text-metro-dark mb-2">
                                    <Lock size={16} className="inline mr-2" />
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => {
                                            setPassword(e.target.value)
                                            error && setError('')
                                        }}
                                        placeholder="Enter your password"
                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-metro-purple hover:border-metro-purple focus:outline-none transition"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2"
                                    >
                                        {showPassword ? (
                                            <Eye size={18} className="text-gray-400" />
                                        ) : (
                                            <EyeOff size={18} className="text-gray-400" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Error */}
                            {error && (
                                <div className="p-3 bg-red-100 border border-red-400 rounded-lg">
                                    <p className="text-red-700 text-sm">{error}</p>
                                </div>
                            )}

                            {/* Login Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 gradient-purple-orange text-white font-semibold rounded-xl hover:shadow-soft-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-poppins"
                            >
                                {loading ? '⏳ लॉगिन होत आहे...' : '🔓 लॉगिन करा'}
                            </button>
                        </form>
                    )}

                    {/* OTP Login */}
                    {loginMethod === 'otp' && (
                        <form onSubmit={handleOTPLogin} className="space-y-6 animate-slide-up">
                            {/* Email */}
                            <div>
                                <label className="block text-sm font-semibold text-metro-dark mb-2">
                                    <Mail size={16} className="inline mr-2" />
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value)
                                        error && setError('')
                                    }}
                                    placeholder="your@email.com"
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-metro-purple hover:border-metro-purple focus:outline-none transition"
                                />
                            </div>

                            {/* Info */}
                            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                                <p className="text-sm text-gray-700">
                                    📧 An OTP will be sent to your email address
                                </p>
                            </div>

                            {/* Error */}
                            {error && (
                                <div className="p-3 bg-red-100 border border-red-400 rounded-lg">
                                    <p className="text-red-700 text-sm">{error}</p>
                                </div>
                            )}

                            {/* Send OTP Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 gradient-purple-orange text-white font-semibold rounded-xl hover:shadow-soft-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-poppins"
                            >
                                {loading ? '⏳ OTP पाठवत आहे...' : '📧 OTP पाठवा'}
                            </button>
                        </form>
                    )}

                    {/* Divider */}
                    <div className="my-8 flex items-center gap-3">
                        <div className="flex-1 h-px bg-gray-300"></div>
                        <span className="text-gray-500 text-sm">OR</span>
                        <div className="flex-1 h-px bg-gray-300"></div>
                    </div>

                    {/* Register Link */}
                    <p className="text-center text-gray-600 text-sm">
                        खाते नाही?{' '}
                        <button
                            type="button"
                            onClick={() => navigate('/register')}
                            className="text-metro-purple font-semibold hover:underline"
                        >
                            नवीन खाते तयार करा
                        </button>
                    </p>
                </div>
            </div>

            {/* Footer */}
            <div className="p-6 text-center text-xs text-gray-600 bg-white border-t border-gray-200">
                <p>🔒 Your data is secure and encrypted</p>
            </div>
        </div>
    )
}
