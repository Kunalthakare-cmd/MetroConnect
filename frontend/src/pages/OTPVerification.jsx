import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Mail, ArrowLeft, RotateCcw } from 'lucide-react'

export default function OTPVerification() {
    const navigate = useNavigate()
    const location = useLocation()
    const { verifyOTP } = useAuth()

    const email = location.state?.email || ''
    const [otp, setOtp] = useState(['', '', '', '', '', ''])
    const [timer, setTimer] = useState(30)
    const [canResend, setCanResend] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        if (!email) {
            navigate('/login')
            return
        }

        const interval = setInterval(() => {
            setTimer(prev => {
                if (prev <= 1) {
                    setCanResend(true)
                    return 0
                }
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(interval)
    }, [email, navigate])

    const handleOtpChange = (index, value) => {
        if (!/^\d*$/.test(value)) return

        const newOtp = [...otp]
        newOtp[index] = value

        setOtp(newOtp)

        // Auto-focus next input
        if (value && index < 5) {
            document.getElementById(`otp-${index + 1}`).focus()
        }
    }

    const handleOtpBackspace = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            document.getElementById(`otp-${index - 1}`).focus()
        }
    }

    const handleVerify = async (e) => {
        e.preventDefault()

        const otpCode = otp.join('')
        if (otpCode.length !== 6) {
            setError('Please enter 6-digit OTP')
            return
        }

        setLoading(true)
        setError('')
        try {
            await verifyOTP(email, otpCode)
            navigate('/home')
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid OTP')
        } finally {
            setLoading(false)
        }
    }

    const handleResend = async () => {
        setCanResend(false)
        setTimer(30)
        setOtp(['', '', '', '', '', ''])
        setError('')
        try {
            // Trigger resend OTP API
            navigate('/register', { state: { email, resendOtp: true } })
        } catch (err) {
            setError('Failed to resend OTP')
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-metro-purple/5 to-metro-orange/5 flex flex-col animate-slide-up">
            {/* Header */}
            <div className="bg-white p-6 border-b border-gray-200">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-metro-purple mb-4 hover:opacity-80 transition"
                >
                    <ArrowLeft size={20} />
                </button>
                <h1 className="text-2xl font-bold text-metro-dark font-poppins">OTP सत्यापन</h1>
                <p className="text-gray-600 text-sm mt-1">Verify your email</p>
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col items-center justify-center p-6">
                {/* Metro Icon */}
                <div className="mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-metro-purple to-metro-orange rounded-3xl flex items-center justify-center shadow-soft-lg animate-pulse-soft">
                        <Mail size={40} className="text-white" />
                    </div>
                </div>

                {/* Title */}
                <h2 className="text-2xl font-bold text-metro-dark mb-2 text-center font-poppins">
                    तुमचा OTP टाका
                </h2>

                {/* Email Info */}
                <p className="text-gray-600 text-center mb-8 text-sm">
                    We've sent a 6-digit code to <br />
                    <span className="font-semibold text-metro-purple">{email}</span>
                </p>

                {/* OTP Input Boxes */}
                <form onSubmit={handleVerify} className="w-full">
                    <div className="flex gap-2 justify-center mb-8">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                id={`otp-${index}`}
                                type="text"
                                maxLength="1"
                                value={digit}
                                onChange={(e) => handleOtpChange(index, e.target.value)}
                                onKeyDown={(e) => handleOtpBackspace(index, e)}
                                className="w-12 h-16 text-2xl font-bold text-center border-2 border-gray-300 rounded-lg focus:border-metro-purple focus:outline-none transition bg-white"
                            />
                        ))}
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="p-3 bg-red-100 border border-red-400 rounded-lg mb-6">
                            <p className="text-red-700 text-sm text-center">{error}</p>
                        </div>
                    )}

                    {/* Timer */}
                    <div className="text-center mb-6">
                        {!canResend ? (
                            <p className="text-sm text-gray-600">
                                Resend OTP in <span className="font-bold text-metro-purple">{timer}s</span>
                            </p>
                        ) : (
                            <button
                                type="button"
                                onClick={handleResend}
                                className="flex items-center justify-center gap-2 mx-auto text-metro-purple font-semibold hover:text-metro-orange transition"
                            >
                                <RotateCcw size={16} />
                                Resend OTP
                            </button>
                        )}
                    </div>

                    {/* Verify Button */}
                    <button
                        type="submit"
                        disabled={loading || otp.some(d => !d)}
                        className="w-full py-4 gradient-purple-orange text-white font-semibold rounded-xl hover:shadow-soft-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-poppins mb-4"
                    >
                        {loading ? '⏳ सत्यापन होत आहे...' : '✅ सत्यापित करा'}
                    </button>

                    {/* Back to Login */}
                    <button
                        type="button"
                        onClick={() => navigate('/login')}
                        className="w-full py-3 text-metro-purple font-semibold rounded-xl border-2 border-metro-purple hover:bg-purple-50 transition"
                    >
                        Back to Login
                    </button>
                </form>
            </div>

            {/* Footer Tips */}
            <div className="p-6 bg-blue-50 border-t border-blue-200">
                <p className="text-xs text-gray-700 text-center">
                    💡 Check your spam folder if you don't see the OTP
                </p>
            </div>
        </div>
    )
}
