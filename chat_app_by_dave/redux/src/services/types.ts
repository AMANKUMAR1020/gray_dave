// src/types.ts

export interface Result{
    name:string | null;
    url:string | null;
}

export default interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  species:Result;
  sprites: {
    front_default: string | null;
    back_default: string | null;
    front_shiny: string | null;
    back_shiny: string | null;
  };

  types: {
    slot: number;
    type: Result;
  }[];
}

export interface Ability{
    count: number;
    next: string | null;
    previous: string | null;
    results: Result[];
}

export interface BaseStart {
    characteristic: string | null;
}


export interface PokemonList extends Ability{};