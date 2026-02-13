import { useState, type FunctionComponent } from "react";
import Pokemon from "../models/pokemon";
import formatDate from "../helpers/formatDate";
import getTypeColorClass from "../helpers/getTypeColorClass";
import { useNavigate } from "react-router-dom";


type Props = {
    pokemon: Pokemon;
    borderColor?: string
};



const PokemonCard: FunctionComponent<Props> = ({ pokemon, borderColor = "blue" }) => {
    const [color, setColor] = useState<string>()
    const historyNavigate = useNavigate()
    const GotoPokemon = (id: number) => {
        historyNavigate("/pokemons/" + id)
    }
    const showBorder = () => {
        setColor(borderColor)

    }
    const hideBorder = () => {
        setColor('white')
    }
    return (
        <article className="pokemon-card relative border border-gray-100"
            style={{ borderColor: color }}
            onMouseEnter={showBorder}
            onMouseLeave={hideBorder}
            onClick={() => GotoPokemon(pokemon.id)}>
            <span className="pokemon-index-badge">#{pokemon.id}</span>

            <div className="pokemon-content " >
                <div className="pokemon-info">
                    <h2 className="pokemon-name">
                        {pokemon.name} <span className="pokemon-id">#{pokemon.id}</span>
                    </h2>

                    <div className="pokemon-stats">
                        <span className="pokemon-stat">
                            <span className="label">PV</span>
                            <span className="value">{pokemon.hp}</span>
                        </span>
                        <span className="pokemon-stat">
                            <span className="label">CP</span>
                            <span className="value">{pokemon.cp}</span>
                        </span>
                    </div>

                    <div className="pokemon-types">
                        {pokemon.types.map((type) => (
                            <span
                                key={type}
                                className={`pokemon-type ${getTypeColorClass(type)}`}
                            >
                                {type}
                            </span>
                        ))}
                    </div>

                    <p className="pokemon-created">
                        Créé le <span>{formatDate(pokemon.created)}</span>
                    </p>
                </div>

                <div className="pokemon-right">
                    <img
                        src={pokemon.picture}
                        alt={pokemon.name}
                        className="pokemon-image"
                    />
                </div>
            </div>
        </article>
    );
};

export default PokemonCard;