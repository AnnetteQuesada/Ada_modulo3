import fetch from "node-fetch";

interface PokemonType {
    type: { name: string };
}

interface Pokemon {
    name: string;
    types: PokemonType[];
}

async function getPokemon(): Promise<void> {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/1");
    const data: Pokemon = await response.json();

    console.log("Nombre:", data.name);
    console.log("Tipos:", data.types.map(t => t.type.name).join(", "));
}

getPokemon();