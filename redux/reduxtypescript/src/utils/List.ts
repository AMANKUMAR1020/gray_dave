import { Pokemon } from "../app/createApi";

// // Each individual Pokémon
// export interface Pokemon {
//   name: string;
//   url: string;
// }

// The "pokemon" section inside your data object
export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Pokemon[];
}

// The full response from your API
export interface FullData {
  'ability': string;
  'berry': string;
  'berry-firmness': string;
  'berry-flavor': string;
  'characteristic': string;
  'contest-effect': string;
  'contest-type': string;
  'egg-group': string;
  'encounter-condition': string;
  'encounter-condition-value': string;
  'encounter-method': string;
  'evolution-chain': string;
  'evolution-trigger': string;
  'gender': string;
  'generation': string;
  'growth-rate': string;
  'item': string;
  'item-attribute': string;
  'item-category': string;
  'item-fling-effect': string;
  'item-pocket': string;
  'language': string;
  'location': string;
  'location-area': string;
 'machine': string;
  'move': string;
  'move-ailment': string;
  'move-battle-style': string;
  'move-category': string;
  'move-damage-class': string;
  'move-learn-method': string;
  'move-target': string;
  'nature': string;
  'pal-park-area': string;
  'pokeathlon-stat': string;
  'pokedex': string;
  'pokemon-color': string;
  'pokemon-form': string;
  'pokemon-habitat': string;
  'pokemon-shape': string;
  'pokemon-species': string;
  'region': string;
  'stat': string;
  'super-contest-effect': string;
  'type': string;
  'version': string;
  "pokemon": string;
}

// For clarity, alias this as List if you're using it that way
export type List = FullData;

