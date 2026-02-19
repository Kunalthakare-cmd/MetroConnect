import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { MapPin, Search, Zap, Leaf, DollarSign, Clock } from 'lucide-react'
import FooterNav from '../components/FooterNav'

export default function Home() {
    const { user } = useAuth()
    const [destination, setDestination] = useState('')
    const [selectedRoute, setSelectedRoute] = useState(null)

    // Sample routes data
    const sampleRoutes = [
        {
            id: 1,
            title: 'Fastest Route',
            badge: '⚡ सर्वात वेगवान',
            time: '32 min',
            steps: ['Walk 5 min', 'Bus 8 min', 'Metro 15 min', 'Walk 4 min'],
            cost: '₹25',
            co2: '2.3 kg',
            isEco: false,
            isCheap: false,
            isFast: true
        },
        {
            id: 2,
            title: 'Most Economical',
            badge: '💰 सर्वात स्वस्त',
            time: '48 min',
            steps: ['Walk 6 min', 'Bus 10 min', 'Metro 22 min', 'Walk 10 min'],
            cost: '₹15',
            co2: '1.8 kg',
            isEco: false,
            isCheap: true,
            isFast: false
        },
        {
            id: 3,
            title: 'Eco Friendly',
            badge: '🌱 सर्वात ग्रीन',
            time: '52 min',
            steps: ['Walk 12 min', 'Cycle 15 min', 'Metro 20 min', 'Walk 5 min'],
            cost: '₹18',
            co2: '0.9 kg',
            isEco: true,
            isCheap: false,
            isFast: false
        }
    ]

    const quickShortcuts = [
        { icon: '🚇', label: 'Nearest Metro', color: 'from-metro-purple to-metro-purple-light' },
        { icon: '⚡', label: 'Fastest', color: 'from-yellow-400 to-yellow-500' },
        { icon: '💰', label: 'Cheapest', color: 'from-green-400 to-green-500' },
        { icon: '🌱', label: 'Eco-Friendly', color: 'from-emerald-400 to-emerald-500' }
    ]

    const handleSearch = () => {
        if (destination) {
            setSelectedRoute(destination)
            // Here you would call the API to search routes
        }
    }

    return (
        <div className="flex flex-col min-h-screen bg-metro-light pb-24">
            {/* Header */}
            <div className="bg-gradient-to-r from-metro-purple to-metro-orange p-6 text-white sticky top-0 z-10 shadow-soft-lg">
                <h1 className="text-2xl font-bold font-poppins mb-1">
                    नमस्कार, {user?.name?.split(' ')[0]} 👋
                </h1>
                <p className="text-white/90 text-sm font-inter">
                    कुठे जायचा आहे आज? 🚇
                </p>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
                {/* Search Card */}
                <div className="p-6 pb-4">
                    <div className="bg-white rounded-2xl p-4 shadow-soft-lg">
                        <label className="block text-sm font-semibold text-metro-dark mb-3">
                            <MapPin size={16} className="inline mr-2" />
                            Enter Destination
                        </label>
                        <div className="flex gap-2">
                            <div className="flex-1 relative">
                                <input
                                    type="text"
                                    value={destination}
                                    onChange={(e) => setDestination(e.target.value)}
                                    placeholder="शहरातील कठिण"
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-metro-purple focus:outline-none transition"
                                />
                            </div>
                            <button
                                onClick={handleSearch}
                                className="gradient-purple-orange text-white p-3 rounded-xl hover:shadow-soft-lg transition-all"
                            >
                                <Search size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Quick Shortcuts */}
                <div className="px-6 pb-6">
                    <h2 className="text-sm font-semibold text-metro-dark mb-3">त्वरित मार्ग</h2>
                    <div className="grid grid-cols-4 gap-3">
                        {quickShortcuts.map((shortcut, idx) => (
                            <button
                                key={idx}
                                className={`p-4 rounded-2xl text-white text-center font-semibold text-xs transition-all hover:shadow-soft-lg active:scale-95 bg-gradient-to-br ${shortcut.color}`}
                            >
                                <div className="text-2xl mb-1">{shortcut.icon}</div>
                                <p className="line-clamp-2">{shortcut.label}</p>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Routes */}
                {selectedRoute && (
                    <div className="px-6 pb-6">
                        <h2 className="text-sm font-semibold text-metro-dark mb-3">उपलब्ध मार्ग</h2>
                        <div className="space-y-4">
                            {sampleRoutes.map((route) => (
                                <div
                                    key={route.id}
                                    className="bg-white rounded-2xl p-4 shadow-soft-lg hover:shadow-soft-lg transition-all"
                                >
                                    {/* Badge */}
                                    {(route.isFast || route.isCheap || route.isEco) && (
                                        <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-2 ${route.isFast ? 'bg-yellow-500' : route.isCheap ? 'bg-green-500' : 'bg-emerald-500'
                                            }`}>
                                            {route.badge}
                                        </div>
                                    )}

                                    {/* Route Title */}
                                    <h3 className="font-bold text-metro-dark mb-3">{route.title}</h3>

                                    {/* Steps */}
                                    <div className="mb-4 bg-gray-50 rounded-xl p-3">
                                        <div className="space-y-2">
                                            {route.steps.map((step, idx) => (
                                                <div key={idx} className="flex items-center gap-2 text-sm">
                                                    <div className="w-2 h-2 rounded-full bg-metro-purple"></div>
                                                    <span className="text-gray-700">{step}</span>
                                                    {idx < route.steps.length - 1 && (
                                                        <div className="flex-1 h-px bg-gray-300 ml-2"></div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Stats */}
                                    <div className="grid grid-cols-3 gap-2 text-center">
                                        <div className="bg-blue-50 rounded-lg p-2">
                                            <div className="flex items-center justify-center gap-1 text-metro-purple font-bold mb-1">
                                                <Clock size={14} />
                                                {route.time}
                                            </div>
                                            <p className="text-xs text-gray-600">समय</p>
                                        </div>
                                        <div className="bg-green-50 rounded-lg p-2">
                                            <div className="flex items-center justify-center gap-1 text-green-600 font-bold mb-1">
                                                <DollarSign size={14} />
                                                {route.cost}
                                            </div>
                                            <p className="text-xs text-gray-600">किंमत</p>
                                        </div>
                                        <div className="bg-emerald-50 rounded-lg p-2">
                                            <div className="flex items-center justify-center gap-1 text-emerald-600 font-bold mb-1">
                                                <Leaf size={14} />
                                                {route.co2}
                                            </div>
                                            <p className="text-xs text-gray-600">CO₂ बाचवा</p>
                                        </div>
                                    </div>

                                    {/* CTA Button */}
                                    <button className="w-full mt-4 py-3 gradient-purple-orange text-white font-semibold rounded-xl hover:shadow-soft-lg transition-all">
                                        या मार्गावर जा
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Empty State */}
                {!selectedRoute && (
                    <div className="flex flex-col items-center justify-center text-center py-12 px-6">
                        <div className="text-6xl mb-4">🗺️</div>
                        <h3 className="text-lg font-bold text-metro-dark mb-2">
                            तुमचा गंतव्य शोधा
                        </h3>
                        <p className="text-gray-600 text-sm max-w-xs">
                            वर एक स्थान प्रविष्ट करा आणि सर्वोत्तम मेट्रो मार्ग शोधा
                        </p>
                    </div>
                )}
            </div>

            {/* Footer Navigation */}
            <FooterNav />
        </div>
    )
}
