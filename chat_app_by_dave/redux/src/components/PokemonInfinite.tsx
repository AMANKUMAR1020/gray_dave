import { useState } from "react";
import { useGetAllpokemonInfiniteQuery } from "../services/pokemon";
import type { Result } from "../services/types";

export default function PokemonInfinite() {
  const [offset, setOffset] = useState<number>(20);
  const { data, isFetching, isLoading } = useGetAllpokemonInfiniteQuery(offset);

  if (isLoading) return <div>Loading...</div>;
  console.log('PokemonInfinite data:', data);

  return (
    <div className="pokemon-infinite-list">
        <button
            disabled={isFetching}
            onClick={() => setOffset(offset + 20)}
        >
            {"Load More"}
        </button>
        <ul>
        {data?.results && data.results.map((pokemon: Result) => (
            <li className="" key={pokemon.name}>{pokemon.name}</li>
        ))}
        </ul>
    </div>
  );
}














// import { useState } from "react";
// import { useGetAllpokemonInfiniteQuery } from "../services/pokemon";


// export default function PokemonInfinite() {
//     let content = null;

//     const [offset, setOffset] =  useState<number>(20);
//     const {data, isFetching } = useGetAllpokemonInfiniteQuery(offset as number);

//     if(data){
//         <div>
//         {data.map((p : any) => (
//             <div key={p.name}>{p.name}</div>
//         ))}


//       <button
//         disabled={isFetching || !data?.next}
//         onClick={() => setOffset(offset + 20)}
//       >
//         {isFetching ? "Loading..." : "Load More"}
//       </button>
//     </div>
//     }

//   return (<div>{content}</div>);
// }