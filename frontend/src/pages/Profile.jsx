import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { User, Mail, Phone, MapPin, Settings, LogOut, ChevronRight } from 'lucide-react'
import FooterNav from '../components/FooterNav'
import { getUserLocation } from '../utils/storage'

export default function Profile() {
    const navigate = useNavigate()
    const { user, logout } = useAuth()
    const userLocation = getUserLocation()

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    const stats = [
        { label: 'Total Rides', value: '24', icon: '🚇', color: 'from-metro-purple to-metro-purple-light' },
        { label: 'CO₂ Saved', value: '48.5 kg', icon: '🌱', color: 'from-green-400 to-emerald-500' },
        { label: 'Distance', value: '84 km', icon: '📍', color: 'from-blue-400 to-blue-500' }
    ]

    return (
        <div className="flex flex-col min-h-screen bg-metro-light pb-24">
            {/* Header */}
            <div className="bg-gradient-to-r from-metro-purple to-metro-orange p-6 text-white">
                <h1 className="text-2xl font-bold font-poppins">माझा प्रोफाइल</h1>
                <p className="text-white/80 text-sm mt-1">Your profile</p>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
                {/* Profile Card */}
                <div className="p-6">
                    <div className="bg-gradient-to-br from-metro-purple to-metro-orange rounded-2xl p-6 text-white shadow-soft-lg mb-6">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">
                                👤
                            </div>
                            <div>
                                <h2 className="text-xl font-bold font-poppins">{user?.name}</h2>
                                <p className="text-white/80 text-sm">{user?.email}</p>
                            </div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 space-y-2 text-sm">
                            <div className="flex items-center gap-2">
                                <Phone size={14} />
                                {user?.mobile}
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin size={14} />
                                {userLocation?.name || 'Your Area'}
                            </div>
                        </div>
                    </div>

                    {/* Stats */}
                    <h3 className="text-sm font-semibold text-metro-dark mb-3">तुमचे आकडे</h3>
                    <div className="grid grid-cols-3 gap-4 mb-8">
                        {stats.map((stat, idx) => (
                            <div
                                key={idx}
                                className={`bg-gradient-to-br ${stat.color} rounded-2xl p-4 text-white shadow-soft-lg`}
                            >
                                <p className="text-2xl mb-2">{stat.icon}</p>
                                <p className="text-lg font-bold font-poppins">{stat.value}</p>
                                <p className="text-xs opacity-80">{stat.label}</p>
                            </div>
                        ))}
                    </div>

                    {/* Menu Items */}
                    <h3 className="text-sm font-semibold text-metro-dark mb-3">सेटिंग्ज</h3>
                    <div className="space-y-3">
                        {[
                            { icon: User, label: 'Edit Profile', action: () => { } },
                            { icon: Settings, label: 'Preferences', action: () => { } },
                            { icon: Mail, label: 'Notifications', action: () => { } }
                        ].map((item, idx) => {
                            const Icon = item.icon
                            return (
                                <button
                                    key={idx}
                                    onClick={item.action}
                                    className="w-full flex items-center justify-between bg-white rounded-xl p-4 shadow-soft hover:shadow-soft-lg transition-all"
                                >
                                    <div className="flex items-center gap-3">
                                        <Icon size={20} className="text-metro-purple" />
                                        <span className="font-semibold text-metro-dark">{item.label}</span>
                                    </div>
                                    <ChevronRight size={20} className="text-gray-400" />
                                </button>
                            )
                        })}
                    </div>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="w-full mt-8 py-4 flex items-center justify-center gap-2 bg-red-100 text-red-600 font-semibold rounded-xl hover:bg-red-200 transition-all"
                    >
                        <LogOut size={20} />
                        लॉगआउट करा
                    </button>

                    {/* Footer Info */}
                    <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-200">
                        <p className="text-xs text-gray-700 text-center">
                            <strong>MetroSathi v1.0.0</strong> <br />
                            Made with ❤️ for Pune
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer Navigation */}
            <FooterNav />
        </div>
    )
}
