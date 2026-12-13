import { useParams } from 'react-router-dom';
import { useGetPokemonByNameQuery } from '../app/createApi';
import { PokemonDetails } from '../utils/PokemonDetails';
import React from 'react';


export default function Card() {
    const { name } = useParams<{ name?: string }>();

    const {
        data: pokemonDetails,
        isError,
        isLoading,
    } = useGetPokemonByNameQuery(name!, {
        pollingInterval: 10000,
        refetchOnMountOrArgChange: true,
        skip: !name,
    });

    if (!name) return <p className="text-center mt-10 text-red-500">Invalid Pokémon name in URL.</p>;
    if (isLoading) return <p className="text-center mt-10">Loading...</p>;
    if (isError || !pokemonDetails) return <p className="text-center mt-10 text-red-500">Error loading Pokémon details</p>;

    return (
        <div className="min-h-screen w-full flex justify-center items-center bg-gradient-to-br from-purple-100 to-blue-200 p-4">
            <div className="bg-slate-400 shadow-2xl rounded-xl p-6 max-w-4xl w-full">
                <h1 className="text-4xl font-bold text-center capitalize text-indigo-700 mb-4">
                    {pokemonDetails.name}
                </h1>
                <div className="flex justify-around text-lg font-medium text-gray-700 mb-6">
                    <div>ID: {pokemonDetails.id}</div>
                    <div>Height: {pokemonDetails.height}</div>
                    <div>Weight: {pokemonDetails.weight}</div>
                </div>

                <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">Game Versions</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {pokemonDetails.game_indices.map((item, index) => (
                        <li
                            key={index}
                            className="bg-white border border-gray-200 rounded-lg shadow hover:shadow-md transition-shadow duration-300 p-4 text-center"
                        >
                            <p className="text-purple-600 font-semibold">Game Index: {item.game_index}</p>
                            <p className="text-blue-700 hover:text-blue-500 transition-colors">
                                Version: <span className="font-medium">{item.version.name}</span>
                            </p>
                            <a
                                href={item.version.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-indigo-600 hover:underline"
                            >
                                View Version URL
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
