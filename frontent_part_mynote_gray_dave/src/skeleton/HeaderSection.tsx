import type { HeaderSection } from "../interfaces/HeaderSection"

export default function HeaderSection(headerSection:HeaderSection){
    return (
        <div className="max-w-7xl mx-auto text-center mb-16">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-linear-to-r from-blue-500 to-purple-600 text-white font-semibold text-lg mb-6 shadow-xl">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            Partner Hotels
            </div>
            <h1 className="text-5xl md:text-6xl font-bold bg-linear-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent mb-6">
            {headerSection.title}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {headerSection.description}
            </p>
      </div>
    )
}

{/*
<div className="max-w-7xl mx-auto">
<div className="text-center mb-16">
    <h1 className="text-5xl md:text-6xl font-bold bg-linear-to-r from-amber-600 via-orange-500 to-red-500 bg-clip-text text-transparent mb-6">
    Premium Vehicles
    </h1>
    <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
    Choose from our well-maintained fleet for your perfect journey
    </p>
</div>

*/}