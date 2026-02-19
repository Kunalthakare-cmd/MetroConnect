import { useLocation, useNavigate } from 'react-router-dom'
import { Home, Navigation2, Leaf, User } from 'lucide-react'

export default function FooterNav() {
    const navigate = useNavigate()
    const location = useLocation()

    const tabs = [
        { path: '/home', icon: Home, label: 'Home', color: 'text-metro-purple' },
        { path: '/rides', icon: Navigation2, label: 'My Rides', color: 'text-metro-purple' },
        { path: '/impact', icon: Leaf, label: 'Impact', color: 'text-metro-purple' },
        { path: '/profile', icon: User, label: 'Profile', color: 'text-metro-purple' }
    ]

    return (
        <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-[390px] bg-white border-t border-gray-200 shadow-lg">
            <nav className="flex justify-between items-center h-20 px-2">
                {tabs.map((tab) => {
                    const isActive = location.pathname === tab.path
                    const Icon = tab.icon

                    return (
                        <button
                            key={tab.path}
                            onClick={() => navigate(tab.path)}
                            className={`flex flex-col items-center justify-center flex-1 py-3 rounded-2xl transition-all ${isActive
                                    ? 'bg-gradient-to-br from-metro-purple/10 to-metro-orange/10'
                                    : 'hover:bg-gray-50'
                                }`}
                        >
                            <Icon
                                size={24}
                                className={`transition-all ${isActive
                                        ? 'text-metro-purple'
                                        : 'text-gray-600 group-hover:text-metro-purple'
                                    }`}
                            />
                            <span
                                className={`text-xs font-semibold mt-1 transition-all ${isActive
                                        ? 'text-metro-purple'
                                        : 'text-gray-600'
                                    }`}
                            >
                                {tab.label}
                            </span>
                        </button>
                    )
                })}
            </nav>
        </div>
    )
}
