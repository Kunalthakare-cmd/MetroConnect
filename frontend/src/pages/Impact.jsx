import { Leaf, TrendingUp, Award, Globe } from 'lucide-react'
import FooterNav from '../components/FooterNav'

export default function Impact() {
    const impactStats = [
        {
            icon: '🌱',
            label: 'CO₂ Saved',
            value: '48.5 kg',
            description: 'Equivalent to planting 2 trees',
            color: 'from-green-400 to-emerald-500'
        },
        {
            icon: '🚇',
            label: 'Metro Rides',
            value: '24',
            description: 'Using public transport',
            color: 'from-metro-purple to-metro-purple-light'
        },
        {
            icon: '🌍',
            label: 'Carbon Score',
            value: 'A+',
            description: 'Excellent environmental impact',
            color: 'from-blue-400 to-cyan-500'
        },
        {
            icon: '⏱️',
            label: 'Time Saved',
            value: '12.5 hrs',
            description: 'Avoided traffic jams',
            color: 'from-yellow-400 to-orange-400'
        }
    ]

    const achievements = [
        {
            id: 1,
            icon: '🏆',
            title: 'Eco Warrior',
            description: 'Completed 10 eco-friendly rides',
            unlocked: true
        },
        {
            id: 2,
            icon: '🌳',
            title: 'Green Guardian',
            description: 'Saved 50kg CO₂',
            unlocked: true
        },
        {
            id: 3,
            icon: '🚀',
            title: 'Speed Demon',
            description: 'Used fastest route 5 times',
            unlocked: false
        },
        {
            id: 4,
            icon: '💰',
            title: 'Budget Master',
            description: 'Saved ₹500 on fares',
            unlocked: false
        }
    ]

    const monthlyImpact = [
        { month: 'Oct', co2: 8.2, rides: 4 },
        { month: 'Nov', co2: 12.5, rides: 7 },
        { month: 'Dec', co2: 27.8, rides: 13 },
        { month: 'Jan', co2: 48.5, rides: 24 }
    ]

    const maxCO2 = Math.max(...monthlyImpact.map(m => m.co2))

    return (
        <div className="flex flex-col min-h-screen bg-metro-light pb-24">
            {/* Header */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white">
                <h1 className="text-2xl font-bold font-poppins">माझा प्रभाव 🌱</h1>
                <p className="text-white/80 text-sm mt-1">Your environmental impact</p>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
                <div className="p-6">
                    {/* Impact Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        {impactStats.map((stat, idx) => (
                            <div
                                key={idx}
                                className={`bg-gradient-to-br ${stat.color} rounded-2xl p-4 text-white shadow-soft-lg`}
                            >
                                <p className="text-3xl mb-2">{stat.icon}</p>
                                <p className="text-xs opacity-80">{stat.label}</p>
                                <p className="text-xl font-bold font-poppins mb-1">{stat.value}</p>
                                <p className="text-xs opacity-80">{stat.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* Monthly Chart */}
                    <div className="bg-white rounded-2xl p-4 shadow-soft-lg mb-8">
                        <h3 className="text-sm font-semibold text-metro-dark mb-4 flex items-center gap-2">
                            <TrendingUp size={16} className="text-green-500" />
                            Monthly Impact
                        </h3>
                        <div className="flex items-end justify-between h-32 gap-2">
                            {monthlyImpact.map((item, idx) => (
                                <div key={idx} className="flex-1 flex flex-col items-center">
                                    <div className="mb-2 text-xs text-gray-600 font-semibold">
                                        {item.co2}kg
                                    </div>
                                    <div
                                        className="w-full bg-gradient-to-t from-green-400 to-emerald-500 rounded-t-lg transition-all hover:from-green-500 hover:to-emerald-600"
                                        style={{ height: `${(item.co2 / maxCO2) * 100}%` }}
                                    ></div>
                                    <p className="text-xs text-gray-600 mt-2">{item.month}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Achievements */}
                    <h3 className="text-sm font-semibold text-metro-dark mb-3 flex items-center gap-2">
                        <Award size={16} className="text-yellow-500" />
                        Achievements
                    </h3>
                    <div className="grid grid-cols-2 gap-3 mb-8">
                        {achievements.map((achievement) => (
                            <div
                                key={achievement.id}
                                className={`rounded-2xl p-4 ${achievement.unlocked
                                        ? 'bg-gradient-to-br from-yellow-100 to-orange-100 border-2 border-yellow-300'
                                        : 'bg-gray-100 border-2 border-gray-300 opacity-60'
                                    }`}
                            >
                                <p className={`text-3xl mb-2 ${!achievement.unlocked ? 'grayscale opacity-50' : ''}`}>
                                    {achievement.icon}
                                </p>
                                <p className="text-sm font-bold text-metro-dark">{achievement.title}</p>
                                <p className="text-xs text-gray-600 mt-1">{achievement.description}</p>
                                {achievement.unlocked && (
                                    <div className="mt-2 inline-block px-2 py-1 bg-yellow-500 text-white text-xs rounded-full font-semibold">
                                        ✓ Unlocked
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Eco Tips */}
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-4 border-2 border-green-200">
                        <h3 className="text-sm font-semibold text-metro-dark mb-3 flex items-center gap-2">
                            <Globe size={16} className="text-green-600" />
                            Eco Tips
                        </h3>
                        <div className="space-y-2 text-sm text-gray-700">
                            <p>💡 Walk or cycle for trips under 1 km</p>
                            <p>🚇 Choose metro routes to reduce emissions</p>
                            <p>🌳 Combine trips to save more fuel</p>
                            <p>⏰ Travel during off-peak hours</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Navigation */}
            <FooterNav />
        </div>
    )
}
