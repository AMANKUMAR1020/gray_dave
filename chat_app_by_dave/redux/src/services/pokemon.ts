import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
// import { fakeBaseQuery } from '@reduxjs/toolkit/query'
import type Pokemon from './types'
// import type Ability from './types'
import type { PokemonList } from './types'
//import type BaseStart from './types'

// export const pokemonApi = createApi({
//   reducerPath: 'pokemonApi',
//   tagTypes: ['Pokemon'],
//   baseQuery: fetchBaseQuery({ baseUrl: 'https://pokeapi.co/api/v2/' }),
//   endpoints: (builder) => ({
//     getPokemonByName: builder.query<Pokemon, string>({
//       // query: (name) => ({
//       //   url: `pokemon/${name}`,
//       //   method: 'GET',
//       //   headers: { Authorization: 'Bearer token' },
//       // })

//       query: (name) => `pokemon/${name}`,
//       // Case 1: Single entity
//       providesTags: (result, error, name) => result ? [{ type: 'Pokemon', id: name }] : [],

//       // transformResponse: (rawResult: { result: { post: Pokemon } }, meta) => {
//       //   return rawResult.result.post
//       // },
//       transformResponse: (response: any): Pokemon => {
//         return {
//           id: response.id,
//           name: response.name,
//           sprites: response.sprites,
//           types: response.types,
//           height: response.height,
//           weight: response.weight,
//           species: response.species,
//         };
//     }),
//     })
// })

export interface BaseStartApiResponse {
  characteristic: string | null;
}
export interface BaseStart {
  characteristic: string | null;
}
export interface Characteristic{
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
}


export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',

  tagTypes: ['Pokemon'],

  baseQuery: fetchBaseQuery({ baseUrl: 'https://pokeapi.co/api/v2/' }),

  endpoints: (builder) => ({
    getStart: builder.query<BaseStart, void>({
      query: () => '/',
      transformResponse: (response: string):BaseStart => {
        return {
          characteristic: response,
        }
      }
    }),

    getCharacteristic : builder.query<Characteristic, string>({
      query: (characteristic) => `/${characteristic}`,
      transformResponse: (response: Characteristic):Characteristic => {
        return {
                count : response.count,
                next : response.next,
                previous : response.previous,
                results : response.results
              }
      }
    }),
    
    // getCharacteristicByName : builder.query<Characteristic, string>({
    //   query: (characteristic) => `/${characteristic}`,
    //   transformResponse: (response: Characteristic):Characteristic => {
    //     return {
    //             count : response.count,
    //             next : response.next,
    //             previous : response.previous,
    //             results : response.results
    //           }
    //   }
    // }),
    
    getAllpokemon: builder.query<PokemonList, number>({
      query: (offset) => `/pokemon?offset=${offset}&limit=20`,

      providesTags: (result) => 
        result?.results 
          ? [
              ...result.results.map((pokemon) => ({ type: 'Pokemon' as const, id: pokemon.url ?? 'undefined' })),
              { type: 'Pokemon', id: 'LIST' },
            ]
          : [{ type: 'Pokemon', id: 'LIST' }],

      transformResponse: (response: any): PokemonList => {
        return response;
      },
    }),

    getPokemonByName: builder.query<Pokemon, string>({

      query: (name) => `pokemon/${name}`,

      transformResponse: (response: any): Pokemon => {
        return {
          id: response.id,
          name: response.name,
          sprites: response.sprites,
          types: response.types,
          height: response.height,
          weight: response.weight,
          species: response.species,
        };
      },
      
    }),

    getPokemonDetails: builder.query<Pokemon, string>({
      query: (name) => `pokemon/${name}`,
      transformResponse: (response: any): Pokemon => {
        return {
          id: response.id,
          name: response.name,
          sprites: response.sprites,
          types: response.types,
          height: response.height,
          weight: response.weight,
          species: response.species,
        };
      },
    }),

    getAllpokemonInfinite: builder.query<PokemonList, number>({
      query: (offset) => `pokemon?offset=${offset}&limit=20`,
      
      providesTags: (result) => 
        result?.results
          ? [
              ...result.results.map(({ name }) => ({ type: 'Pokemon' as const, id: name || 'undefined' })),
              { type: 'Pokemon', id: 'LIST' },
            ]
          : [{ type: 'Pokemon', id: 'LIST' }],

      // Remove transformResponse - use full response for merge
      // transformResponse: (response: PokemonListResponse): PokemonListResponse => response,

      serializeQueryArgs: ({ endpointName }) => endpointName,

      merge: (currentCache: PokemonList, newData: PokemonList) => {
        currentCache.results.push(...newData.results);
        currentCache.next = newData.next;
        currentCache.previous = newData.previous;
      },

      forceRefetch({ currentArg, previousArg }) {
        return currentArg !== previousArg;
      },

      keepUnusedDataFor: 10,
    }),

  }),
});

