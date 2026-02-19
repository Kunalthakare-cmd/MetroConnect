import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Mail, Lock, Phone, MapPin, User, Globe, ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { setUserLocation } from '../utils/storage'

export default function Register() {
    const navigate = useNavigate()
    const location = useLocation()
    const { register, sendOTP } = useAuth()

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        password: '',
        confirmPassword: '',
        residentialArea: '',
        latitude: 0,
        longitude: 0,
        language: 'english',
        locationPermission: false
    })

    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [areas] = useState([
        { name: 'Viman Nagar', lat: 18.5657, lng: 73.8996 },
        { name: 'Aundh', lat: 18.5505, lng: 73.8345 },
        { name: 'Baner', lat: 18.5607, lng: 73.8187 },
        { name: 'Hadapsar', lat: 18.5205, lng: 73.9567 },
        { name: 'Kalyani Nagar', lat: 18.5575, lng: 73.9156 },
        { name: 'Koregaon Park', lat: 18.5386, lng: 73.8781 },
        { name: 'Shivajinagar', lat: 18.5295, lng: 73.8532 },
        { name: 'Kothrud', lat: 18.5231, lng: 73.8213 },
        { name: 'Pune Station', lat: 18.5293, lng: 73.8477 },
        { name: 'Camp', lat: 18.5244, lng: 73.8618 }
    ])

    const validateForm = () => {
        const newErrors = {}

        if (!formData.name.trim()) newErrors.name = 'Full name is required'
        if (!formData.email.trim()) newErrors.email = 'Email is required'
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email address'
        }
        if (!formData.mobile.trim()) newErrors.mobile = 'Mobile number is required'
        if (!/^[0-9]{10}$/.test(formData.mobile)) {
            newErrors.mobile = 'Mobile must be 10 digits'
        }
        if (!formData.password) newErrors.password = 'Password is required'
        if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters'
        }
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match'
        }
        if (!formData.residentialArea) newErrors.residentialArea = 'Please select area'
        if (!formData.locationPermission) {
            newErrors.locationPermission = 'Location permission is required'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleAreaChange = (e) => {
        const areaName = e.target.value
        const area = areas.find(a => a.name === areaName)
        if (area) {
            setFormData({
                ...formData,
                residentialArea: areaName,
                latitude: area.lat,
                longitude: area.lng
            })
            setUserLocation({
                name: areaName,
                latitude: area.lat,
                longitude: area.lng
            })
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!validateForm()) return

        setLoading(true)
        try {
            // Register user
            await register({
                name: formData.name,
                email: formData.email,
                mobile: formData.mobile,
                password: formData.password,
                residential_area: formData.residentialArea,
                latitude: formData.latitude,
                longitude: formData.longitude,
                preferred_language: formData.language,
                location_permission: formData.locationPermission
            })

            // Send OTP
            await sendOTP(formData.email)

            // Navigate to OTP verification
            navigate('/otp-verify', {
                state: { email: formData.email, isNewUser: true }
            })
        } catch (error) {
            setErrors({ submit: error.response?.data?.message || 'Registration failed' })
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        })
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' })
        }
    }

    return (
        <div className="min-h-screen bg-metro-light flex flex-col animate-slide-up">
            {/* Header */}
            <div className="bg-gradient-to-r from-metro-purple to-metro-orange p-6">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-white mb-4 hover:opacity-80 transition"
                >
                    <ArrowLeft size={20} />
                </button>
                <h1 className="text-3xl font-bold text-white font-poppins">नवीन खाते तयार करा</h1>
                <p className="text-white/80 text-sm mt-1">Create your account</p>
            </div>

            {/* Form */}
            <div className="flex-1 overflow-y-auto pb-20">
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {/* Full Name */}
                    <div>
                        <label className="block text-sm font-semibold text-metro-dark mb-2">
                            <User size={16} className="inline mr-2" />
                            Full Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                            className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition ${errors.name
                                    ? 'border-red-500 bg-red-50'
                                    : 'border-gray-200 focus:border-metro-purple hover:border-metro-purple'
                                }`}
                        />
                        {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-semibold text-metro-dark mb-2">
                            <Mail size={16} className="inline mr-2" />
                            Email Address
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                            className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition ${errors.email
                                    ? 'border-red-500 bg-red-50'
                                    : 'border-gray-200 focus:border-metro-purple hover:border-metro-purple'
                                }`}
                        />
                        {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
                    </div>

                    {/* Mobile Number */}
                    <div>
                        <label className="block text-sm font-semibold text-metro-dark mb-2">
                            <Phone size={16} className="inline mr-2" />
                            Mobile Number
                        </label>
                        <input
                            type="text"
                            name="mobile"
                            value={formData.mobile}
                            onChange={handleChange}
                            placeholder="10-digit mobile number"
                            className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition ${errors.mobile
                                    ? 'border-red-500 bg-red-50'
                                    : 'border-gray-200 focus:border-metro-purple hover:border-metro-purple'
                                }`}
                        />
                        {errors.mobile && <p className="text-red-600 text-sm mt-1">{errors.mobile}</p>}
                    </div>

                    {/* Residential Area */}
                    <div>
                        <label className="block text-sm font-semibold text-metro-dark mb-2">
                            <MapPin size={16} className="inline mr-2" />
                            Residential Area
                        </label>
                        <select
                            name="residentialArea"
                            value={formData.residentialArea}
                            onChange={handleAreaChange}
                            className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition ${errors.residentialArea
                                    ? 'border-red-500 bg-red-50'
                                    : 'border-gray-200 focus:border-metro-purple hover:border-metro-purple'
                                }`}
                        >
                            <option value="">Select your area</option>
                            {areas.map(area => (
                                <option key={area.name} value={area.name}>
                                    {area.name}
                                </option>
                            ))}
                        </select>
                        {errors.residentialArea && <p className="text-red-600 text-sm mt-1">{errors.residentialArea}</p>}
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
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="At least 6 characters"
                                className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition ${errors.password
                                        ? 'border-red-500 bg-red-50'
                                        : 'border-gray-200 focus:border-metro-purple hover:border-metro-purple'
                                    }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 transform -translate-y-1/2"
                            >
                                {showPassword ? <Eye size={18} className="text-gray-400" /> : <EyeOff size={18} className="text-gray-400" />}
                            </button>
                        </div>
                        {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password}</p>}
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-sm font-semibold text-metro-dark mb-2">
                            <Lock size={16} className="inline mr-2" />
                            Confirm Password
                        </label>
                        <div className="relative">
                            <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Re-enter password"
                                className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition ${errors.confirmPassword
                                        ? 'border-red-500 bg-red-50'
                                        : 'border-gray-200 focus:border-metro-purple hover:border-metro-purple'
                                    }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-4 top-1/2 transform -translate-y-1/2"
                            >
                                {showConfirmPassword ? <Eye size={18} className="text-gray-400" /> : <EyeOff size={18} className="text-gray-400" />}
                            </button>
                        </div>
                        {errors.confirmPassword && <p className="text-red-600 text-sm mt-1">{errors.confirmPassword}</p>}
                    </div>

                    {/* Language Preference */}
                    <div>
                        <label className="block text-sm font-semibold text-metro-dark mb-2">
                            <Globe size={16} className="inline mr-2" />
                            Preferred Language
                        </label>
                        <select
                            name="language"
                            value={formData.language}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-metro-purple hover:border-metro-purple focus:outline-none transition"
                        >
                            <option value="english">English</option>
                            <option value="marathi">Marathi (मराठी)</option>
                        </select>
                    </div>

                    {/* Location Permission */}
                    <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border border-blue-200">
                        <input
                            type="checkbox"
                            name="locationPermission"
                            checked={formData.locationPermission}
                            onChange={handleChange}
                            className="w-5 h-5 mt-1 accent-metro-purple"
                        />
                        <label className="text-sm text-gray-700">
                            I allow MetroSathi to access my location for better route recommendations
                        </label>
                    </div>
                    {errors.locationPermission && <p className="text-red-600 text-sm">{errors.locationPermission}</p>}

                    {/* Submit Error */}
                    {errors.submit && (
                        <div className="p-4 bg-red-100 border border-red-400 rounded-xl">
                            <p className="text-red-700 text-sm">{errors.submit}</p>
                        </div>
                    )}

                    {/* Register Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 gradient-purple-orange text-white font-semibold rounded-xl hover:shadow-soft-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-poppins"
                    >
                        {loading ? '⏳ तयार होत आहे...' : '✨ खाते तयार करा'}
                    </button>

                    {/* Login Link */}
                    <p className="text-center text-gray-600 text-sm">
                        आधीच खाते आहे?{' '}
                        <button
                            type="button"
                            onClick={() => navigate('/login')}
                            className="text-metro-purple font-semibold hover:underline"
                        >
                            लॉगिन करा
                        </button>
                    </p>
                </form>
            </div>
        </div>
    )
}
