import { useParams } from "react-router-dom"
import { useGetUserAllUsersQuery } from "../app/createApiDummy";
import { Pokemon as PokemonApi,useGetPokemonListQuery } from "../app/createApi";
import {} from "../app/createApi";

// export const paramList: string[] = ["pokemon"]

export default function PokemonCategory(){

    const { param } = useParams<{ param: string }>();

    return(
        <div className="p-2 my-10 w-full h-full bg-gradient-to-br from-emerald-700 via-cyan-700 to-lime-700 text-white text-center">
            {/* {paramList.includes(param) ? (<div></div>):(<div>{}</div>)} */}
            {param === 'pokemon' ? <PokemonName/> : <p>{param}</p>}
        </div>
    )
}


function PokemonName() {
  const { data, isLoading, isError, error } = useGetPokemonListQuery(100);
  const pokemonList: PokemonApi[] = category?.pokemon?.results || [];

  if (isLoading) {
    return <p className="text-3xl font-bold">Loading...</p>;
  }

  if (isError) {
    return <p className="text-3xl font-bold">Error: {JSON.stringify(error)}</p>;
  }

  return (
    <div className="p-2 my-10 w-full min-h-screen bg-gradient-to-br from-emerald-700 via-cyan-700 to-lime-700 text-white">
      {data?.results?.map((pokemon: { name: string }, index: number) => (
        <div key={index} className="text-xl mb-2 capitalize hover:underline">
          {pokemon.name}
        </div>
      ))}
    </div>
  );
}

