import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { PokemonDetails } from '../utils/PokemonDetails';
import { List } from '../utils/List';

export interface Pokemon {
  name: string;
  url: string;
}

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:4000/' }),//https://pokeapi.co/api/v2/
  tagTypes: ['Pokemon'],
  endpoints: (build) => ({
    // READ - Get Pokémon by name
    getPokemonByName: build.query<PokemonDetails, string>({
      query: (name) => `pokemon/${name}`,
      providesTags: (result, error, name) =>
        result ? [{ type: 'Pokemon', id: name }] : [{ type: 'Pokemon', id: 'LIST' }],
    }),

    // READ - Get Pokémon list
    getPokemonList: build.query<any, number>({
      query: (limit) => `pokemon?limit=${limit}`,
      providesTags: (result) =>
        result?.results
          ? [
              ...result.results.map((pokemon: any) => ({
                type: 'Pokemon' as const,
                id: pokemon.name,
              })),
              { type: 'Pokemon', id: 'LIST' },
            ]
          : [{ type: 'Pokemon', id: 'LIST' }],
    }),

    // READ - Get root data
    getAllAboutPokemon: build.query<List, void>({
      query: () => '/data',
    }),

    // CREATE - (This is just a mock example, as real PokeAPI doesn’t allow this)
    createPokemon: build.mutation<PokemonDetails, Partial<PokemonDetails>>({
      query: (body) => ({
        url: '/pokemon',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Pokemon', id: 'LIST' }],
    }),

    // UPDATE - (Mock update endpoint)
    updatePokemon: build.mutation<PokemonDetails, { name: string; data: Partial<PokemonDetails> }>({
      query: ({ name, data }) => ({
        url: `/pokemon/${name}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { name }) => [{ type: 'Pokemon', id: name }],
    }),

    // DELETE - (Mock delete endpoint)
    deletePokemon: build.mutation<{ success: boolean }, string>({
      query: (name) => ({
        url: `/pokemon/${name}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, name) => [{ type: 'Pokemon', id: name }],
    }),
  }),
});

// Export hooks for usage in functional components
export const {
  useGetPokemonByNameQuery,
  useGetPokemonListQuery,
  useGetAllAboutPokemonQuery,
  useCreatePokemonMutation,
  useUpdatePokemonMutation,
  useDeletePokemonMutation,
} = pokemonApi;
