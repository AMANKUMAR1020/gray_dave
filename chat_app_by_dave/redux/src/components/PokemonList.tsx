import { useState } from 'react';
import '../App.css';
import { pokemonApi } from '../services/pokemon';
import { useDispatch } from "react-redux";
import { useGetAllpokemonQuery, useLazyGetPokemonDetailsQuery } from "../services/pokemon";


export default function PokemonList() {

    let content = null;
    let pokemonDetails = null;
    
    const [offset, setOffset] =  useState<number>(20);

    const {data, error, isLoading} = useGetAllpokemonQuery(offset!,{
        skip: !offset
    });

    const [fetchPokemon, { data: PokemonDetailsData, isLoading:isPokemonDetailsLoading, error:isPokemonDetailsError }] = useLazyGetPokemonDetailsQuery();
    const dispatch = useDispatch();

    if(isPokemonDetailsLoading){
        pokemonDetails = <div>Loading Pokemon Details...</div>
    }
    if(isPokemonDetailsError){
        pokemonDetails = <div>Error loading Pokemon Details</div>
    }
    if(PokemonDetailsData){
        pokemonDetails = (<div className='pokemon-details'>
            <button 
                    onClick={() => dispatch(
                        pokemonApi.util.invalidateTags([{ type: 'Pokemon', id: 'LIST' }]
                        ))}>Released this</button>

            <h3>{PokemonDetailsData.name}</h3>
            <img src={PokemonDetailsData.sprites.front_default || 'src:url'} alt={PokemonDetailsData.name || 'alt:url'} />
            <p>Height: {PokemonDetailsData.height}</p>
            <p>Weight: {PokemonDetailsData.weight}</p>
        </div>
        )
    }

    if (isLoading) {
        content = <div>Loading Pokemon List...</div>;
    }
    if (error) {
        content = <div>Error loading Pokemon List</div>;
    }
    if (data && data.results) {

        content = (
            <div>
                
                <button 
                    onClick={() => setOffset(offset - 20)} 
                    disabled={!data || !data.previous}
                > previous </button>
                
                <button 
                    onClick={() => setOffset(offset + 20)} 
                    disabled={!data || !data.next}
                > Next </button>
                <div className='container'>{(data.results).map((data)=>{
                    return <div key={data.url} className="hash-tag"
                        onClick={()=>{fetchPokemon(data.name as string)}}>{data.name}</div>
                })}

                </div>
            </div>
        );
    }

    return (<div style={{display:"flex"}}>{content}{" "}{pokemonDetails}</div>);
}







