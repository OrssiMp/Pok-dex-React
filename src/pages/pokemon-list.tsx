import { type FunctionComponent, useState } from "react";
import Pokemon from "../models/pokemon";
import POKEMONS from "../models/mock-pokemon";
import PokemonCard from "../components/component-card";

const PokemonList: FunctionComponent = () => {
  const [pokemons] = useState<Pokemon[]>(POKEMONS);
  return (
    <div className="pokedex">
      <header className="pokedex-header">
        <h1>Pokédex</h1>
        <p>Bonjour, il y a {pokemons!.length} pokémons.</p>
      </header>

      <section className="pokedex-box">
        <div className="pokedex-grid">
          {pokemons!.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default PokemonList;