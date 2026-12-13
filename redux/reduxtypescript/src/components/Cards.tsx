import { useNavigate } from "react-router-dom";
import { useGetUserAllUsersQuery, usePrefetch } from "../app/createApiDummy";

export default function Users() {
  const { data: UserList, isError, isLoading } = useGetUserAllUsersQuery();
  const prefetchUser = usePrefetch("getUserDetails");
  const navigate = useNavigate();

  if (isLoading) return <div>Loading...</div>;
  if (isError || !UserList) return <div>Error loading UserList</div>;

  return (
    <div className="w-full min-h-60 text-black bg-slate-400 p-4">
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {UserList.users.map((user) => (
          <li
            key={user.id}
            onMouseEnter={() => prefetchUser(user.id, { force: true })}
            className="p-4 bg-white rounded shadow hover:shadow-md cursor-pointer"
            onClick={() => navigate(`/users/${user.id}`)}
          >
            <p className="font-bold">{user.firstName} {user.lastName}</p>
            <p className="text-sm text-gray-600">{user.address.city}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}










// import { Link } from 'react-router-dom';
// import { useGetPokemonListQuery } from '../app/createApi';
// import { Pokemon } from '../app/createApi';
// export default function Cards() {
//     const { data: pokemonList, isError, isLoading } = useGetPokemonListQuery(10, {
//         pollingInterval: 10000,
//         refetchOnMountOrArgChange: true,
//         skip: false,
//     });
//     const prefetchUser = usePrefetch('getUserDetails')

//     console.log(pokemonList);

//     if (isLoading) return <div>Loading...</div>;
//     if (isError || !pokemonList) return <div>Error loading Pokémon!</div>;

//     return (
//         <div className="h-full w-full p-4">
//             <div>
//                 <button onMouseEnter={() => prefetchUser(4, { ifOlderThan: 35 })}>
//                     Low priority
//                 </button>
//                 <button onMouseEnter={() => prefetchUser(4, { force: true })}>
//                     High priority
//                 </button>
//             </div>
//             <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//                 {pokemonList.results.map((pokemon: Pokemon) => (
//                     <Link key={pokemon.name} to={pokemon.name}>
//                         <CardComponent name={pokemon.name} />
//                     </Link>
//                 ))}
//             </ul>
//         </div>
//     );
// }

// function CardComponent({ name }: { name: string }) {
//     return (
//         <div className="p-4 h-32 w-full text-slate-50 flex justify-center items-center rounded shadow shadow-green-300 bg-slate-500 hover:bg-slate-400 transition-colors duration-200">
//             <p className="text-lg font-semibold hover:underline capitalize">{name}</p>
//         </div>
//     );
// }
