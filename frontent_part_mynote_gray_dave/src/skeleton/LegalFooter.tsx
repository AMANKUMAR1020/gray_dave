import type { LegalFooter } from "../interfaces/Common"

export default function LegalFooter({legalFooter}:{legalFooter:LegalFooter}){
    return(
        <div className="w-full mt-20 text-center bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl p-8 border border-white/50 dark:border-gray-700/50">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{legalFooter.title}</h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">{legalFooter.description}</p>
        </div>
    )
}