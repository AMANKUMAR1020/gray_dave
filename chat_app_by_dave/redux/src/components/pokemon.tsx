
import { useGetPokemonByNameQuery } from '../services/pokemon'
import { skipToken } from '@reduxjs/toolkit/query/react'
import { isFetchBaseQueryError, isErrorWithMessage } from '../services/helpers';

export default function Pokemon({ pokemon }: { pokemon: string }) {
  const pokemonName = pokemon;
  const { data, error, isLoading } = useGetPokemonByNameQuery(pokemonName ?? skipToken,{
    refetchOnMountOrArgChange: true,
    pollingInterval: 3000,
  })
  
  try{
    if(pokemonName === null){
      throw new Error('Pokemon name is null');
    }
  }catch(errMsg){
    function errorCheck(){
      let errMsg = 'this is an error, from pokemon components';
      if( isFetchBaseQueryError(errMsg) ) {
        console.log('error status from isFetchBaseQueryError ', errMsg.status);
      }
      if( isErrorWithMessage(errMsg) ) {
        console.log('error status from isErrorWithMessage ', errMsg.message);
      }
    }
    errorCheck();
  }
  
  return (
    <div className="App">
      {error ? (
        <>Oh no, there was an error</>
      ) : isLoading ? (
        <>Loading...</>
      ) : data ? (
        <>
          <h3>{data.species.name}</h3>
          <img src={data.sprites.front_shiny || ''} alt={data.species.name || '#'} />
        </>
      ) : null}
    </div>
  )
}










// import { useGetPokemonByNameQuery } from '../services/pokemon'
// import { skipToken } from '@reduxjs/toolkit/query/react'
// import { isFetchBaseQueryError, isErrorWithMessage } from '../services/helpers';

// export default function Pokemon() {
//   // Using a query hook automatically fetches data and returns query values
//   const pokemonName:string|null = 'bulbasaur';

//   const { data, error, isLoading } = useGetPokemonByNameQuery(pokemonName ?? skipToken)
//   // Individual hooks are also accessible under the generated endpoints:
//   // const { data, error, isLoading } = pokemonApi.endpoints.getPokemonByName.useQuery('bulbasaur')
//   function errorCheck(){
//     let errMsg = 'this is an error, from pokemon components';
//     if( isFetchBaseQueryError(errMsg) ) {
//       console.log('error status from isFetchBaseQueryError ', errMsg.status);
//     }
//     if( isErrorWithMessage(errMsg) ) {
//       console.log('error status from isErrorWithMessage ', errMsg.message);
//     }

//   }
//   errorCheck();
//   return (
//     <div className="App">
//       {error ? (
//         <>Oh no, there was an error</>
//       ) : isLoading ? (
//         <>Loading...</>
//       ) : data ? (
//         <>
//           <h3>{data.species.name}</h3>
//           <img src={data.sprites.front_shiny || ''} alt={data.species.name} />
//         </>
//       ) : null}
//     </div>
//   )
// }