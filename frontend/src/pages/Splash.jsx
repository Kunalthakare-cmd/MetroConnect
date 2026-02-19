import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { Train, MapPin } from 'lucide-react'

export default function Splash() {
    const navigate = useNavigate()

    useEffect(() => {
        // Auto redirect after 2 seconds if user is already logged in
        const token = localStorage.getItem('token')
        if (token) {
            navigate('/home')
        }
    }, [navigate])

    return (
        <div className="min-h-screen bg-gradient-to-br from-metro-purple via-metro-purple-light to-metro-orange flex flex-col items-center justify-between p-6 animate-fade-in">
            {/* Background overlay effect */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
            </div>

            <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center">
                {/* Logo and Icon */}
                <div className="mb-8 animate-bounce-soft">
                    <div className="relative">
                        <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-soft-lg">
                            <div className="flex gap-1">
                                <Train className="w-12 h-12 text-metro-orange" />
                                <MapPin className="w-12 h-12 text-metro-purple" />
                            </div>
                        </div>
                        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-metro-orange text-white rounded-full flex items-center justify-center text-xl font-bold">🚇</div>
                    </div>
                </div>

                {/* Title */}
                <h1 className="text-5xl font-bold text-white mb-3 font-poppins">
                    MetroSathi
                </h1>

                {/* Tagline */}
                <p className="text-xl text-white font-semibold mb-2 font-poppins">
                    तुमचा स्मार्ट मेट्रो साथी 🚇
                </p>
                <p className="text-white/90 text-sm mb-12 font-inter max-w-xs">
                    Your Smart Metro Companion
                </p>

                {/* Subtext */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/20">
                    <p className="text-white/95 text-base font-inter">
                        🤖 AI-powered last mile connectivity for Pune
                    </p>
                </div>

                {/* Animated Metro Line */}
                <div className="flex gap-2 mb-12">
                    {[...Array(4)].map((_, i) => (
                        <div
                            key={i}
                            className={`h-1 ${i % 2 === 0 ? 'bg-metro-orange' : 'bg-white'} rounded-full`}
                            style={{
                                width: `${20 + i * 5}px`,
                                animation: `pulse ${2 + i * 0.2}s infinite`
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Buttons */}
            <div className="w-full space-y-4 relative z-10 animate-slide-up">
                <button
                    onClick={() => navigate('/register')}
                    className="w-full py-4 px-6 bg-white text-metro-purple font-semibold rounded-2xl shadow-soft-lg hover:shadow-soft-lg hover:scale-105 transition-all duration-300 font-poppins flex items-center justify-center gap-2"
                >
                    🚀 नवीन खाते तयार करा
                </button>

                <button
                    onClick={() => navigate('/login')}
                    className="w-full py-4 px-6 bg-transparent border-2 border-white text-white font-semibold rounded-2xl hover:bg-white/10 transition-all duration-300 font-poppins flex items-center justify-center gap-2"
                >
                    🔓 लॉगिन करा
                </button>
            </div>

            {/* Footer */}
            <div className="relative z-10 text-center mt-8 text-white/80 text-sm font-inter">
                <p>Made for Pune ❤️</p>
                <p className="text-xs mt-1">v1.0.0</p>
            </div>
        </div>
    )
}
