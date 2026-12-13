export interface GameIndex {
    game_index: number;
    version: {
        name: string;
        url: string;
    };
}

export interface PokemonDetails {
    id: number;
    name: string;
    height: number;
    weight: number;
    game_indices: GameIndex[];
}