export const { 
  useGetStartQuery,
  useGetCharacteristicQuery,
  useGetPokemonByNameQuery, 
  useGetAllpokemonQuery,
  useGetAllpokemonInfiniteQuery,
  useLazyGetPokemonDetailsQuery
} = pokemonApi












// // Need to use the React-specific entry point to import createApi
// import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
// import { fakeBaseQuery } from '@reduxjs/toolkit/query'
// import type Pokemon from './types'
// import type Ability from './types'

// // Define a service using a base URL and expected endpoints
// export const pokemonApi = createApi({
//   reducerPath: 'pokemonApi',
//   tagTypes: ['Pokemon'],
//   baseQuery: fetchBaseQuery({ baseUrl: 'https://pokeapi.co/api/v2/' }),
//   endpoints: (builder) => ({
//     getPokemonByName: builder.query<Pokemon, string>({
//       // query: (name) => ({
//       //   url: `pokemon/${name}`,
//       //   method: 'GET',
//       //   headers: { Authorization: 'Bearer token' },
//       // })

//       query: (name) => `pokemon/${name}`,
//       //  transformResponse: (response: PokemonApiResponse) => ({
//       //   id: response.id,
//       //   name: response.name,
//       //   image: response.sprites.front_default,
//       // }),

//       // Case 1: Single entity
//       providesTags: (result, error, name) =>
//       result ? [{ type: 'Pokemon', id: name }] : [],


//       //case 2:Case 2: List endpoint (VERY IMPORTANT PATTERN)
//     //   providesTags: (result) =>
//     // result
//     //   ? [
//     //       ...result.map((p:Pokemon) => ({ type: 'Pokemon' as const, id: p.id })),
//     //       { type: 'Pokemon', id: 'LIST' },
//     //     ]
//     //   : [{ type: 'Pokemon', id: 'LIST' }],

//       transformResponse: (rawResult: { result: { post: Pokemon } }, meta) => {
//         return rawResult.result.post
//       },
//     }),
//     })
// })

// export const { 
//   useGetPokemonByNameQuery, 
// } = pokemonApi






// // Need to use the React-specific entry point to import createApi
// import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
// import { fakeBaseQuery } from '@reduxjs/toolkit/query'
// import type Pokemon from './types'
// import type Ability from './types'

// // Define a service using a base URL and expected endpoints
// export const pokemonApi = createApi({
//   reducerPath: 'pokemonApi',
//   tagTypes: ['Pokemon'],
//   baseQuery: fetchBaseQuery({ baseUrl: 'https://pokeapi.co/api/v2/' }),
//   endpoints: (builder) => ({
//     getPokemonByName: builder.query<Pokemon, string>({
//       // query: (name) => ({
//       //   url: `pokemon/${name}`,
//       //   method: 'GET',
//       //   headers: { Authorization: 'Bearer token' },
//       // })

//       query: (name) => `pokemon/${name}`,
//       //  transformResponse: (response: PokemonApiResponse) => ({
//       //   id: response.id,
//       //   name: response.name,
//       //   image: response.sprites.front_default,
//       // }),

//       // Case 1: Single entity
//       // providesTags: (result, error, name) =>
//       // result ? [{ type: 'Pokemon', id: name }] : [],


//       //case 2:Case 2: List endpoint (VERY IMPORTANT PATTERN)
//     //   providesTags: (result) =>
//     // result
//     //   ? [
//     //       ...result.map((p:Pokemon) => ({ type: 'Pokemon' as const, id: p.id })),
//     //       { type: 'Pokemon', id: 'LIST' },
//     //     ]
//     //   : [{ type: 'Pokemon', id: 'LIST' }],

//     /*
//     4️⃣ Correct typing of invalidatesTags
//     🔹 Mutation invalidating a single item
//     updatePokemon: builder.mutation<Pokemon, Pokemon>({
//       query: (pokemon) => ({
//         url: `pokemon/${pokemon.id}`,
//         method: 'PUT',
//         body: pokemon,
//       }),
//       invalidatesTags: (result, error, pokemon) => [
//         { type: 'Pokemon', id: pokemon.id },
//       ],
//     });

//     🔹 Mutation invalidating the list
//     addPokemon: builder.mutation<Pokemon, Partial<Pokemon>>({
//       query: (body) => ({
//         url: 'pokemon',
//         method: 'POST',
//         body,
//       }),
//       invalidatesTags: [{ type: 'Pokemon', id: 'LIST' }],
//     });

//     GET list      → provides: ids + LIST
//     GET item      → provides: id
//     POST / PUT    → invalidates: id or LIST
//     DELETE        → invalidates: id + LIST

//     */

//       // An explicit type must be provided to the raw result that the query returns
//       // when using `transformResponse`
//       //                             v
//       transformResponse: (rawResult: { result: { post: Pokemon } }, meta) => {
//         //                                                        ^
//         // The optional `meta` property is available based on the type for the `baseQuery` used

