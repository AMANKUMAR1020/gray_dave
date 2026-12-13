import { Link } from "react-router-dom";
import { Pokemon as PokemonApi, useGetAllAboutPokemonQuery } from "../app/createApi";

export default function Pokemon() {
  const { data: category, isLoading, isError, error } = useGetAllAboutPokemonQuery();

  if (isLoading) {
    return <p className="text-3xl font-bold">Loading...</p>;
  }

  if (isError) {
    return <p className="text-3xl font-bold">Error: {JSON.stringify(error)}</p>;
  }

  return (
    <div className="p-2 my-10 w-full h-auto bg-gradient-to-br from-emerald-700 via-cyan-700 to-lime-700 text-white">
      <div className="p-1 m-2 h-full gap-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {category?.data &&
          Object.entries(category.data).map(([key, value]) => (
            <PokemonCategoryList key={key} name={key} />
          ))}
      </div>
    </div>
  );
}

export function PokemonCategoryList({ name }: { name: string }) {
  return (
    <div className="p-2 m-2 h-38 w-full bg-white text-black rounded-lg shadow hover:scale-105 transition-transform duration-200">
      <Link to={`${name}`}>
        <p className="h-30 text-blue-600 underline text-sm capitalize">{name}</p>
      </Link>
    </div>
  );
}
