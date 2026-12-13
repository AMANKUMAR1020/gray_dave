import type { StatsCards } from "../interfaces/Common"


export default function StatsCards({ statsCards }: { statsCards: StatsCards[] }){
    if (!statsCards) return <div>No data</div>;
    
    return (
        <div className="max-w-7xl mx-auto mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {statsCards.map((val:StatsCards)=>
                <div
                 key={val.id}
                 className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 text-center shadow-2xl border border-white/50 dark:border-gray-700/50">
                <div className="text-4xl mb-4">{val.icon}</div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{val.value}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-lg">{val.title}</p>
                </div>)
            }
        </div>
        </div>
    )
}