//         // The return value for `transformResponse` must match `ResultType`
//         return rawResult.result.post
//       },
//     }),

//     // getPokemonByNameUsingqueryFn: builder.query<Pokemon, string>({
//     //   queryFn(name, api, extra, fakeBaseQuery()) {
//     //     if(name === 'bulbasaur'){
//     //       return {data: result.data as Pokemon };

//     //     } else if (result.error) {
//     //       return { error: result.error };

//     //     } else if (!result.data) {
//     //       return { error: { status: 404, data: 'Not Found' } };

//     //     } else if(result.loading ){
//     //       return { error: { status: 102, data: 'Loading' } };
//     //     }
//     //   },
//     // }),
//     //  getAbility: builder.query<Ability, number>({
//     //   // a queryFn will receive its result & arg types from the generics
//     //   // provided to the corresponding built endpoint.
//     //   //queryFn: (arg, queryApi, extraOptions:"stench", baseQuery:"https://pokeapi.co/api/v2/ability/1/") => {
//     //   query: (arg) => {
//     //     if (arg <= 0) {
//     //       return {
//     //         error: {
//     //           status: 500,
//     //           statusText: 'Internal Server Error',
//     //           data: 'Invalid ID provided.',
//     //         },
//     //       }
//     //     }
//     //     const ability: Ability = {
//     //       id: arg,
//     //       name: 'stench',
//     //     }
//     //     transformResponse: (rawResult: { result: { ability: Ability } }, meta) => {
//     //       return rawResult.result.ability
//     //     }
//     //   },
//     //  }),
//     })
// })

// // Export hooks for usage in functional components, which are
// // auto-generated based on the defined endpoints
// export const { 
//   useGetPokemonByNameQuery, 
// //  useGetPokemonByNameUsingqueryFnQuery , 
// //  useGetAbilityQuery 
// } = pokemonApi
















// // Need to use the React-specific entry point to import createApi
// import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
// import { fakeBaseQuery } from '@reduxjs/toolkit/query'
// import type Pokemon from './types'
// import type Ability from './types'

// // Define a service using a base URL and expected endpoints
// export const pokemonApi = createApi({
//   reducerPath: 'pokemonApi',
//   baseQuery: fetchBaseQuery({ baseUrl: 'https://pokeapi.co/api/v2/' }),
//   endpoints: (builder) => ({
//     getPokemonByName: builder.query<Pokemon, string>({
//       // query: (name) => ({
//       //   url: `pokemon/${name}`,
//       //   method: 'GET',
//       //   headers: { Authorization: 'Bearer token' },
//       // })

//       query: (name) => `pokemon/${name}`,
//       //  transformResponse: (response: PokemonApiResponse) => ({
//       //   id: response.id,
//       //   name: response.name,
//       //   image: response.sprites.front_default,
//       // }),

//       // An explicit type must be provided to the raw result that the query returns
//       // when using `transformResponse`
//       //                             v
//       transformResponse: (rawResult: { result: { post: Pokemon } }, meta) => {
//         //                                                        ^
//         // The optional `meta` property is available based on the type for the `baseQuery` used

//         // The return value for `transformResponse` must match `ResultType`
//         return rawResult.result.post
//       },
//     }),

//     // getPokemonByNameUsingqueryFn: builder.query<Pokemon, string>({
//     //   queryFn(name, api, extra, fakeBaseQuery()) {
//     //     if(name === 'bulbasaur'){
//     //       return {data: result.data as Pokemon };

//     //     } else if (result.error) {
//     //       return { error: result.error };

//     //     } else if (!result.data) {
//     //       return { error: { status: 404, data: 'Not Found' } };

//     //     } else if(result.loading ){
//     //       return { error: { status: 102, data: 'Loading' } };
//     //     }
//     //   },
//     // }),
//     //  getAbility: builder.query<Ability, number>({
//     //   // a queryFn will receive its result & arg types from the generics
//     //   // provided to the corresponding built endpoint.
//     //   //queryFn: (arg, queryApi, extraOptions:"stench", baseQuery:"https://pokeapi.co/api/v2/ability/1/") => {
//     //   query: (arg) => {
//     //     if (arg <= 0) {
//     //       return {
//     //         error: {
//     //           status: 500,
//     //           statusText: 'Internal Server Error',
//     //           data: 'Invalid ID provided.',
//     //         },
//     //       }
//     //     }
//     //     const ability: Ability = {
//     //       id: arg,
//     //       name: 'stench',
//     //     }
//     //     transformResponse: (rawResult: { result: { ability: Ability } }, meta) => {
//     //       return rawResult.result.ability
//     //     }
//     //   },
//     //  }),
//     })
// })

// // Export hooks for usage in functional components, which are
// // auto-generated based on the defined endpoints
// export const { 
//   useGetPokemonByNameQuery, 
// //  useGetPokemonByNameUsingqueryFnQuery , 
// //  useGetAbilityQuery 
// } = pokemonApi