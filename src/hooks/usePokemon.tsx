import { useEffect, useState } from "react"
import Pokemon from "../models/pokemon"
import POKEMONS from "../models/mock-pokemon"

const usePokemons = () => {
    const [pokemon, setPokemon] = useState<Pokemon[]>([])

    useEffect(
        () => { setPokemon(POKEMONS) }, []
    )
}

export default usePokemons