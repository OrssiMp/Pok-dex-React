import { type FunctionComponent } from "react";
import { useParams, Link } from "react-router-dom";
import POKEMONS from "../models/mock-pokemon";
import formatDate from "../helpers/formatDate";
import getTypeColorClass from "../helpers/getTypeColorClass";
// import Pokemon from "../models/pokemon";

export type Params = { id: string };

/**
 * Page de détail d'un pokémon (compatible React Router v7.13).
 *
 * L'identifiant du pokémon est lu depuis l'URL via `useParams`.
 */
const PokemonDetail: FunctionComponent = () => {
    const { id } = useParams<Params>();

    const pokemon =
        id != null ? POKEMONS.find((p) => p.id === Number(id)) ?? null : null;

    return pokemon ? (
        <div className="pokedex">
            <header className="pokedex-header">
                <h1>Détail de {pokemon.name}</h1>
            </header>
            <section className="pokedex-box">
                <article className="pokemon-card">
                    <div className="pokemon-content">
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
                                {pokemon.types.map((type, index) => (
                                    <span
                                        key={index}
                                        className={`pokemon-type ${getTypeColorClass(type)}`}
                                    >
                                        {type}
                                    </span>
                                ))}
                            </div>
                            <p className="pokemon-created">
                                Créé le <span>{formatDate(pokemon.created)}</span>
                            </p>
                            <div style={{ marginTop: "1rem" }}>
                                <Link to="/">← Retour au Pokédex</Link>
                            </div>
                        </div>
                        <div className="pokemon-right">
                            <img
                                src={pokemon.picture}
                                alt={pokemon.name}
                                className="pokemon-image"
                            />
                            <Link to={`/pokemons/edit/${pokemon.id}`} className="btn btn-floating  ">
                                <i className="material-icons">
                                    Edit
                                </i>
                            </Link>
                        </div>
                    </div>
                </article>
            </section>
        </div>
    ) : (
        <h4 className="center">Aucun pokémon à afficher !</h4>
    );
};

export default PokemonDetail;