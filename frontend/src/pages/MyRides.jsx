import { useState } from 'react'
import { MapPin, Clock, DollarSign, Leaf, MapIcon } from 'lucide-react'
import FooterNav from '../components/FooterNav'

export default function MyRides() {
    const [rides] = useState([
        {
            id: 1,
            from: 'Viman Nagar',
            to: 'Pune Station',
            date: 'Today, 2:30 PM',
            time: '32 min',
            cost: '₹25',
            co2: '2.3 kg',
            modes: ['Walk', 'Bus', 'Metro', 'Walk']
        },
        {
            id: 2,
            from: 'Aundh',
            to: 'Koregaon Park',
            date: 'Yesterday, 5:15 PM',
            time: '28 min',
            cost: '₹20',
            co2: '1.9 kg',
            modes: ['Walk', 'Metro', 'Walk']
        },
        {
            id: 3,
            from: 'Hadapsar',
            to: 'Baner',
            date: '2 days ago',
            time: '45 min',
            cost: '₹35',
            co2: '3.1 kg',
            modes: ['Walk', 'Bus', 'Metro', 'Bus', 'Walk']
        }
    ])

    return (
        <div className="flex flex-col min-h-screen bg-metro-light pb-24">
            {/* Header */}
            <div className="bg-gradient-to-r from-metro-purple to-metro-orange p-6 text-white">
                <h1 className="text-2xl font-bold font-poppins">माझी सवारी</h1>
                <p className="text-white/80 text-sm mt-1">Your ride history</p>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
                <div className="p-6 space-y-4">
                    {rides.length > 0 ? (
                        rides.map((ride) => (
                            <div
                                key={ride.id}
                                className="bg-white rounded-2xl p-4 shadow-soft hover:shadow-soft-lg transition-all"
                            >
                                {/* Route */}
                                <div className="flex items-center gap-3 mb-3">
                                    <MapPin size={20} className="text-metro-purple" />
                                    <div className="flex-1">
                                        <p className="font-bold text-metro-dark">{ride.from}</p>
                                        <div className="flex items-center gap-2 text-xs text-gray-600">
                                            <div className="w-1 h-1 rounded-full bg-gray-400"></div>
                                            <span>{ride.to}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Date and Time */}
                                <p className="text-xs text-gray-500 mb-3">{ride.date}</p>

                                {/* Modes */}
                                <div className="flex items-center gap-2 mb-3 flex-wrap">
                                    {ride.modes.map((mode, idx) => (
                                        <div key={idx} className="flex items-center gap-1">
                                            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-lg">
                                                {mode}
                                            </span>
                                            {idx < ride.modes.length - 1 && (
                                                <span className="text-gray-400">→</span>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* Stats */}
                                <div className="grid grid-cols-3 gap-2 text-center text-sm">
                                    <div className="bg-blue-50 rounded-lg p-2">
                                        <div className="flex items-center justify-center gap-1 text-metro-purple font-bold">
                                            <Clock size={14} />
                                            {ride.time}
                                        </div>
                                    </div>
                                    <div className="bg-green-50 rounded-lg p-2">
                                        <div className="flex items-center justify-center gap-1 text-green-600 font-bold">
                                            <DollarSign size={14} />
                                            {ride.cost}
                                        </div>
                                    </div>
                                    <div className="bg-emerald-50 rounded-lg p-2">
                                        <div className="flex items-center justify-center gap-1 text-emerald-600 font-bold">
                                            <Leaf size={14} />
                                            {ride.co2}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <MapIcon size={48} className="text-gray-400 mb-3" />
                            <p className="text-gray-600 font-semibold">कोणतीही सवारी नाही</p>
                            <p className="text-xs text-gray-500 mt-1">आपल्या पहिल्या सवारीचा आनंद घ्या!</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Footer Navigation */}
            <FooterNav />
        </div>
    )
}
